import { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

import {
  getEmployees,
  deleteEmployee,
  updateEmployee,
} from "../../api/employeeApi";

const EmployeeList = () => {
  const { currency } = useAppContext();

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("All");

  const [editingEmployee, setEditingEmployee] = useState(null);
  const [viewingEmployee, setViewingEmployee] = useState(null);

  const departments = [
    "All",
    "HR",
    "Sales",
    "Marketing",
    "Finance",
    "Operations",
    "IT",
  ];

  /* =============================
        FETCH EMPLOYEES
  ============================== */
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const res = await getEmployees();
      
      // ✅ FIXED: Backend returns { success: true, employees: [...] }
      setEmployees(res.data?.employees || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load employees");
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  /* =============================
        DELETE
  ============================== */
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;

    try {
      await deleteEmployee(id);
      toast.success("Employee deleted successfully");
      fetchEmployees();
    } catch {
      toast.error("Delete failed");
    }
  };

  /* =============================
        TOGGLE STATUS
  ============================== */
  const toggleStatus = async (emp) => {
    try {
      const newStatus = emp.status === "Active" ? "Inactive" : "Active";
      const updated = { ...emp, status: newStatus };

      await updateEmployee(emp._id, updated);
      toast.success(`Status changed to ${newStatus}`);
      fetchEmployees();
    } catch {
      toast.error("Update failed");
    }
  };

  /* =============================
        SAVE EDIT
  ============================== */
  const handleSaveEdit = async () => {
    try {
      await updateEmployee(editingEmployee._id, editingEmployee);
      toast.success("Employee updated successfully");
      setEditingEmployee(null);
      fetchEmployees();
    } catch {
      toast.error("Update failed");
    }
  };

  /* =============================
        FILTER
  ============================== */
  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDept =
      selectedDepartment === "All" || emp.department === selectedDepartment;

    return matchesSearch && matchesDept;
  });

  const getStatusColor = (status) => {
    if (status === "Active") return "bg-green-100 text-green-700";
    if (status === "Inactive") return "bg-red-100 text-red-700";
    return "bg-yellow-100 text-yellow-700";
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold">Employee List</h1>
        <p className="text-gray-500">Manage company employees</p>
      </div>

      {/* FILTERS */}
      <div className="bg-white p-4 rounded-xl shadow border flex flex-col md:flex-row gap-4">
        <input
          placeholder="Search by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:border-[#4fbf8b]"
        />

        <select
          value={selectedDepartment}
          onChange={(e) => setSelectedDepartment(e.target.value)}
          className="input px-4 py-2 border rounded-lg focus:outline-none focus:border-[#4fbf8b]"
        >
          {departments.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow border overflow-x-auto">
        {loading ? (
          <p className="p-6 text-center text-gray-500">Loading Employees...</p>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-4 text-left">Name</th>
                <th>Role</th>
                <th>Department</th>
                <th>Salary</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((emp) => (
                <tr key={emp._id} className="border-t hover:bg-gray-50">
                  <td className="p-4">
                    <p className="font-medium">{emp.name}</p>
                    <p className="text-sm text-gray-500">{emp.email}</p>
                  </td>
                  <td>{emp.role}</td>
                  <td>{emp.department}</td>
                  <td>
                    {currency}
                    {emp.salary?.toLocaleString() || "0"}
                  </td>
                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(emp.status)}`}
                    >
                      {emp.status}
                    </span>
                  </td>
                  <td className="flex gap-2 p-4">
                    <button
                      onClick={() => setViewingEmployee(emp)}
                      className="iconBtn text-blue-600"
                    >
                      👁
                    </button>
                    <button
                      onClick={() => setEditingEmployee(emp)}
                      className="iconBtn text-yellow-600"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => toggleStatus(emp)}
                      className="iconBtn text-purple-600"
                    >
                      🔄
                    </button>
                    <button
                      onClick={() => handleDelete(emp._id)}
                      className="iconBtn text-red-500"
                    >
                      🗑
                    </button>
                  </td>
                </tr>
              ))}
              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-gray-400">
                    No employees found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* ===================== VIEW MODAL ===================== */}
      {viewingEmployee && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-[420px] overflow-hidden">
            <div className="bg-gradient-to-r from-[#4fbf8b] to-[#3b82f6] p-6 text-white">
              <h2 className="text-2xl font-bold">{viewingEmployee.name}</h2>
              <p className="opacity-90">{viewingEmployee.email}</p>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="font-medium text-gray-500">Role:</span> {viewingEmployee.role}</div>
                <div><span className="font-medium text-gray-500">Department:</span> {viewingEmployee.department}</div>
                <div><span className="font-medium text-gray-500">Salary:</span> {currency}{viewingEmployee.salary?.toLocaleString()}</div>
                <div><span className="font-medium text-gray-500">Status:</span> {viewingEmployee.status}</div>
              </div>
            </div>

            <div className="border-t p-4">
              <button
                onClick={() => setViewingEmployee(null)}
                className="w-full bg-gray-100 hover:bg-gray-200 py-3 rounded-xl font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================== EDIT MODAL ===================== */}
      {editingEmployee && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-[480px] p-8">
            <h2 className="text-2xl font-bold mb-6">Edit Employee</h2>

            <div className="space-y-5">
              <input
                type="text"
                value={editingEmployee.name}
                onChange={(e) =>
                  setEditingEmployee({ ...editingEmployee, name: e.target.value })
                }
                className="input w-full px-4 py-3 border rounded-xl"
                placeholder="Name"
              />

              <input
                type="email"
                value={editingEmployee.email}
                onChange={(e) =>
                  setEditingEmployee({ ...editingEmployee, email: e.target.value })
                }
                className="input w-full px-4 py-3 border rounded-xl"
                placeholder="Email"
              />

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  value={editingEmployee.role}
                  onChange={(e) =>
                    setEditingEmployee({ ...editingEmployee, role: e.target.value })
                  }
                  className="input w-full px-4 py-3 border rounded-xl"
                  placeholder="Role"
                />

                <select
                  value={editingEmployee.department}
                  onChange={(e) =>
                    setEditingEmployee({ ...editingEmployee, department: e.target.value })
                  }
                  className="input w-full px-4 py-3 border rounded-xl"
                >
                  {departments.slice(1).map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <input
                type="number"
                value={editingEmployee.salary}
                onChange={(e) =>
                  setEditingEmployee({ ...editingEmployee, salary: Number(e.target.value) })
                }
                className="input w-full px-4 py-3 border rounded-xl"
                placeholder="Salary"
              />

              <div className="flex gap-4">
                <button
                  onClick={() => setEditingEmployee(null)}
                  className="flex-1 py-3 border border-gray-300 rounded-xl font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEdit}
                  className="flex-1 bg-[#4fbf8b] text-white py-3 rounded-xl font-medium hover:bg-[#3ba66f]"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeList;