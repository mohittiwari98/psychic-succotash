import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/products",
});

// Create Product
export const createProduct = (data) => API.post("/", data);

// Get Vendor Products
export const getVendorProducts = (vendorId) => API.get(`/vendor/${vendorId}`);

// Update Product
export const updateProduct = (id, data) => API.put(`/${id}`, data);

// Delete Product
export const deleteProduct = (id) => API.delete(`/${id}`);

// Toggle Stock
export const toggleStock = (id) => API.put(`/${id}/toggle-stock`);

// Get All Products (for customers)
export const getAllProducts = () => API.get("/");
