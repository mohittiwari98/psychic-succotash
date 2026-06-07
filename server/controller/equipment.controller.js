import Equipment from "../models/Equipment.js";

/* ===============================
   ADD EQUIPMENT
============================== */
export const addEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.create(req.body);
    res.status(201).json({
      success: true,
      message: "Equipment added successfully",
      equipment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   GET ALL EQUIPMENT
============================== */
export const getAllEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      equipment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   GET AVAILABLE EQUIPMENT
============================== */
export const getAvailableEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.find({ available: true }).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      equipment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   UPDATE EQUIPMENT
============================== */
export const updateEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json({
      success: true,
      message: "Equipment updated",
      equipment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   DELETE EQUIPMENT
============================== */
export const deleteEquipment = async (req, res) => {
  try {
    await Equipment.findByIdAndDelete(req.params.id);
    res.status(200).json({
      success: true,
      message: "Equipment deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
