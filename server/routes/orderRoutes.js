import express from "express";
import {
  createOrder,
  getSellerOrders,
  getVendorOrders,
  assignVendorToOrder,
  updateOrderStatus,
  getAllOrders,
  deleteOrder
} from "../controller/order.controller.js";

const router = express.Router();

// Create order
router.post("/", createOrder);

// Get seller orders
router.get("/seller/:sellerId", getSellerOrders);

// Get vendor orders
router.get("/vendor/:vendorId", getVendorOrders);

// Assign vendor to order
router.put("/assign/:id", assignVendorToOrder);

// Update order status
router.put("/:id", updateOrderStatus);

// Get all orders (Admin)
router.get("/", getAllOrders);

// Delete order
router.delete("/:id", deleteOrder);

export default router;
