import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/farmers",
});

// Register
export const registerFarmer = (data) => API.post("/register", data);

// Login
export const loginFarmer = (data) => API.post("/login", data);

// Get Profile
export const getFarmerProfile = (id) => API.get(`/${id}`);

// Update Profile
export const updateFarmerProfile = (id, data) => API.put(`/${id}`, data);

// Get All Farmers (Admin)
export const getAllFarmers = () => API.get("/");
