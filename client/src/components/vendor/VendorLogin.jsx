import { useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import assets from "../../assets/assets";
import { loginVendor } from "../../api/vendorApi";

const VendorLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { setIsVendor } = useAppContext();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }

    try {
      setLoading(true);
      const res = await loginVendor({ email, password });
      
      if (res.data.success) {
        localStorage.setItem("vendorId", res.data.vendor._id);
        setIsVendor(true);
        toast.success("Welcome to Vendor Panel!");
        navigate("/vendor");
      } else {
        toast.error(res.data.message || "Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error(error.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center w-full sm:max-w-md p-8 rounded-lg border border-gray-200 shadow-lg"
      >
        <div className="mb-6">
          <img src={assets.logo} alt="logo" className="w-32" />
        </div>
        
        <h2 className="text-2xl font-semibold mb-2">Vendor Login</h2>
        <p className="text-gray-500 mb-6 text-center">
          Manage your products and orders
        </p>

        <div className="w-full space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:border-[#4fbf8b]"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:border-[#4fbf8b]"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-6 bg-[#4fbf8b] text-white py-3 rounded-md font-medium hover:bg-[#3da873] transition-colors disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login as Vendor"}
        </button>

        <p className="mt-4 text-sm text-gray-500">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/vendor-register")}
            className="text-[#4fbf8b] cursor-pointer hover:underline"
          >
            Register here
          </span>
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Are you an admin?{" "}
          <span
            onClick={() => navigate("/seller")}
            className="text-[#4fbf8b] cursor-pointer hover:underline"
          >
            Go to Seller Panel
          </span>
        </p>
      </form>
    </div>
  );
};

export default VendorLogin;
