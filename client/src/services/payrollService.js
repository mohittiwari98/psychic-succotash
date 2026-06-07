import axios from "axios";

const API = "http://localhost:5000/api/payroll";

export const getPayrolls = async () => {
  const res = await axios.get(API);
  return res.data;
};

export const createPayroll = (data) => axios.post(API, data);

export const updatePayroll = (id, data) =>
  axios.put(`${API}/${id}`, data);

export const paySalary = async (id) => {
  const res = await axios.put(`${API}/pay/${id}`);
  return res.data;
};