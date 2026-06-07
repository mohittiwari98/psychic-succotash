import { useState } from "react";
import { useFarmerContext } from "../context/FarmerContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const SupplyProducts = () => {
  const { supplyProduct } = useFarmerContext();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    type: "",
    quantity: "",
    quantityKg: "",
    unit: "kg",
    pricePerKg: "",
    deliveryStatus: "Pending"
  });
  const [image, setImage] = useState(null);

  const cropTypes = [
    "Wheat", "Rice", "Corn", "Barley", "Soybean", 
    "Cotton", "Sugarcane", "Potato", "Tomato", "Onion",
    "Mustard", "Groundnut", "Sunflower", "Pulses", "Vegetables"
  ];

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  // Calculate totals
  const calculateTotals = () => {
    const qty = parseFloat(formData.quantityKg) || 0;
    const price = parseFloat(formData.pricePerKg) || 0;
    const total = qty * price;
    const companyShare = total * 0.25;
    const farmerShare = total * 0.75;
    return { total, companyShare, farmerShare };
  };

  const { total, companyShare, farmerShare } = calculateTotals();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.quantityKg || !formData.pricePerKg) {
      toast.error("Please enter quantity and price per kg");
      return;
    }

    supplyProduct({
      ...formData,
      quantity: `${formData.quantityKg} ${formData.unit}`,
      quantityKg: parseFloat(formData.quantityKg),
      pricePerKg: parseFloat(formData.pricePerKg),
      totalAmount: total,
      companyShare: companyShare,
      farmerShare: farmerShare,
      image: image
    });
    navigate("/farmer");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Supply Products to Company</h1>

        <div className="bg-white rounded-xl shadow-md p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Product Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product Type
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              >
                <option value="">Select crop type</option>
                {cropTypes.map((crop) => (
                  <option key={crop} value={crop}>{crop}</option>
                ))}
              </select>
            </div>

            {/* Quantity in Kg */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantity (kg)
              </label>
              <input
                type="number"
                name="quantityKg"
                value={formData.quantityKg}
                onChange={handleInputChange}
                placeholder="Enter quantity in kg"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
                min="0"
                step="0.01"
              />
            </div>

            {/* Price per Kg */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Price per Kg (₹)
              </label>
              <input
                type="number"
                name="pricePerKg"
                value={formData.pricePerKg}
                onChange={handleInputChange}
                placeholder="Enter price per kg"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
                min="0"
                step="0.01"
              />
            </div>

            {/* Delivery Status */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Delivery Status
              </label>
              <div className="grid grid-cols-3 gap-4">
                {["Pending", "Processing", "Delivered"].map((status) => (
                  <label
                    key={status}
                    className={`border rounded-lg p-4 cursor-pointer transition ${
                      formData.deliveryStatus === status
                        ? "border-green-500 bg-green-50"
                        : "border-gray-200 hover:border-green-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="deliveryStatus"
                      value={status}
                      checked={formData.deliveryStatus === status}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <span className="font-medium">{status}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product Image (Optional)
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              {image && (
                <div className="mt-2">
                  <img src={image} alt="Preview" className="w-24 h-24 object-cover rounded" />
                </div>
              )}
            </div>

            {/* Price Summary */}
            {formData.quantityKg && formData.pricePerKg && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="font-semibold text-green-800 mb-2">Price Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Total Amount:</span>
                    <span className="font-bold">₹{total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-red-600">
                    <span>Company Share (25%):</span>
                    <span className="font-bold">₹{companyShare.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-green-600">
                    <span>Your Share (75%):</span>
                    <span className="font-bold">₹{farmerShare.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Agreement Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-800 mb-2">Agreement Terms</h3>
              <p className="text-blue-700 text-sm">
                By submitting your product, you agree to the company's sharing agreement:
              </p>
              <ul className="text-blue-700 text-sm mt-2 list-disc list-inside">
                <li>Company Share: 25% of total produce value</li>
                <li>Farmer Share: 75% of total produce value</li>
              </ul>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition duration-200"
            >
              Submit Product
            </button>
          </form>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => navigate("/farmer")}
            className="text-green-600 hover:text-green-800 font-medium"
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default SupplyProducts;
