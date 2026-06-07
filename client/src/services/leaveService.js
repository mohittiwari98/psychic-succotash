import axios from "axios";

const API = "http://localhost:5000/api/leaves";

// GET ALL
export const getLeaves = async () => {
  const res = await axios.get(API);
  return res.data;
};

// ADD LEAVE
export const addLeave = async (data) => {
  const res = await axios.post(API, data);
  return res.data;
};

// UPDATE STATUS
export const updateLeaveStatus = async (id, status) => {
  const res = await axios.put(`${API}/${id}`, { status });
  return res.data;
};
