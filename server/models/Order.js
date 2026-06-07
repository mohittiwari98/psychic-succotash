import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
  vendor: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor" },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  image: { type: String }
});

const orderSchema = new mongoose.Schema({
  seller: { type: mongoose.Schema.Types.ObjectId, ref: "Seller" },
  vendor: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor" },
  customer: {
    name: { type: String, required: true },
    address: { type: String, required: true },
    phone: { type: String, required: true }
  },
  items: [orderItemSchema],
  amount: { type: Number, required: true },
  status: { 
    type: String, 
    default: "Pending", 
    enum: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"] 
  },
  paymentType: { type: String, enum: ["Online", "COD"], default: "COD" },
  isPaid: { type: Boolean, default: false },
  assignedVendor: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor" },
  isAssignedToVendor: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);
