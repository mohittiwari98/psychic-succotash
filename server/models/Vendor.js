import mongoose from "mongoose";

const vendorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String },
  address: { type: String },
  earnings: { type: Number, default: 0 },
  pendingPayout: { type: Number, default: 0 },
  totalOrders: { type: Number, default: 0 },
  totalProducts: { type: Number, default: 0 },
  status: { type: String, default: "Active", enum: ["Active", "Suspended", "Inactive"] },
}, { timestamps: true });

export default mongoose.model("Vendor", vendorSchema);
