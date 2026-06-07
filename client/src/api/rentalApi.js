import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/rentals",
});

// Create Rental
export const createRental = (data) => API.post("/", data);

// Get Farmer's Rentals
export const getFarmerRentals = (farmerId) => API.get(`/farmer/${farmerId}`);

// Get All Rentals (Admin)
export const getAllRentals = () => API.get("/");

// Update Rental Status
export const updateRentalStatus = (id, status) => API.put(`/${id}`, { status });

// Delete Rental
export const deleteRental = (id) => API.delete(`/${id}`);
