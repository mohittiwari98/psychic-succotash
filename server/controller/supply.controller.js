import Supply from "../models/Supply.js";

/* ===============================
   CREATE SUPPLY
============================== */
export const createSupply = async (req, res) => {
  try {
    const { farmer, type, quantity, quantityKg, unit, image, pricePerKg, deliveryStatus, agreement } = req.body;
    
    // Calculate totals
    const quantityValue = quantityKg || 0;
    const priceValue = pricePerKg || 0;
    const totalAmount = quantityValue * priceValue;
    const companyShare = totalAmount * 0.25; // 25% company share
    const farmerShare = totalAmount * 0.75; // 75% farmer share
    
    const supply = await Supply.create({
      farmer,
      agreement,
      type,
      quantity,
      quantityKg: quantityValue,
      unit,
      image,
      pricePerKg: priceValue,
      totalAmount,
      companyShare,
      farmerShare,
      deliveryStatus: deliveryStatus || "Pending",
      status: "Pending"
    });
    
    res.status(201).json({
      success: true,
      message: "Supply created successfully",
      supply,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   GET SUPPLIES BY FARMER
============================== */
export const getFarmerSupplies = async (req, res) => {
  try {
    const supplies = await Supply.find({ farmer: req.params.farmerId })
      .populate("farmer")
      .populate("agreement")
      .sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      supplies,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   GET ALL SUPPLIES (Admin)
============================== */
export const getAllSupplies = async (req, res) => {
  try {
    const supplies = await Supply.find()
      .populate("farmer")
      .populate("agreement")
      .sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      supplies,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   UPDATE SUPPLY STATUS
============================== */
export const updateSupplyStatus = async (req, res) => {
  try {
    const supply = await Supply.findByIdAndUpdate(
      req.params.id,
      { 
        status: req.body.status,
        deliveryStatus: req.body.deliveryStatus 
      },
      { new: true }
    );
    res.status(200).json({
      success: true,
      message: "Supply status updated",
      supply,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   SETTLE SUPPLY
============================== */
export const settleSupply = async (req, res) => {
  try {
    const supply = await Supply.findById(req.params.id);
    
    if (!supply) {
      return res.status(404).json({
        success: false,
        message: "Supply not found"
      });
    }
    
    supply.settled = true;
    await supply.save();
    
    res.status(200).json({
      success: true,
      message: "Supply settled successfully",
      supply,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   DELETE SUPPLY
============================== */
export const deleteSupply = async (req, res) => {
  try {
    await Supply.findByIdAndDelete(req.params.id);
    res.status(200).json({
      success: true,
      message: "Supply deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
