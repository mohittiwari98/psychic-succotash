import express from "express";
import {
  createSupply,
  getFarmerSupplies,
  getAllSupplies,
  updateSupplyStatus,
  settleSupply,
  deleteSupply,
} from "../controller/supply.controller.js";

const router = express.Router();

router.post("/", createSupply);
router.get("/farmer/:farmerId", getFarmerSupplies);
router.get("/", getAllSupplies);
router.put("/:id", updateSupplyStatus);
router.put("/settle/:id", settleSupply);
router.delete("/:id", deleteSupply);

export default router;
