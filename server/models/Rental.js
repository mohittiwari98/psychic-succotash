import mongoose from "mongoose";

const rentalSchema = new mongoose.Schema({
  farmer: { type: mongoose.Schema.Types.ObjectId, ref: "Farmer", required: true },
  // equipment is optional - frontend sends item as string instead of ObjectId
  equipment: { type: mongoose.Schema.Types.ObjectId, ref: "Equipment" },
  item: { type: String, required: true },
  duration: { type: String, required: true },
  condition: { type: String },
  quantity: { type: Number, default: 1 },
  dueDate: { type: Date },
  status: { type: String, default: "Active", enum: ["Active", "Returned", "Pending"] },
  rentalFee: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model("Rental", rentalSchema);
