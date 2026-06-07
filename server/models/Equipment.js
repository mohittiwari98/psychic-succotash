import mongoose from "mongoose";

const equipmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  icon: { type: String },
  category: { type: String },
  description: { type: String },
  duration: { type: String },
  condition: { type: String },
  price: { type: Number },
  available: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model("Equipment", equipmentSchema);
