import express from "express";
import {
  registerVendor,
  loginVendor,
  getVendorProfile,
  updateVendorProfile,
  requestPayout,
  getAllVendors
} from "../controller/vendor.controller.js";

const router = express.Router();

router.post("/register", registerVendor);
router.post("/login", loginVendor);
router.get("/:id", getVendorProfile);
router.put("/:id", updateVendorProfile);
router.post("/payout/:id", requestPayout);
router.get("/", getAllVendors);

export default router;
