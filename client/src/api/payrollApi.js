import axios from "axios";

const API = "http://localhost:5000/api/payroll";

export const createPayroll = (data) =>
  axios.post(API, data);

export const getPayrolls = () =>
  axios.get(API);

export const updatePayroll = (id, data) =>
  axios.put(`${API}/${id}`, data);