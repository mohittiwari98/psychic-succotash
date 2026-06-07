import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  vendor: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor", required: true },
  name: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  offerPrice: { type: Number },
  description: { type: String },
  image: [{ type: String }],
  inStock: { type: Boolean, default: true },
  stock: { type: Number, default: 0 },
  totalSales: { type: Number, default: 0 }, // Calculated as offerPrice * stock
}, { timestamps: true });

// Calculate totalSales before saving
productSchema.pre('save', function(next) {
  const price = this.offerPrice || this.price || 0;
  this.totalSales = price * (this.stock || 0);
  next();
});

export default mongoose.model("Product", productSchema);
