import express from "express";
import {
  createRental,
  getFarmerRentals,
  getAllRentals,
  updateRentalStatus,
  deleteRental,
} from "../controller/rental.controller.js";

const router = express.Router();

router.post("/", createRental);
router.get("/farmer/:farmerId", getFarmerRentals);
router.get("/", getAllRentals);
router.put("/:id", updateRentalStatus);
router.delete("/:id", deleteRental);

export default router;
