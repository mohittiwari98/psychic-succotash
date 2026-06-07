import mongoose from "mongoose";

const farmerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String },
  aadhaar: { type: String },
  village: { type: String },
  city: { type: String },
  district: { type: String },
  state: { type: String },
  landSize: { type: String },
  cropType: { type: String },
  bankAccount: { type: String },
  ifsc: { type: String },
  status: { type: String, default: "Active" },
}, { timestamps: true });

export default mongoose.model("Farmer", farmerSchema);
