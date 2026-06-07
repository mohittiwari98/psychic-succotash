import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/vendors",
});

// Register Vendor
export const registerVendor = (data) => API.post("/register", data);

// Login Vendor
export const loginVendor = (data) => API.post("/login", data);

// Get Vendor Profile
export const getVendorProfile = (vendorId) => API.get(`/${vendorId}`);

// Update Vendor Profile
export const updateVendorProfile = (vendorId, data) => API.put(`/${vendorId}`, data);

// Request Payout
export const requestPayout = (vendorId) => API.post(`/payout/${vendorId}`);

// Get All Vendors (Admin)
export const getAllVendors = () => API.get("/");
