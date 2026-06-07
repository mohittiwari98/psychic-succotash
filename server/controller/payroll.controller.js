import Payroll from "../models/Payroll.js";

// CREATE
export const createPayroll = async (req,res)=>{
  const payroll = await Payroll.create(req.body);
  res.json(payroll);
};

// GET
export const getPayrolls = async (req,res)=>{
  const payrolls = await Payroll.find().populate("employee");
  res.json(payrolls);
};

// UPDATE
export const updatePayroll = async (req,res)=>{
  const updated = await Payroll.findByIdAndUpdate(
    req.params.id,
    req.body,
    {new:true}
  );
  res.json(updated);
};

// PAY SALARY
export const paySalary = async (req,res)=>{
  const payroll = await Payroll.findByIdAndUpdate(
    req.params.id,
    {status:"Paid"},
    {new:true}
  );
  res.json(payroll);
};
