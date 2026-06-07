import express from "express";
import {
  createProduct,
  getVendorProducts,
  updateProduct,
  deleteProduct,
  toggleStock,
  getAllProducts
} from "../controller/product.controller.js";

const router = express.Router();

router.post("/", createProduct);
router.get("/vendor/:vendorId", getVendorProducts);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);
router.put("/:id/toggle-stock", toggleStock);
router.get("/", getAllProducts);

export default router;
