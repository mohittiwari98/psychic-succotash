import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/agreements",
});

// Create Agreement
export const createAgreement = (data) => API.post("/", data);

// Get Farmer's Agreements
export const getFarmerAgreements = (farmerId) => API.get(`/farmer/${farmerId}`);

// Get All Agreements (Admin)
export const getAllAgreements = () => API.get("/");

// Update Agreement
export const updateAgreement = (id, data) => API.put(`/${id}`, data);

// Request Settlement
export const requestSettlement = (id) => API.post(`/settlement/${id}`);
