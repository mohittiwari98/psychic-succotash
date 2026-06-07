import mongoose from "mongoose";

const agreementSchema = new mongoose.Schema({
  farmer: { type: mongoose.Schema.Types.ObjectId, ref: "Farmer", required: true },
  company: { type: String, required: true },
  share: { type: String, default: "25%" },
  status: { type: String, default: "Active", enum: ["Active", "Terminated", "Pending"] },
  crops: [{ type: String }],
  totalSupply: { type: Number, default: 0 },
  companyShare: { type: Number, default: 0 },
  farmerShare: { type: Number, default: 0 },
  totalEarnings: { type: Number, default: 0 },
  pendingPayment: { type: Number, default: 0 },
  settledAmount: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model("Agreement", agreementSchema);
