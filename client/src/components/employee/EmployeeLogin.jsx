import { useState } from "react";
import { useAppContext } from "../../context/AppContext";
import assets from "../../assets/assets";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const EmployeeLogin = () => {
  const { setIsEmployee } = useAppContext();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate login - in production, this would be an API call
    setTimeout(() => {
      setIsEmployee(true);
      navigate("/employee");
      toast.success("Welcome to Employee Portal");
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full mx-4 relative">
        {/* Close Button */}
        <button
          onClick={() => navigate("/")}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <img src={assets.cross_icon} alt="" className="w-6 h-6" />
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <img src={assets.logo} className="w-32 mx-auto mb-4" alt="logo" />
          <h2 className="text-2xl font-bold text-gray-800">Employee Login</h2>
          <p className="text-gray-500 mt-2">Access your employee dashboard</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4fbf8b]"
              placeholder="employee@company.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4fbf8b]"
              placeholder="••••••••"
              required
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input type="checkbox" className="mr-2" />
              <span className="text-sm text-gray-600">Remember me</span>
            </label>
            <a href="#" className="text-sm text-[#4fbf8b] hover:underline">
              Forgot Password?
            </a>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#4fbf8b] text-white rounded-lg hover:bg-[#3da371] transition font-medium disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Demo Login Hint */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-500 text-center">
            Demo: Enter any email and password to login
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmployeeLogin;
