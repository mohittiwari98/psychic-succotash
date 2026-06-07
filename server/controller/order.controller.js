import Order from "../models/Order.js";
import Vendor from "../models/Vendor.js";
import Seller from "../models/Seller.js";

/* ===============================
   CREATE ORDER
============================== */
export const createOrder = async (req, res) => {
  try {
    const { seller, vendor, customer, items, amount, paymentType } = req.body;
    
    const order = await Order.create({
      seller,
      vendor,
      customer,
      items,
      amount,
      paymentType: paymentType || "COD",
      isPaid: paymentType === "Online"
    });

    // Update vendor earnings
    if (vendor) {
      const vendorDoc = await Vendor.findById(vendor);
      if (vendorDoc) {
        vendorDoc.earnings += amount;
        vendorDoc.pendingPayout += amount;
        vendorDoc.totalOrders += 1;
        await vendorDoc.save();
      }
    }

    // Update seller stats
    if (seller) {
      const sellerDoc = await Seller.findById(seller);
      if (sellerDoc) {
        // You can add seller-specific stats here if needed
      }
    }

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* ===============================
   GET SELLER ORDERS
============================== */
export const getSellerOrders = async (req, res) => {
  try {
    const orders = await Order.find({ seller: req.params.sellerId })
      .populate("vendor")
      .populate("assignedVendor")
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* ===============================
   ASSIGN VENDOR TO ORDER
============================== */
export const assignVendorToOrder = async (req, res) => {
  try {
    const { vendorId } = req.body;
    const orderId = req.params.id;
    
    // Find the order
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    // Verify vendor exists
    const vendor = await Vendor.findById(vendorId);
    if (!vendor) {
      return res.status(404).json({
        success: false,
        message: "Vendor not found"
      });
    }

    // Update order with vendor assignment
    order.assignedVendor = vendorId;
    order.isAssignedToVendor = true;
    await order.save();

    // Create a new order for the vendor
    const vendorOrder = await Order.create({
      seller: order.seller,
      vendor: vendorId,
      customer: order.customer,
      items: order.items,
      amount: order.amount,
      paymentType: order.paymentType,
      isPaid: order.isPaid,
      status: "Pending",
      assignedVendor: vendorId,
      isAssignedToVendor: true
    });

    // Update vendor earnings
    vendor.earnings += order.amount;
    vendor.pendingPayout += order.amount;
    vendor.totalOrders += 1;
    await vendor.save();

    res.status(200).json({
      success: true,
      message: "Order assigned to vendor successfully",
      order,
      vendorOrder
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* ===============================
   GET VENDOR ORDERS
============================== */
export const getVendorOrders = async (req, res) => {
  try {
    const orders = await Order.find({ vendor: req.params.vendorId })
      .populate("vendor")
      .populate("seller")
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* ===============================
   UPDATE ORDER STATUS
============================== */
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Order status updated",
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* ===============================
   GET ALL ORDERS (Admin)
============================== */
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("vendor")
      .populate("seller")
      .populate("assignedVendor")
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* ===============================
   DELETE ORDER
============================== */
export const deleteOrder = async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    
    res.status(200).json({
      success: true,
      message: "Order deleted"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
