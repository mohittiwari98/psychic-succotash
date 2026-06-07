import { useState } from "react";
import { useFarmerContext } from "../context/FarmerContext";
import { useNavigate } from "react-router-dom";

const FarmerProfile = () => {
  const { farmerData, updateFarmer } = useFarmerContext();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState(
    farmerData || {
      name: "",
      village: "",
      landSize: "",
      cropType: "",
      phone: "",
      aadhaar: "",
      bankAccount: "",
      ifsc: "",
    }
  );

  const handleInputChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSave = async (e) => {
    e.preventDefault();
    const success = await updateFarmer(formData);
    if (success) {
      setIsEditing(false);
    }
  };

  /* ================= LOGIN CHECK ================= */
  if (!farmerData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100">
        <div className="bg-white shadow-xl rounded-2xl p-10 text-center">
          <p className="text-gray-600 text-lg">
            Please login to view your profile
          </p>

          <button
            onClick={() => navigate("/farmer/login")}
            className="mt-6 bg-green-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-green-700 transition"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">

        {/* ========= TITLE ========= */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
          🌾 Farmer Profile
        </h1>

        {/* ========= PROFILE CARD ========= */}
        <div className="bg-white/70 backdrop-blur-lg shadow-xl rounded-3xl p-6 md:p-10 border border-green-100">

          {/* HEADER */}
          <div className="flex flex-col md:flex-row items-center gap-6 border-b pb-8 mb-8">
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-green-400 to-emerald-600 flex items-center justify-center text-white text-4xl shadow-lg">
              👨‍🌾
            </div>

            <div className="text-center md:text-left">
              <h2 className="text-2xl font-bold text-gray-800">
                {farmerData.name || "Farmer"}
              </h2>

              <p className="text-gray-500">
                {farmerData.email || "farmer@email.com"}
              </p>

              <span className="inline-block mt-2 px-4 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                Active Farmer
              </span>
            </div>
          </div>

          {/* ================= VIEW MODE ================= */}
          {!isEditing ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                {[
                  ["Village", farmerData.village],
                  ["Land Size", farmerData.landSize],
                  ["Crop Type", farmerData.cropType],
                  ["Phone", farmerData.phone],
                  [
                    "Aadhaar",
                    farmerData.aadhaar
                      ? `XXXX-XXXX-${farmerData.aadhaar.slice(-4)}`
                      : "",
                  ],
                  [
                    "Bank Account",
                    farmerData.bankAccount
                      ? `XXXX${farmerData.bankAccount.slice(-4)}`
                      : "",
                  ],
                  ["IFSC", farmerData.ifsc],
                ].map(([label, value], i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition border"
                  >
                    <p className="text-gray-500 text-sm">{label}</p>
                    <p className="font-semibold text-gray-800 mt-1">
                      {value || "Not Set"}
                    </p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setIsEditing(true)}
                className="mt-8 w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-xl font-semibold hover:scale-[1.02] transition"
              >
                Edit Profile
              </button>
            </>
          ) : (
            /* ================= EDIT MODE ================= */
            <form onSubmit={handleSave} className="space-y-6">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {Object.keys(formData).map((field) => (
                  <div key={field}>
                    <label className="text-sm font-medium text-gray-600 capitalize">
                      {field}
                    </label>

                    <input
                      type="text"
                      name={field}
                      value={formData[field]}
                      onChange={handleInputChange}
                      className="w-full mt-1 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-500 outline-none transition"
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-col md:flex-row gap-4">
                <button
                  type="submit"
                  className="flex-1 bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition"
                >
                  Save Changes
                </button>

                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex-1 border border-gray-300 py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        {/* BACK BUTTON */}
        <div className="text-center mt-10">
          <button
            onClick={() => navigate("/farmer")}
            className="text-green-700 font-semibold hover:underline"
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default FarmerProfile;