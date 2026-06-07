import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import employeeRoutes from "./routes/employeeRoutes.js";

import attendanceRoutes from "./routes/attendanceRoutes.js";
import leaveRoutes from "./routes/leaveRoutes.js";
import payrollRoutes from "./routes/payroll.routes.js";

// Farmer Routes
import farmerRoutes from "./routes/farmerRoutes.js";
import rentalRoutes from "./routes/rentalRoutes.js";
import supplyRoutes from "./routes/supplyRoutes.js";
import agreementRoutes from "./routes/agreementRoutes.js";
import equipmentRoutes from "./routes/equipmentRoutes.js";

// Vendor Routes
import vendorRoutes from "./routes/vendorRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import productRoutes from "./routes/productRoutes.js";

// Seller Routes
import sellerRoutes from "./routes/sellerRoutes.js";

dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

// Employee Routes
app.use("/api/employees", employeeRoutes);

// HR Routes
app.use("/api/attendance", attendanceRoutes);
app.use("/api/leaves", leaveRoutes);
app.use("/api/payroll", payrollRoutes);

// Farmer Routes
app.use("/api/farmers", farmerRoutes);
app.use("/api/rentals", rentalRoutes);
app.use("/api/supplies", supplyRoutes);
app.use("/api/agreements", agreementRoutes);
app.use("/api/equipment", equipmentRoutes);

// Vendor Routes
app.use("/api/vendors", vendorRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/products", productRoutes);

// Seller Routes
app.use("/api/sellers", sellerRoutes);

app.get("/", (req, res) => {
  res.send("Greencart API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(`🚀 Server running on ${PORT}`)
);
