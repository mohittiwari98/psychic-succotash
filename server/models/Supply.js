import mongoose from "mongoose";

const supplySchema = new mongoose.Schema({
  farmer: { type: mongoose.Schema.Types.ObjectId, ref: "Farmer", required: true },
  agreement: { type: mongoose.Schema.Types.ObjectId, ref: "Agreement" },
  type: { type: String, required: true },
  quantity: { type: String, required: true },
  quantityKg: { type: Number, required: true },
  unit: { type: String },
  image: { type: String },
  pricePerKg: { type: Number, required: true },
  totalAmount: { type: Number, default: 0 },
  deliveryStatus: { type: String, default: "Pending", enum: ["Pending", "Processing", "Delivered"] },
  status: { type: String, default: "Pending", enum: ["Pending", "Approved", "Rejected"] },
  companyShare: { type: Number, default: 0 },
  farmerShare: { type: Number, default: 0 },
  settled: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model("Supply", supplySchema);
