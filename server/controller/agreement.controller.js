import Agreement from "../models/Agreement.js";

/* ===============================
   CREATE AGREEMENT
============================== */
export const createAgreement = async (req, res) => {
  try {
    const agreement = await Agreement.create(req.body);
    res.status(201).json({
      success: true,
      message: "Agreement created successfully",
      agreement,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   GET AGREEMENTS BY FARMER
============================== */
export const getFarmerAgreements = async (req, res) => {
  try {
    const agreements = await Agreement.find({ farmer: req.params.farmerId })
      .sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      agreements,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   GET ALL AGREEMENTS (Admin)
============================== */
export const getAllAgreements = async (req, res) => {
  try {
    const agreements = await Agreement.find()
      .populate("farmer")
      .sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      agreements,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   UPDATE AGREEMENT
============================== */
export const updateAgreement = async (req, res) => {
  try {
    const agreement = await Agreement.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json({
      success: true,
      message: "Agreement updated",
      agreement,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   REQUEST SETTLEMENT
============================== */
export const requestSettlement = async (req, res) => {
  try {
    const agreement = await Agreement.findById(req.params.id);
    
    if (!agreement) {
      return res.status(404).json({
        success: false,
        message: "Agreement not found",
      });
    }

    // Update pending payment
    agreement.pendingPayment = agreement.farmerShare;
    await agreement.save();

    res.status(200).json({
      success: true,
      message: "Settlement request submitted",
      agreement,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
