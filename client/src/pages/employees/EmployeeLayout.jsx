import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import assets from "../../assets/assets";
import toast from "react-hot-toast";

const EmployeeLayout = () => {
  const { setIsEmployee } = useAppContext();
  const navigate = useNavigate();

  const sidebarLinks = [
    { name: "Dashboard", path: "/employee", icon: assets.home_icon },
    { name: "Employee List", path: "/employee/list", icon: assets.users_icon },
    { name: "Add Employee", path: "/employee/add", icon: assets.add_icon },
    { name: "Attendance", path: "/employee/attendance", icon: assets.calendar_icon },
    { name: "Payroll", path: "/employee/payroll", icon: assets.coin_icon },
    { name: "Leaves", path: "/employee/leaves", icon: assets.calender_icon },
    { name: "My Profile", path: "/employee/profile", icon: assets.profile_icon },
  ];

  const handleLogout = () => {
    setIsEmployee(false);
    navigate("/");
    toast.success("Logged out successfully");
  };

  return (
    <>
      {/* Top Navbar */}
      <div className="flex justify-between items-center px-6 py-3 border-b bg-white">
        <Link to="/">
          <img src={assets.logo} className="w-32" alt="logo" />
        </Link>
        <div className="flex items-center gap-4">
          <p className="font-medium text-gray-700">Employee Panel</p>
          <button
            onClick={handleLogout}
            className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition flex items-center gap-2"
          >
            <img src={assets.logout_icon} alt="" className="w-4 h-4" />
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
              end={item.path === "/employee"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-6 py-3 transition ${
                  isActive
                    ? "bg-[#4fbf8b]/10 text-[#4fbf8b] border-r-4 border-[#4fbf8b]"
                    : "text-gray-600 hover:bg-gray-100"
                }`
              }
            >
              {item.icon && <img src={item.icon} alt="" className="w-5 h-5" />}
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

export default EmployeeLayout;
