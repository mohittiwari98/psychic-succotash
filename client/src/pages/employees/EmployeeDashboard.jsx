import { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import assets from "../../assets/assets";
import { getEmployees } from "../../services/employeeService";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const EmployeeDashboard = () => {
  const { currency } = useAppContext();
  
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  /* ================= FETCH EMPLOYEES ================= */
  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const res = await getEmployees();
      
      // FIXED: Backend returns { success: true, employees: [...] }
      setEmployees(res.data?.employees || []);
    } catch (error) {
      console.error("Failed to load employees:", error);
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  };

  /* ================= STATS ================= */
  const stats = [
    {
      title: "Total Employees",
      value: employees.length,
      icon: assets.users_icon,
    },
    {
      title: "Active Employees",
      value: employees.filter((e) => e.status === "Active").length,
      icon: assets.user_icon,
    },
    {
      title: "On Leave",
      value: employees.filter((e) => e.status === "Leave").length,
      icon: assets.calendar_icon,
    },
    {
      title: "Departments",
      value: [...new Set(employees.map((e) => e.department))].length,
      icon: assets.product_list_icon,
    },
  ];

  /* ================= DEPARTMENT DATA ================= */
  const departmentMap = {};
  employees.forEach((emp) => {
    departmentMap[emp.department] =
      (departmentMap[emp.department] || 0) + 1;
  });

  const departmentStats = Object.keys(departmentMap).map((dept) => ({
    name: dept,
    employees: departmentMap[dept],
  }));

  /* ================= RECENT EMPLOYEES ================= */
  const recentEmployees = [...employees]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const COLORS = ["#4fbf8b", "#3b82f6", "#f59e0b", "#8b5cf6", "#ec4899"];

  return (
    <div className="space-y-6">
      {/* ================= HEADER ================= */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Employee Dashboard</h1>
        <p className="text-gray-500">Company employee overview</p>
      </div>

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow border hover:shadow-md transition"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">{stat.title}</p>
                <h2 className="text-2xl font-bold text-gray-800">
                  {stat.value}
                </h2>
              </div>
              <div className="w-12 h-12 bg-[#4fbf8b]/10 rounded-lg flex items-center justify-center">
                <img src={stat.icon} className="w-6 h-6" alt="" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ================= CHARTS ================= */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Department Pie */}
        <div className="bg-white p-6 rounded-xl shadow border">
          <h3 className="font-semibold mb-4">Department Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={departmentStats}
                dataKey="employees"
                outerRadius={90}
                label
              >
                {departmentStats.map((_, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Salary Chart */}
        <div className="bg-white p-6 rounded-xl shadow border">
          <h3 className="font-semibold mb-4">Salary Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={employees}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" hide />
              <YAxis />
              <Tooltip />
              <Bar dataKey="salary" fill="#4fbf8b" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ================= RECENT EMPLOYEES ================= */}
      <div className="bg-white p-6 rounded-xl shadow border">
        <h3 className="font-semibold mb-4">Recent Employees</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b text-gray-500 text-sm">
                <th className="text-left py-3">Name</th>
                <th className="text-left py-3">Role</th>
                <th className="text-left py-3">Department</th>
                <th className="text-left py-3">Salary</th>
                <th className="text-left py-3">Join Date</th>
              </tr>
            </thead>
            <tbody>
              {recentEmployees.map((emp) => (
                <tr
                  key={emp._id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="py-3 font-medium">{emp.name}</td>
                  <td>{emp.role}</td>
                  <td>
                    <span className="px-2 py-1 bg-[#4fbf8b]/10 text-[#4fbf8b] rounded-full text-xs">
                      {emp.department}
                    </span>
                  </td>
                  <td>
                    {currency}
                    {emp.salary?.toLocaleString() || "0"}
                  </td>
                  <td>
                    {new Date(emp.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              {recentEmployees.length === 0 && !loading && (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-gray-400">
                    No employees found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white px-8 py-4 rounded-xl shadow">Loading employees...</div>
        </div>
      )}
    </div>
  );
};

export default EmployeeDashboard;