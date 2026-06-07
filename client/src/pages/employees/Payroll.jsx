import { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { getPayrolls, createPayroll, paySalary } from "../../services/payrollService";
import { getEmployees } from "../../services/employeeService";

const Payroll = () => {
  const { currency } = useAppContext();
  const [payroll, setPayroll] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [payslipModal, setPayslipModal] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newPayroll, setNewPayroll] = useState({
    employee: "",
    name: "",
    department: "IT",
    baseSalary: 0,
    bonus: 0,
    deductions: 0,
    latePenalties: 0,
    leaveDeductions: 0,
    status: "Pending",
  });

  const fetchPayroll = async () => {
    try {
      setLoading(true);
      const data = await getPayrolls();
      setPayroll(Array.isArray(data) ? data : []);
    } catch (error) {
      toast.error("Failed to load payroll");
      setPayroll([]);
    } finally {
      setLoading(false);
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
    fetchPayroll();
    fetchEmployees();
  }, []);

  const finalSalary = (newPayroll.baseSalary || 0) + (newPayroll.bonus || 0) - (newPayroll.deductions || 0) - (newPayroll.latePenalties || 0) - (newPayroll.leaveDeductions || 0);

  const handleAddPayroll = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...newPayroll, finalSalary };
      await createPayroll(payload);
      toast.success("Payroll record created ✅");
      setShowAddModal(false);
      setNewPayroll({ employee: "", name: "", department: "IT", baseSalary: 0, bonus: 0, deductions: 0, latePenalties: 0, leaveDeductions: 0, status: "Pending" });
      fetchPayroll();
    } catch (error) {
      toast.error("Failed to create payroll");
    }
  };

  const handleEmployeeSelect = (employeeId) => {
    const emp = employees.find(e => e._id === employeeId);
    if (emp) {
      setNewPayroll({ ...newPayroll, employee: employeeId, name: emp.name, department: emp.department || "IT", baseSalary: emp.salary || 0 });
    }
  };

  const totalSalary = payroll.reduce((sum, emp) => sum + (emp.baseSalary || 0), 0);
  const totalBonus = payroll.reduce((sum, emp) => sum + (emp.bonus || 0), 0);
  const totalDeductions = payroll.reduce((sum, emp) => sum + ((emp.deductions || 0) + (emp.latePenalties || 0) + (emp.leaveDeductions || 0)), 0);
  const totalNetSalary = payroll.reduce((sum, emp) => sum + (emp.finalSalary || 0), 0);

  const departments = ["All", "HR", "Sales", "Marketing", "Finance", "Operations", "IT"];
  const filteredPayroll = payroll.filter(emp => {
    const deptMatch = selectedDepartment === "All" || emp.department === selectedDepartment;
    const searchMatch = emp.name?.toLowerCase().includes(searchTerm.toLowerCase());
    return deptMatch && searchMatch;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Payroll</h1>
          <p className="text-gray-500">Manage employee salaries</p>
        </div>
        <button onClick={() => setShowAddModal(true)} className="bg-[#4fbf8b] text-white px-4 py-2 rounded-lg hover:bg-[#3da371]">+ Create Payroll</button>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Card title="Total Salary" value={`${currency}${totalSalary.toLocaleString()}`} />
        <Card title="Total Bonus" value={`${currency}${totalBonus.toLocaleString()}`} />
        <Card title="Total Deductions" value={`${currency}${totalDeductions.toLocaleString()}`} />
        <Card title="Net Salary" value={`${currency}${totalNetSalary.toLocaleString()}`} />
      </div>

      <div className="flex gap-4">
        <input type="text" placeholder="Search employee..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="input px-4 py-2 border rounded-xl" />
        <select value={selectedDepartment} onChange={(e) => setSelectedDepartment(e.target.value)} className="input px-4 py-2 border rounded-xl">
          {departments.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      <div className="bg-white rounded-xl shadow border overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 text-left">Employee</th>
              <th>Department</th>
              <th>Base Salary</th>
              <th>Bonus</th>
              <th>Deductions</th>
              <th>Net Salary</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredPayroll.map((emp) => (
              <tr key={emp._id} className="border-t">
                <td className="p-4">{emp.name}</td>
                <td>{emp.department}</td>
                <td>{currency}{emp.baseSalary?.toLocaleString()}</td>
                <td>{currency}{emp.bonus?.toLocaleString()}</td>
                <td>{currency}{((emp.deductions || 0) + (emp.latePenalties || 0) + (emp.leaveDeductions || 0)).toLocaleString()}</td>
                <td className="font-bold">{currency}{emp.finalSalary?.toLocaleString()}</td>
                <td>
                  <span className={`px-3 py-1 rounded-full text-xs ${emp.status === "Paid" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>{emp.status}</span>
                </td>
                <td>
                  <div className="flex gap-2">
                    <button onClick={() => setPayslipModal(emp)} className="text-blue-600 hover:underline">View</button>
                    {emp.status === "Pending" && <button onClick={() => { paySalary(emp._id); fetchPayroll(); }} className="text-green-600 hover:underline">Pay</button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {loading && <p className="p-6 text-center">Loading...</p>}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <form onSubmit={handleAddPayroll} className="bg-white p-6 rounded-xl w-[500px] space-y-4">
            <h2 className="text-xl font-bold">Create Payroll</h2>
            <select value={newPayroll.employee} onChange={(e) => handleEmployeeSelect(e.target.value)} className="w-full px-4 py-3 border rounded-xl" required>
              <option value="">Select Employee</option>
              {employees.map((emp) => (<option key={emp._id} value={emp._id}>{emp.name}</option>))}
            </select>
            <div className="grid grid-cols-2 gap-4">
              <input type="number" value={newPayroll.baseSalary} onChange={(e) => setNewPayroll({...newPayroll, baseSalary: Number(e.target.value)})} className="input px-4 py-3 border rounded-xl" placeholder="Base Salary" />
              <input type="number" value={newPayroll.bonus} onChange={(e) => setNewPayroll({...newPayroll, bonus: Number(e.target.value)})} className="input px-4 py-3 border rounded-xl" placeholder="Bonus" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <input type="number" value={newPayroll.deductions} onChange={(e) => setNewPayroll({...newPayroll, deductions: Number(e.target.value)})} className="input px-4 py-3 border rounded-xl" placeholder="Deductions" />
              <input type="number" value={newPayroll.latePenalties} onChange={(e) => setNewPayroll({...newPayroll, latePenalties: Number(e.target.value)})} className="input px-4 py-3 border rounded-xl" placeholder="Late Penalties" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <input type="number" value={newPayroll.leaveDeductions} onChange={(e) => setNewPayroll({...newPayroll, leaveDeductions: Number(e.target.value)})} className="input px-4 py-3 border rounded-xl" placeholder="Leave Deductions" />
              <select value={newPayroll.department} onChange={(e) => setNewPayroll({...newPayroll, department: e.target.value})} className="input px-4 py-3 border rounded-xl">
                {departments.slice(1).map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-sm text-gray-500">Final Salary (Auto calculated)</p>
              <p className="text-3xl font-bold text-[#4fbf8b]">{currency}{finalSalary.toLocaleString()}</p>
            </div>
            <div className="flex gap-4 pt-4">
              <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 py-3 border rounded-xl font-medium">Cancel</button>
              <button type="submit" className="flex-1 bg-[#4fbf8b] text-white py-3 rounded-xl font-medium hover:bg-[#3ba66f]">Create Payroll</button>
            </div>
          </form>
        </div>
      )}

      {payslipModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg w-[420px]">
            <h2 className="text-lg font-semibold mb-4">Payslip - {payslipModal.name}</h2>
            <div className="space-y-2">
              <Row label="Base Salary" value={payslipModal.baseSalary} currency={currency} />
              <Row label="Bonus" value={payslipModal.bonus} currency={currency} />
              <Row label="Deductions" value={(payslipModal.deductions||0)+(payslipModal.latePenalties||0)+(payslipModal.leaveDeductions||0)} currency={currency} />
              <hr />
              <Row label="Net Salary" value={payslipModal.finalSalary} currency={currency} bold />
            </div>
            <button onClick={() => setPayslipModal(null)} className="mt-5 w-full bg-[#4fbf8b] text-white py-2 rounded">Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

const Card = ({ title, value }) => (
  <div className="bg-white p-5 rounded-xl shadow border">
    <p className="text-sm text-gray-500">{title}</p>
    <p className="text-xl font-bold">{value}</p>
  </div>
);

const Row = ({ label, value, currency, bold }) => (
  <div className="flex justify-between">
    <span>{label}</span>
    <span className={bold ? "font-bold" : ""}>{currency}{Number(value || 0).toLocaleString()}</span>
  </div>
);

export default Payroll;
