import axios from "axios";

const API = "http://localhost:5000/api/attendance";

// GET
export const getAttendance = async () => {
  const res = await axios.get(API);
  return res.data;
};

// MARK ATTENDANCE
export const markAttendance = async (data) => {
  const res = await axios.post(API, data);
  return res.data;
};
