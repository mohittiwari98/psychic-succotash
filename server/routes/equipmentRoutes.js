import express from "express";
import {
  addEquipment,
  getAllEquipment,
  getAvailableEquipment,
  updateEquipment,
  deleteEquipment,
} from "../controller/equipment.controller.js";

const router = express.Router();

router.post("/", addEquipment);
router.get("/", getAllEquipment);
router.get("/available", getAvailableEquipment);
router.put("/:id", updateEquipment);
router.delete("/:id", deleteEquipment);

export default router;
