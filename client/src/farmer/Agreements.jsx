import { useState } from "react";
import { useFarmerContext } from "../context/FarmerContext";
import { useNavigate } from "react-router-dom";
import { FiCheckCircle, FiFileText, FiPlus } from "react-icons/fi";
import toast from "react-hot-toast";

const Agreements = () => {
  const { agreements, earnings, settleAgreement, addAgreement } = useFarmerContext();
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ company: "", crops: [], share: "25%" });
  const [cropInput, setCropInput] = useState("");

  const cropOptions = ["Wheat", "Rice", "Corn", "Barley", "Soybean", "Cotton", "Sugarcane", "Potato", "Tomato", "Onion", "Mustard", "Groundnut", "Sunflower", "Pulses", "Vegetables"];

  const handleSettlement = async (agreementId) => { await settleAgreement(agreementId); };

  const handleAddCrop = () => {
    if (cropInput && !formData.crops.includes(cropInput)) {
      setFormData({ ...formData, crops: [...formData.crops, cropInput] });
      setCropInput("");
    }
  };

  const handleRemoveCrop = (crop) => { setFormData({ ...formData, crops: formData.crops.filter(c => c !== crop) }); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.company.trim()) { toast.error("Please enter company name"); return; }
    if (formData.crops.length === 0) { toast.error("Please select at least one crop"); return; }
    const success = await addAgreement(formData);
    if (success) { setShowForm(false); setFormData({ company: "", crops: [], share: "25%" }); toast.success("Agreement created!"); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">

        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">🌾 Company Agreements</h1>
          <button onClick={() => setShowForm(!showForm)} className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 transition">
            <FiPlus /> Create Agreement
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
            <h2 className="text-xl font-bold mb-4">Create New Agreement</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label><input type="text" value={formData.company} onChange={(e) => setFormData({...formData, company: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg" placeholder="Enter company name" /></div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Crops</label>
                <div className="flex flex-wrap gap-2 mb-2">{formData.crops.map((crop) => (<span key={crop} className="bg-green-100 text-green-700 px-3 py-1 rounded-full">{crop}<button type="button" onClick={() => handleRemoveCrop(crop)} className="ml-1">×</button></span>))}</div>
                <select value={cropInput} onChange={(e) => setCropInput(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option value="">Select crop</option>{cropOptions.filter(c => !formData.crops.includes(c)).map((crop) => (<option key={crop} value={crop}>{crop}</option>))}
                </select>
                <button type="button" onClick={handleAddCrop} className="mt-2 text-green-600 text-sm">+ Add Crop</button>
              </div>
              <div className="flex gap-4"><button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-lg">Create</button><button type="button" onClick={() => setShowForm(false)} className="border border-gray-300 px-6 py-2 rounded-lg">Cancel</button></div>
            </form>
          </div>
        )}

        <div className="space-y-8">
          {agreements.length > 0 ? (
            agreements.map((agreement) => (
              <div
                key={agreement._id}
                className="bg-white/80 backdrop-blur-lg border border-white/40 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 p-6 md:p-8"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                      {agreement.company}
                    </h2>
                    <p className="text-gray-500 text-sm">
                      Agreement ID: AGRI-{agreement._id?.slice(-8) || "N/A"}
                    </p>
                  </div>

                  <span className={`flex items-center gap-2 px-4 py-1 rounded-full font-medium ${
                    agreement.status === "Active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                  }`}>
                    <FiCheckCircle />
                    {agreement.status}
                  </span>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-5">
                    <h3 className="font-semibold text-gray-700 mb-4">
                      Share Distribution
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Company</span>
                        <span className="font-bold text-red-500">
                          {agreement.share || "25%"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Farmer</span>
                        <span className="font-bold text-green-600">75%</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-5">
                    <h3 className="font-semibold text-gray-700 mb-4">
                      Covered Crops
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {(agreement.crops || []).length > 0 ? (
                        agreement.crops.map((crop, index) => (
                          <span
                            key={index}
                            className="bg-white shadow px-3 py-1 rounded-full text-sm font-medium text-green-700"
                          >
                            🌱 {crop}
                          </span>
                        ))
                      ) : (
                        <span className="text-gray-500">No crops specified</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="font-semibold text-gray-700 mb-4">
                    Settlement Overview
                  </h3>
                  <div className="bg-gradient-to-r from-green-100 via-white to-blue-100 rounded-xl p-6 flex flex-col md:flex-row justify-between items-center gap-6 text-center">
                    <div>
                      <p className="text-gray-500 text-sm">Total Produce</p>
                      <p className="text-3xl font-bold">{agreement.totalSupply || 0} kg</p>
                    </div>
                    <div className="text-3xl">➡️</div>
                    <div>
                      <p className="text-gray-500 text-sm">Company</p>
                      <p className="text-3xl font-bold text-red-500">{agreement.companyShare || 0} kg</p>
                    </div>
                    <div className="text-3xl">+</div>
                    <div>
                      <p className="text-gray-500 text-sm">Farmer</p>
                      <p className="text-3xl font-bold text-green-600">{agreement.farmerShare || 0} kg</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 grid md:grid-cols-2 gap-4">
                  <button
                    onClick={() => handleSettlement(agreement._id)}
                    className="bg-gradient-to-r from-green-500 to-green-700 text-white py-3 rounded-xl font-semibold hover:scale-105 transition"
                  >
                    Request Settlement
                  </button>
                  <button
                    className="border border-gray-300 py-3 rounded-xl font-semibold hover:bg-gray-100 transition flex items-center justify-center gap-2"
                  >
                    <FiFileText />
                    View History
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📄</div>
              <p className="text-gray-500 text-lg">No agreements yet</p>
            </div>
          )}
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-green-500 to-green-700 text-white rounded-2xl p-6 shadow-lg">
            <p>Total Earnings</p>
            <h2 className="text-3xl font-bold mt-2">₹{earnings.total.toLocaleString()}</h2>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-orange-700 text-white rounded-2xl p-6 shadow-lg">
            <p>Pending Payment</p>
            <h2 className="text-3xl font-bold mt-2">₹{earnings.pending.toLocaleString()}</h2>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-2xl p-6 shadow-lg">
            <p>Settled Amount</p>
            <h2 className="text-3xl font-bold mt-2">₹{(earnings.total - earnings.pending).toLocaleString()}</h2>
          </div>
        </div>

        <div className="text-center mt-10">
          <button
            onClick={() => navigate("/farmer")}
            className="text-green-600 font-semibold hover:underline"
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default Agreements;
