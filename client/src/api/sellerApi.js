import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/sellers",
});

// Register Seller
export const registerSeller = (data) => API.post("/register", data);

// Login Seller
export const loginSeller = (data) => API.post("/login", data);

// Get Seller Profile
export const getSellerProfile = (sellerId) => API.get(`/${sellerId}`);

// Update Seller Profile
export const updateSellerProfile = (sellerId, data) => API.put(`/${sellerId}`, data);

// Get All Sellers
export const getAllSellers = () => API.get("/");
