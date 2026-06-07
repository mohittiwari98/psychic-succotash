import express from "express";
import {
  registerSeller,
  loginSeller,
  getSellerProfile,
  updateSellerProfile,
  getAllSellers,
} from "../controller/seller.controller.js";

const router = express.Router();

// Register
router.post("/register", registerSeller);

// Login
router.post("/login", loginSeller);

// Get Seller Profile
router.get("/:id", getSellerProfile);

// Update Seller Profile
router.put("/:id", updateSellerProfile);

// Get All Sellers (Admin)
router.get("/", getAllSellers);

export default router;
