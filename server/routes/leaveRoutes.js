import express from "express";
import {
  applyLeave,
  getLeaves,
  updateLeaveStatus
} from "../controller/leave.controller.js";

const router = express.Router();

router.post("/", applyLeave);
router.get("/", getLeaves);
router.put("/:id", updateLeaveStatus);

export default router;