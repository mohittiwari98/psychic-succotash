import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema({
  employee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee",
  },
  date: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ["Present", "Absent", "Late", "Half Day"],
    default: "Present",
  },
  checkIn: {
    type: String,
    default: "-"
  },
  checkOut: {
    type: String,
    default: "-"
  },
  workHours: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

export default mongoose.model("Attendance", attendanceSchema);
