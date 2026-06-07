import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/supplies",
});

// Create Supply
export const createSupply = (data) => API.post("/", data);

// Get Farmer's Supplies
export const getFarmerSupplies = (farmerId) => API.get(`/farmer/${farmerId}`);

// Get All Supplies (Admin)
export const getAllSupplies = () => API.get("/");

// Update Supply Status
export const updateSupplyStatus = (id, data) => API.put(`/${id}`, data);

// Settle Supply
export const settleSupply = (id) => API.put(`/settle/${id}`);

// Delete Supply
export const deleteSupply = (id) => API.delete(`/${id}`);
