import express from "express";
import {
  createAgreement,
  getFarmerAgreements,
  getAllAgreements,
  updateAgreement,
  requestSettlement,
} from "../controller/agreement.controller.js";

const router = express.Router();

router.post("/", createAgreement);
router.get("/farmer/:farmerId", getFarmerAgreements);
router.get("/", getAllAgreements);
router.put("/:id", updateAgreement);
router.post("/settlement/:id", requestSettlement);

export default router;
