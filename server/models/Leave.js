import mongoose from "mongoose";

const leaveSchema = new mongoose.Schema({
  employee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee"
  },
  leaveType: {
    type: String,
    default: "Casual Leave"
  },
  startDate: Date,
  endDate: Date,
  reason: String,
  status: {
    type: String,
    default: "Pending"
  }
}, { timestamps: true });

export default mongoose.model("Leave", leaveSchema);
