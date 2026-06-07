import axios from "axios";

const API = "http://localhost:5000/api/leaves";

export const applyLeave = (data) =>
  axios.post(API, data);

export const getLeaves = () =>
  axios.get(API);

export const updateLeaveStatus = (id, data) =>
  axios.put(`${API}/${id}`, data);