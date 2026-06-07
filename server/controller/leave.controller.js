import Leave from "../models/Leave.js";

export const applyLeave = async (req, res) => {
  const leave = await Leave.create(req.body);
  res.status(201).json(leave);
};

export const getLeaves = async (req, res) => {
  const leaves = await Leave.find()
    .populate("employee");
  res.json(leaves);
};

export const updateLeaveStatus = async (req, res) => {
  const leave = await Leave.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(leave);
};