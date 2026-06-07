import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getAttendance, markAttendance } from "../../services/attendanceService";
import { getEmployees } from "../../services/employeeService";

const Attendance = () => {
  const [attendance, setAttendance] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [markModal, setMarkModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [employeeSearch, setEmployeeSearch] = useState("");
  const [listSearch, setListSearch] = useState("");

  const departments = ["All", "HR", "Sales", "Marketing", "Finance", "Operations", "IT"];

  const fetchAttendance = async () => {
    try {
      const res = await getAttendance();
      setAttendance(res.data || res || []);
    } catch {
      toast.error("Failed to load attendance");
    }
  };

  const fetchEmployees = async () => {
    try {
      const res = await getEmployees();
      setEmployees(res.data?.employees || []);
    } catch (error) {
      console.error("Failed to load employees");
    }
  };

  useEffect(() => {
    fetchAttendance();
    fetchEmployees();
  }, []);

  const handleMarkAttendance = async (status) => {
    if (!selectedEmployee) return toast.error("Select employee");

    try {
      await markAttendance({
        employee: selectedEmployee,
        date: selectedDate,
        status,
        checkIn: status !== "Absent" ? "09:00 AM" : "-",
        checkOut: status !== "Absent" ? "06:00 PM" : "-",
        workHours: status === "Present" ? 9 : status === "Half Day" ? 5 : 0,
      });

      toast.success("Attendance marked ✅");
      setMarkModal(false);
      setSelectedEmployee("");
      setEmployeeSearch("");
      fetchAttendance();
    } catch {
      toast.error("Failed to mark attendance");
    }
  };

  const filteredAttendance = attendance.filter((emp) => {
    const dept = selectedDepartment === "All" || emp.employee?.department === selectedDepartment;
    const dateMatch = emp.date?.slice(0, 10) === selectedDate;
    const searchMatch = !listSearch || 
      emp.employee?.name?.toLowerCase().includes(listSearch.toLowerCase()) ||
      emp.employee?.department?.toLowerCase().includes(listSearch.toLowerCase());
    return dept && dateMatch && searchMatch;
  });

  const filteredEmployees = employees.filter(emp => 
    emp.name?.toLowerCase().includes(employeeSearch.toLowerCase()) ||
    emp.department?.toLowerCase().includes(employeeSearch.toLowerCase())
  );

  const todayStats = {
    total: filteredAttendance.length,
    present: filteredAttendance.filter((a) => a.status === "Present").length,
    absent: filteredAttendance.filter((a) => a.status === "Absent").length,
    late: filteredAttendance.filter((a) => a.status === "Late").length,
    halfDay: filteredAttendance.filter((a) => a.status === "Half Day").length,
  };

  const getStatusColor = (status) => {
    if (status === "Present") return "bg-green-100 text-green-700";
    if (status === "Absent") return "bg-red-100 text-red-700";
    if (status === "Late") return "bg-yellow-100 text-yellow-700";
    return "bg-blue-100 text-blue-700";
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold">Attendance</h1>
          <p className="text-gray-500">Track employee attendance</p>
        </div>
        <div className="flex gap-3">
          <select 
            value={selectedDepartment} 
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="input"
          >
            {departments.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="input" />
          <button onClick={() => setMarkModal(true)} className="btn-primary">Mark Attendance</button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl shadow border">
        <input
          type="text"
          placeholder="Search employee in list..."
          value={listSearch}
          onChange={(e) => setListSearch(e.target.value)}
          className="w-full md:w-64 px-4 py-2 border rounded-lg"
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {Object.entries(todayStats).map(([key, value]) => (
          <div key={key} className="card">
            <p className="text-gray-500 capitalize">{key}</p>
            <p className="text-xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow border overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 text-left">Employee</th>
              <th>Department</th>
              <th>Status</th>
              <th>Check In</th>
              <th>Check Out</th>
              <th>Hours</th>
            </tr>
          </thead>
          <tbody>
            {filteredAttendance.map((emp) => (
              <tr key={emp._id} className="border-t">
                <td className="p-4">{emp.employee?.name || "Unknown"}</td>
                <td>{emp.employee?.department || "-"}</td>
                <td>
                  <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(emp.status)}`}>{emp.status}</span>
                </td>
                <td>{emp.checkIn}</td>
                <td>{emp.checkOut}</td>
                <td>{emp.workHours}h</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {markModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl w-[400px] max-h-[80vh] overflow-y-auto space-y-4">
            <h3 className="font-semibold text-lg">Mark Attendance</h3>
            
            <input
              type="text"
              placeholder="Search employee..."
              value={employeeSearch}
              onChange={(e) => setEmployeeSearch(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
            />

            <div className="max-h-60 overflow-y-auto border rounded-lg">
              {filteredEmployees.length === 0 ? (
                <p className="p-4 text-center text-gray-500">No employees found</p>
              ) : (
                filteredEmployees.map((emp) => (
                  <div
                    key={emp._id}
                    onClick={() => {
                      setSelectedEmployee(emp._id);
                      setEmployeeSearch(emp.name);
                    }}
                    className={`p-3 cursor-pointer border-b hover:bg-gray-50 ${selectedEmployee === emp._id ? "bg-green-50" : ""}`}
                  >
                    <p className="font-medium">{emp.name}</p>
                    <p className="text-sm text-gray-500">{emp.department}</p>
                  </div>
                ))
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              {["Present", "Absent", "Late", "Half Day"].map((status) => (
                <button
                  key={status}
                  onClick={() => handleMarkAttendance(status)}
                  disabled={!selectedEmployee}
                  className={`btn-secondary ${!selectedEmployee ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  {status}
                </button>
              ))}
            </div>
            <button onClick={() => { setMarkModal(false); setEmployeeSearch(""); }} className="w-full border rounded-lg py-2">Cancel</button>
          </div>
        </div>
      )}
      
    </div>
  );
};

export default Attendance;
