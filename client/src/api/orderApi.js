import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/orders",
});

// Create Order
export const createOrder = (data) => API.post("/", data);

// Get Seller Orders
export const getSellerOrders = (sellerId) => API.get(`/seller/${sellerId}`);

// Get Vendor Orders
export const getVendorOrders = (vendorId) => API.get(`/vendor/${vendorId}`);

// Assign Vendor to Order
export const assignVendorToOrder = (orderId, vendorId) => API.put(`/assign/${orderId}`, { vendorId });

// Update Order Status
export const updateOrderStatus = (id, data) => API.put(`/${id}`, data);

// Get All Orders (Admin)
export const getAllOrders = () => API.get("/");

// Delete Order
export const deleteOrder = (id) => API.delete(`/${id}`);
