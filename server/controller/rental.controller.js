import Rental from "../models/Rental.js";
import Equipment from "../models/Equipment.js";

/* ===============================
   CREATE RENTAL
============================== */
export const createRental = async (req, res) => {
  try {
    const rental = await Rental.create(req.body);
    res.status(201).json({
      success: true,
      message: "Rental created successfully",
      rental,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   GET RENTALS BY FARMER
============================== */
export const getFarmerRentals = async (req, res) => {
  try {
    const rentals = await Rental.find({ farmer: req.params.farmerId })
      .populate("equipment")
      .sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      rentals,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   GET ALL RENTALS (Admin)
============================== */
export const getAllRentals = async (req, res) => {
  try {
    const rentals = await Rental.find()
      .populate("farmer")
      .populate("equipment")
      .sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      rentals,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   UPDATE RENTAL STATUS
============================== */
export const updateRentalStatus = async (req, res) => {
  try {
    const rental = await Rental.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.status(200).json({
      success: true,
      message: "Rental status updated",
      rental,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   DELETE RENTAL
============================== */
export const deleteRental = async (req, res) => {
  try {
    await Rental.findByIdAndDelete(req.params.id);
    res.status(200).json({
      success: true,
      message: "Rental deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
