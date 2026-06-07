import mongoose from "mongoose";

const payrollSchema = new mongoose.Schema({
  employee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee"
  },
  name: String,
  department: String,
  baseSalary: {
    type: Number,
    default: 0
  },
  bonus: {
    type: Number,
    default: 0
  },
  deductions: {
    type: Number,
    default: 0
  },
  latePenalties: {
    type: Number,
    default: 0
  },
  leaveDeductions: {
    type: Number,
    default: 0
  },
  finalSalary: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    default: "Pending"
  },
  month: String
}, { timestamps: true });

export default mongoose.model("Payroll", payrollSchema);
