import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/equipment",
});

// Add Equipment
export const addEquipment = (data) => API.post("/", data);

// Get All Equipment
export const getAllEquipment = () => API.get("/");

// Get Available Equipment
export const getAvailableEquipment = () => API.get("/available");

// Update Equipment
export const updateEquipment = (id, data) => API.put(`/${id}`, data);

// Delete Equipment
export const deleteEquipment = (id) => API.delete(`/${id}`);
