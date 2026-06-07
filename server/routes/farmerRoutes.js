import express from "express";
import {
  registerFarmer,
  loginFarmer,
  getFarmerProfile,
  updateFarmer,
  getAllFarmers,
} from "../controller/farmer.controller.js";

const router = express.Router();

router.post("/register", registerFarmer);
router.post("/login", loginFarmer);
router.get("/:id", getFarmerProfile);
router.put("/:id", updateFarmer);
router.get("/", getAllFarmers);

export default router;
