import express from "express";
import {
  createPayroll,
  getPayrolls,
  updatePayroll,
  paySalary
} from "../controller/payroll.controller.js";

const router = express.Router();

router.post("/", createPayroll);
router.get("/", getPayrolls);
router.put("/:id", updatePayroll);
router.put("/pay/:id", paySalary);

export default router;