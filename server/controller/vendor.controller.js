import Vendor from "../models/Vendor.js";
import bcrypt from "bcryptjs";

/* ===============================
   REGISTER VENDOR
============================== */
export const registerVendor = async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;
    
    const existingVendor = await Vendor.findOne({ email });
    if (existingVendor) {
      return res.status(400).json({ success: false, message: "Email already registered" });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const vendor = await Vendor.create({
      name,
      email,
      password: hashedPassword,
      phone,
      address
    });
    
    res.status(201).json({
      success: true,
      message: "Vendor registered successfully",
      vendor: { ...vendor._doc, password: undefined }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ===============================
   LOGIN VENDOR
============================== */
export const loginVendor = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const vendor = await Vendor.findOne({ email });
    if (!vendor) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }
    
    const isMatch = await bcrypt.compare(password, vendor.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }
    
    res.status(200).json({
      success: true,
      message: "Login successful",
      vendor: { ...vendor._doc, password: undefined }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ===============================
   GET VENDOR PROFILE
============================== */
export const getVendorProfile = async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.params.id);
    if (!vendor) {
      return res.status(404).json({ success: false, message: "Vendor not found" });
    }
    
    res.status(200).json({
      success: true,
      vendor: { ...vendor._doc, password: undefined }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ===============================
   UPDATE VENDOR PROFILE
============================== */
export const updateVendorProfile = async (req, res) => {
  try {
    const { name, phone, address } = req.body;
    
    const vendor = await Vendor.findByIdAndUpdate(
      req.params.id,
      { name, phone, address },
      { new: true }
    );
    
    res.status(200).json({
      success: true,
      message: "Profile updated",
      vendor: { ...vendor._doc, password: undefined }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ===============================
   UPDATE VENDOR EARNINGS
============================== */
export const updateVendorEarnings = async (vendorId, orderAmount) => {
  try {
    const vendor = await Vendor.findById(vendorId);
    if (vendor) {
      vendor.earnings += orderAmount;
      vendor.pendingPayout += orderAmount;
      vendor.totalOrders += 1;
      await vendor.save();
    }
  } catch (error) {
    console.error("Error updating vendor earnings:", error);
  }
};

/* ===============================
   REQUEST PAYOUT
============================== */
export const requestPayout = async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.params.id);
    if (!vendor) {
      return res.status(404).json({ success: false, message: "Vendor not found" });
    }
    
    if (vendor.pendingPayout <= 0) {
      return res.status(400).json({ success: false, message: "No pending payouts" });
    }
    
    vendor.pendingPayout = 0;
    await vendor.save();
    
    res.status(200).json({
      success: true,
      message: "Payout requested successfully",
      vendor: { ...vendor._doc, password: undefined }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ===============================
   GET ALL VENDORS (Admin)
============================== */
export const getAllVendors = async (req, res) => {
  try {
    const vendors = await Vendor.find().select("-password");
    res.status(200).json({ success: true, vendors });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
