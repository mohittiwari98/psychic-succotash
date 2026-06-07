import { useState, useEffect } from "react";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useFarmerContext } from "../context/FarmerContext";

import {
  FiHome,
  FiTruck,
  FiClipboard,
  FiPackage,
  FiFileText,
  FiUser,
  FiLogOut,
  FiMenu,
} from "react-icons/fi";

const FarmerLayout = () => {
  const { farmerData, farmerLogout } = useFarmerContext();
  const navigate = useNavigate();
  const location = useLocation();

  const [activeTab, setActiveTab] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (!farmerData) navigate("/farmer/login");
  }, [farmerData]);

  useEffect(() => {
    const path = location.pathname;
    if (path === "/farmer") setActiveTab("dashboard");
    else if (path.includes("rent")) setActiveTab("rent");
    else if (path.includes("rentals")) setActiveTab("rentals");
    else if (path.includes("supply")) setActiveTab("supply");
    else if (path.includes("agreements")) setActiveTab("agreements");
    else if (path.includes("profile")) setActiveTab("profile");
  }, [location]);

  if (!farmerData) return null;

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: <FiHome />, path: "/farmer" },
    { id: "rent", label: "Rent Equipment", icon: <FiTruck />, path: "/farmer/rent" },
    { id: "rentals", label: "My Rentals", icon: <FiClipboard />, path: "/farmer/rentals" },
    { id: "supply", label: "Supply Products", icon: <FiPackage />, path: "/farmer/supply" },
    { id: "agreements", label: "Agreements", icon: <FiFileText />, path: "/farmer/agreements" },
    { id: "profile", label: "Profile", icon: <FiUser />, path: "/farmer/profile" },
  ];

  const handleLogout = () => {
    farmerLogout();
    navigate("/farmer/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* ================= SIDEBAR ================= */}
      <div
        className={`${
          collapsed ? "w-20" : "w-64"
        } transition-all duration-300 
        bg-gradient-to-b from-[#4fbf8b] to-[#2f9e6f]
        text-white shadow-xl fixed h-full`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-5">
          {!collapsed && (
            <h2 className="text-xl font-bold tracking-wide">
              Farmer Panel
            </h2>
          )}

          <FiMenu
            size={22}
            className="cursor-pointer"
            onClick={() => setCollapsed(!collapsed)}
          />
        </div>

        {/* Menu */}
        <nav className="mt-6 space-y-2 px-3">
          {menuItems.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl
              transition-all duration-200 group
              ${
                activeTab === item.id
                  ? "bg-white text-[#4fbf8b] shadow-lg"
                  : "hover:bg-white/20"
              }`}
            >
              <span className="text-xl">{item.icon}</span>

              {!collapsed && (
                <span className="font-medium">{item.label}</span>
              )}
            </Link>
          ))}
        </nav>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="absolute bottom-6 left-3 right-3
          flex items-center justify-center gap-2
          bg-white text-[#4fbf8b]
          py-3 rounded-xl font-semibold
          hover:bg-gray-100 transition"
        >
          <FiLogOut />
          {!collapsed && "Logout"}
        </button>
      </div>

      {/* ================= MAIN AREA ================= */}
      <div
        className={`flex-1 transition-all duration-300 ${
          collapsed ? "ml-20" : "ml-64"
        }`}
      >
        {/* Top Navbar */}
        <div className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold text-gray-700">
            Welcome 👋 {farmerData?.name}
          </h1>

          <div className="flex items-center gap-3">
            <img
              src="https://i.pravatar.cc/40"
              alt="profile"
              className="w-10 h-10 rounded-full border"
            />
          </div>
        </div>

        {/* Page Content */}
        <div className="p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default FarmerLayout;