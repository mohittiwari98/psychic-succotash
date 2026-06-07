import axios from "axios";


const API = axios.create({
  baseURL: "http://localhost:5000/api/employees",
});

// ADD
export const addEmployee = (data) =>
  API.post("/add", data);

// GET ALL
export const getEmployees = () =>
  API.get("/");

// DELETE
export const deleteEmployee = (id) =>
  API.delete(`/${id}`);

// ✅ UPDATE
export const updateEmployee = (id, data) =>
  API.put(`/${id}`, data);