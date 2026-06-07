import express from "express";
import {
  markAttendance,
  getAttendance,
  getEmployeeAttendance
} from "../controller/attendance.controller.js";

const router = express.Router();

router.post("/", markAttendance);
router.get("/", getAttendance);
router.get("/:id", getEmployeeAttendance);

export default router;