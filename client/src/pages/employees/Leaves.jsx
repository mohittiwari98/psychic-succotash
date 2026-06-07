import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  getLeaves,
  addLeave,
  updateLeaveStatus,
} from "../../services/leaveService";
import { getEmployees } from "../../services/employeeService";

const Leaves = () => {

  const [leaves, setLeaves] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showRequestModal, setShowRequestModal] = useState(false);

  const [newLeave, setNewLeave] = useState({
    employee: "",
    leaveType: "Casual Leave",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const fetchLeaves = async () => {
    try {
      const data = await getLeaves();
      setLeaves(data);
    } catch (error) {
      toast.error("Failed to load leaves");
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
    fetchLeaves();
    fetchEmployees();
  }, []);

  const stats = {
    total: leaves.length,
    pending: leaves.filter(l => l.status === "Pending").length,
    approved: leaves.filter(l => l.status === "Approved").length,
    rejected: leaves.filter(l => l.status === "Rejected").length,
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-700";
      case "Rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  const handleApprove = async (id) => {
    await updateLeaveStatus(id, "Approved");
    toast.success("Leave Approved");
    fetchLeaves();
  };

  const handleReject = async (id) => {
    await updateLeaveStatus(id, "Rejected");
    toast.success("Leave Rejected");
    fetchLeaves();
  };

  const handleSubmitRequest = async (e) => {
    e.preventDefault();

    if (!newLeave.employee || !newLeave.startDate || !newLeave.endDate) {
      return toast.error("Select employee and fill all fields");
    }

    try {
      await addLeave({
        ...newLeave,
        status: "Pending",
      });

      toast.success("Leave Requested ✅");
      setShowRequestModal(false);

      setNewLeave({
        employee: "",
        leaveType: "Casual Leave",
        startDate: "",
        endDate: "",
        reason: "",
      });

      fetchLeaves();
    } catch {
      toast.error("Failed to request leave");
    }
  };

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Leaves</h1>
          <p className="text-gray-500">Manage employee leave requests</p>
        </div>

        <button
          onClick={() => setShowRequestModal(true)}
          className="bg-[#4fbf8b] text-white px-4 py-2 rounded-lg hover:bg-[#3da371]"
        >
          + Request Leave
        </button>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <StatCard title="Total" value={stats.total}/>
        <StatCard title="Pending" value={stats.pending}/>
        <StatCard title="Approved" value={stats.approved}/>
        <StatCard title="Rejected" value={stats.rejected}/>
      </div>

      <div className="bg-white rounded-xl shadow border">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 text-left">Employee</th>
              <th className="p-4 text-left">Type</th>
              <th>Duration</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {leaves.map((leave) => (
              <tr key={leave._id} className="border-t">
                <td className="p-4">{leave.employee?.name || "Unknown"}</td>
                <td className="p-4">{leave.leaveType}</td>
                <td>{leave.startDate?.slice(0,10)} to {leave.endDate?.slice(0,10)}</td>
                <td>
                  <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(leave.status)}`}>
                    {leave.status}
                  </span>
                </td>
                <td>
                  {leave.status === "Pending" && (
                    <div className="flex gap-2">
                      <button onClick={() => handleApprove(leave._id)} className="bg-green-100 px-3 py-1 rounded">Approve</button>
                      <button onClick={() => handleReject(leave._id)} className="bg-red-100 px-3 py-1 rounded">Reject</button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {loading && <p className="p-6 text-center">Loading...</p>}
      </div>

      {showRequestModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <form onSubmit={handleSubmitRequest} className="bg-white p-6 rounded-lg w-96 space-y-4">
            <h2 className="font-semibold text-lg">Request Leave</h2>

            <select
              value={newLeave.employee}
              onChange={(e) => setNewLeave({...newLeave, employee: e.target.value})}
              className="w-full border p-2 rounded"
              required
            >
              <option value="">Select Employee</option>
              {employees.map((emp) => (
                <option key={emp._id} value={emp._id}>{emp.name}</option>
              ))}
            </select>

            <select
              value={newLeave.leaveType}
              onChange={(e) => setNewLeave({...newLeave, leaveType: e.target.value})}
              className="w-full border p-2 rounded"
            >
              <option>Casual Leave</option>
              <option>Sick Leave</option>
              <option>Annual Leave</option>
            </select>

            <input type="date" required value={newLeave.startDate} onChange={(e) => setNewLeave({...newLeave, startDate: e.target.value})} className="w-full border p-2 rounded" />
            <input type="date" required value={newLeave.endDate} onChange={(e) => setNewLeave({...newLeave, endDate: e.target.value})} className="w-full border p-2 rounded" />
            <textarea placeholder="Reason" required value={newLeave.reason} onChange={(e) => setNewLeave({...newLeave, reason: e.target.value})} className="w-full border p-2 rounded" />

            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setShowRequestModal(false)}>Cancel</button>
              <button className="bg-[#4fbf8b] text-white px-4 py-2 rounded">Submit</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

const StatCard = ({title, value}) => (
  <div className="bg-white p-5 rounded-xl shadow border">
    <p className="text-gray-500 text-sm">{title}</p>
    <p className="text-2xl font-bold">{value}</p>
  </div>
);

export default Leaves;
