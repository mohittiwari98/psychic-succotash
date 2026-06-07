import { useState } from "react";
import { useFarmerContext } from "../context/FarmerContext";
import { useNavigate } from "react-router-dom";

const RentEquipment = () => {
  const { rentEquipment } = useFarmerContext();
  const navigate = useNavigate();

  const [selectedEquipment, setSelectedEquipment] = useState(null);

  const [formData, setFormData] = useState({
    item: "",
    duration: "",
    condition: "",
    quantity: 1,
  });

  const equipmentOptions = [
    { item: "Tractor", icon: "🚜", duration: "6 Months", condition: "Return after harvest" },
    { item: "Harvester", icon: "🌾", duration: "4 Months", condition: "Return after harvest" },
    { item: "Seeder", icon: "🌱", duration: "3 Months", condition: "Use for crop" },
    { item: "Irrigation Machine", icon: "💧", duration: "6 Months", condition: "Return after season" },
    { item: "Seeds", icon: "🌿", duration: "4 Months", condition: "Use for crop" },
    { item: "Fertilizers", icon: "🧪", duration: "Season", condition: "Included" },
    { item: "Pesticides", icon: "🔬", duration: "Season", condition: "Included" },
  ];

  const handleEquipmentSelect = (equipment) => {
    setSelectedEquipment(equipment);

    setFormData({
      item: equipment.item,
      duration: equipment.duration,
      condition: equipment.condition,
      quantity: 1,
    });
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    rentEquipment(formData);
    navigate("/farmer/rentals");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
          🌾 Rent Farming Equipment
        </h1>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* ================= EQUIPMENT LIST ================= */}
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-5">
              Available Equipment
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">
              {equipmentOptions.map((equipment, index) => (
                <div
                  key={index}
                  onClick={() => handleEquipmentSelect(equipment)}
                  className={`cursor-pointer rounded-xl border p-5 transition-all duration-300 hover:shadow-lg hover:scale-[1.02]
                  ${
                    selectedEquipment?.item === equipment.item
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <div className="text-4xl mb-3">
                    {equipment.icon}
                  </div>

                  <h3 className="font-semibold text-lg">
                    {equipment.item}
                  </h3>

                  <p className="text-sm text-gray-600 mt-1">
                    ⏳ {equipment.duration}
                  </p>

                  <p className="text-sm text-gray-500">
                    {equipment.condition}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ================= BOOKING PANEL ================= */}
          <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-5">
              Rental Details
            </h2>

            {selectedEquipment ? (
              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Equipment */}
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Equipment
                  </label>
                  <input
                    value={formData.item}
                    readOnly
                    className="w-full mt-1 px-4 py-3 rounded-lg bg-gray-100 border"
                  />
                </div>

                {/* Duration */}
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Duration
                  </label>
                  <input
                    value={formData.duration}
                    readOnly
                    className="w-full mt-1 px-4 py-3 rounded-lg bg-gray-100 border"
                  />
                </div>

                {/* Condition */}
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Agreement Condition
                  </label>
                  <textarea
                    value={formData.condition}
                    readOnly
                    rows="3"
                    className="w-full mt-1 px-4 py-3 rounded-lg bg-gray-100 border"
                  />
                </div>

                {/* Quantity */}
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Quantity
                  </label>
                  <input
                    type="number"
                    name="quantity"
                    min="1"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    className="w-full mt-1 px-4 py-3 rounded-lg border focus:ring-2 focus:ring-green-500 outline-none"
                  />
                </div>

                {/* BUTTON */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-500 to-green-700
                  text-white py-3 rounded-xl font-semibold
                  hover:scale-105 transition"
                >
                  ✅ Confirm Rental
                </button>
              </form>
            ) : (
              <div className="text-center py-16 text-gray-500">
                <div className="text-5xl mb-4">🚜</div>
                Select equipment to continue rental
              </div>
            )}
          </div>
        </div>

        {/* BACK */}
        <div className="mt-10 text-center">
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

export default RentEquipment;