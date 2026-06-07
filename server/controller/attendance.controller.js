import Attendance from "../models/Attendance.js";

// MARK ATTENDANCE
export const markAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.create(req.body);
    res.status(201).json(attendance);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET ALL
export const getAttendance = async (req, res) => {
  const data = await Attendance.find()
    .populate("employee");
  res.json(data);
};

// GET BY EMPLOYEE
export const getEmployeeAttendance = async (req, res) => {
  const data = await Attendance.find({
    employee: req.params.id,
  });
  res.json(data);
};