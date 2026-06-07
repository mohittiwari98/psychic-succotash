import axios from "axios";

const API = "http://localhost:5000/api/attendance";

export const markAttendance = (data) =>
  axios.post(API, data);

export const getAttendance = () =>
  axios.get(API);

export const getEmployeeAttendance = (id) =>
  axios.get(`${API}/${id}`);