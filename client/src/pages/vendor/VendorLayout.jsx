import { Link, NavLink, Outlet } from "react-router-dom";
import assets from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";

const VendorLayout = () => {
  const { setIsVendor } = useAppContext();

  const sidebarLinks = [
    { name: "Dashboard", path: "/vendor" },
    { name: "My Products", path: "/vendor/products" },
    { name: "Orders", path: "/vendor/orders" },
    { name: "Earnings", path: "/vendor/earnings" },
    { name: "Profile", path: "/vendor/profile" },
  ];

  const logout = () => {
    setIsVendor(false);
    localStorage.removeItem("vendorId");
  };

  return (
    <>
      {/* Top Navbar */}
      <div className="flex justify-between items-center px-6 py-3 border-b bg-white">
        <Link to="/">
          <img src={assets.logo} className="w-32" alt="logo" />
        </Link>
        <div className="flex items-center gap-4">
          <p className="font-medium text-gray-700">Vendor Panel</p>
          <button
            onClick={logout}
            className="border border-[#4fbf8b] text-[#4fbf8b] hover:bg-[#4fbf8b] hover:text-white transition-all duration-200 rounded-full text-sm px-4 py-1.5"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-60 min-h-screen border-r bg-white pt-5">
          {sidebarLinks.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              end={item.path === "/vendor"}
              className={({ isActive }) =>
                `block px-6 py-3 transition ${
                  isActive
                    ? "bg-[#4fbf8b]/10 text-[#4fbf8b] border-r-4 border-[#4fbf8b]"
                    : "text-gray-600 hover:bg-gray-100"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 p-8 bg-gray-50">
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default VendorLayout;
