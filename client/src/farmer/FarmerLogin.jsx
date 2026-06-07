import { useState } from "react";
import { useFarmerContext } from "../context/FarmerContext";
import { useNavigate, Link } from "react-router-dom";

const FarmerLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    village: "",
    landSize: "",
    cropType: "",
    phone: "",
    aadhaar: "",
    bankAccount: "",
    ifsc: ""
  });

  const { farmerLogin, farmerRegister } = useFarmerContext();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    farmerLogin(email, password);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    farmerRegister({ ...formData, email, password });
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex items-center justify-center 
    bg-gradient-to-br from-green-100 via-white to-green-200 px-4">

      {/* Card */}
      <div className="w-full max-w-md bg-white/90 backdrop-blur-md
      shadow-2xl rounded-3xl p-8 border border-green-100">

        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-green-700">
            {isRegistering ? "🌾 Farmer Registration" : "🌱 Farmer Login"}
          </h2>

          <p className="text-gray-500 mt-2 text-sm">
            {isRegistering
              ? "Join our smart farming ecosystem"
              : "Access your farming dashboard"}
          </p>
        </div>

        {/* ================= LOGIN ================= */}
        {!isRegistering ? (
          <form onSubmit={handleLogin} className="space-y-5">

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl border
              focus:ring-2 focus:ring-green-500 outline-none"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl border
              focus:ring-2 focus:ring-green-500 outline-none"
            />

            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700
              text-white font-semibold py-3 rounded-xl
              transition duration-300 shadow-md hover:shadow-lg"
            >
              Login
            </button>

          </form>
        ) : (

        /* ================= REGISTER ================= */
          <form onSubmit={handleRegister} className="space-y-4">

            <input
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Full Name"
              required
              className="input"
            />

            <input
              name="village"
              value={formData.village}
              onChange={handleInputChange}
              placeholder="Village"
              required
              className="input"
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                name="landSize"
                value={formData.landSize}
                onChange={handleInputChange}
                placeholder="Land Size"
                required
                className="input"
              />

              <input
                name="cropType"
                value={formData.cropType}
                onChange={handleInputChange}
                placeholder="Crop Type"
                required
                className="input"
              />
            </div>

            <input
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="Phone Number"
              required
              className="input"
            />

            <input
              name="aadhaar"
              value={formData.aadhaar}
              onChange={handleInputChange}
              placeholder="Aadhaar Number"
              required
              className="input"
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                name="bankAccount"
                value={formData.bankAccount}
                onChange={handleInputChange}
                placeholder="Bank Account"
                required
                className="input"
              />

              <input
                name="ifsc"
                value={formData.ifsc}
                onChange={handleInputChange}
                placeholder="IFSC Code"
                required
                className="input"
              />
            </div>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              required
              className="input"
            />

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              className="input"
            />

            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700
              text-white font-semibold py-3 rounded-xl
              transition duration-300 shadow-md"
            >
              Register
            </button>

          </form>
        )}

        {/* Toggle */}
        <div className="mt-6 text-center">
          <button
            onClick={() => setIsRegistering(!isRegistering)}
            className="text-green-600 font-medium hover:underline"
          >
            {isRegistering
              ? "Already have an account? Login"
              : "Don't have an account? Register"}
          </button>
        </div>

        {/* Back */}
        <div className="mt-4 text-center">
          <Link to="/" className="text-gray-500 text-sm hover:text-gray-700">
            ← Back to Home
          </Link>
        </div>

      </div>
    </div>
  );
};

export default FarmerLogin;