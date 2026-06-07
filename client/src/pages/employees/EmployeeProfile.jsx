import { useState } from "react";
import { useAppContext } from "../../context/AppContext";
import assets from "../../assets/assets";
import toast from "react-hot-toast";

const EmployeeProfile = () => {
  const { currency } = useAppContext();
  
  // Dummy employee data
  const employee = {
    id: 'EMP001',
    name: 'John Doe',
    email: 'john.doe@company.com',
    phone: '9876543210',
    role: 'HR Manager',
    department: 'HR',
    salary: 45000,
    status: 'Active',
    joinDate: '2023-01-15',
    gender: 'Male',
    dob: '1990-05-15',
    address: '123 Main Street, City, State - 123456',
    emergencyContact: '9876543211',
    emergencyRelation: 'Spouse',
  };

  // Dummy attendance history
  const attendanceHistory = [
    { month: 'January 2025', present: 22, absent: 2, late: 1, leave: 0, percentage: 92 },
    { month: 'February 2025', present: 20, absent: 1, late: 2, leave: 1, percentage: 95 },
    { month: 'March 2025', present: 18, absent: 1, late: 0, leave: 2, percentage: 90 },
  ];

  // Dummy leave history
  const leaveHistory = [
    { id: 1, type: 'Sick Leave', startDate: '2025-03-10', endDate: '2025-03-12', days: 3, status: 'Approved' },
    { id: 2, type: 'Casual Leave', startDate: '2025-02-15', endDate: '2025-02-16', days: 2, status: 'Approved' },
    { id: 3, type: 'Annual Leave', startDate: '2025-01-01', endDate: '2025-01-05', days: 5, status: 'Approved' },
  ];

  // Dummy salary history
  const salaryHistory = [
    { month: 'March 2025', baseSalary: 45000, bonus: 5000, deductions: 2000, finalSalary: 48000, status: 'Paid' },
    { month: 'February 2025', baseSalary: 45000, bonus: 3000, deductions: 2000, finalSalary: 46000, status: 'Paid' },
    { month: 'January 2025', baseSalary: 45000, bonus: 5000, deductions: 2000, finalSalary: 48000, status: 'Paid' },
  ];

  const [activeTab, setActiveTab] = useState('personal');

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved':
      case 'Paid':
        return 'bg-green-100 text-green-800';
      case 'Rejected':
        return 'bg-red-100 text-red-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>
          <p className="text-gray-500">View and manage your profile information</p>
        </div>
        <button className="px-4 py-2 bg-[#4fbf8b] text-white rounded-lg hover:bg-[#3da371] transition flex items-center gap-2">
          <img src={assets.refresh_icon} alt="" className="w-4 h-4" />
          Edit Profile
        </button>
      </div>

      {/* Profile Header Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="w-24 h-24 bg-[#4fbf8b]/10 rounded-full flex items-center justify-center">
            <span className="text-3xl font-bold text-[#4fbf8b]">
              {employee.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-bold text-gray-800">{employee.name}</h2>
            <p className="text-gray-500">{employee.role} - {employee.department}</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-2">
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                {employee.status}
              </span>
              <span className="text-sm text-gray-500">ID: {employee.id}</span>
              <span className="text-sm text-gray-500">Joined: {employee.joinDate}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="flex border-b">
          <button
            onClick={() => setActiveTab('personal')}
            className={`px-6 py-4 text-sm font-medium transition ${
              activeTab === 'personal'
                ? 'text-[#4fbf8b] border-b-2 border-[#4fbf8b]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Personal Info
          </button>
          <button
            onClick={() => setActiveTab('attendance')}
            className={`px-6 py-4 text-sm font-medium transition ${
              activeTab === 'attendance'
                ? 'text-[#4fbf8b] border-b-2 border-[#4fbf8b]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Attendance
          </button>
          <button
            onClick={() => setActiveTab('leaves')}
            className={`px-6 py-4 text-sm font-medium transition ${
              activeTab === 'leaves'
                ? 'text-[#4fbf8b] border-b-2 border-[#4fbf8b]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Leave History
          </button>
          <button
            onClick={() => setActiveTab('salary')}
            className={`px-6 py-4 text-sm font-medium transition ${
              activeTab === 'salary'
                ? 'text-[#4fbf8b] border-b-2 border-[#4fbf8b]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Salary
          </button>
        </div>

        <div className="p-6">
          {/* Personal Info Tab */}
          {activeTab === 'personal' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800">Contact Information</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-medium text-gray-800">{employee.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <p className="font-medium text-gray-800">{employee.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Address</p>
                    <p className="font-medium text-gray-800">{employee.address}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800">Emergency Contact</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-500">Contact Number</p>
                    <p className="font-medium text-gray-800">{employee.emergencyContact}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Relation</p>
                    <p className="font-medium text-gray-800">{employee.emergencyRelation}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800">Personal Details</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-500">Date of Birth</p>
                    <p className="font-medium text-gray-800">{employee.dob}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Gender</p>
                    <p className="font-medium text-gray-800">{employee.gender}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800">Company Information</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-500">Department</p>
                    <p className="font-medium text-gray-800">{employee.department}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Role</p>
                    <p className="font-medium text-gray-800">{employee.role}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Monthly Salary</p>
                    <p className="font-medium text-gray-800">{currency}{employee.salary.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Attendance Tab */}
          {activeTab === 'attendance' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Total Present</p>
                  <p className="text-2xl font-bold text-green-600">60</p>
                </div>
                <div className="bg-red-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Total Absent</p>
                  <p className="text-2xl font-bold text-red-600">4</p>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Attendance %</p>
                  <p className="text-2xl font-bold text-yellow-600">92%</p>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">Month</th>
                      <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">Present</th>
                      <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">Absent</th>
                      <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">Late</th>
                      <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">Leave</th>
                      <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">Percentage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendanceHistory.map((record, index) => (
                      <tr key={index} className="border-t border-gray-100">
                        <td className="px-4 py-3 text-sm font-medium text-gray-800">{record.month}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{record.present}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{record.absent}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{record.late}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{record.leave}</td>
                        <td className="px-4 py-3 text-sm font-medium text-gray-800">{record.percentage}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Leaves Tab */}
          {activeTab === 'leaves' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Total Leaves Taken</p>
                  <p className="text-2xl font-bold text-gray-800">10</p>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Pending Requests</p>
                  <p className="text-2xl font-bold text-yellow-600">0</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Approved Leaves</p>
                  <p className="text-2xl font-bold text-green-600">10</p>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">Leave Type</th>
                      <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">Duration</th>
                      <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">Days</th>
                      <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaveHistory.map((leave) => (
                      <tr key={leave.id} className="border-t border-gray-100">
                        <td className="px-4 py-3 text-sm font-medium text-gray-800">{leave.type}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{leave.startDate} to {leave.endDate}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{leave.days}</td>
                        <td className="px-4 py-3">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(leave.status)}`}>
                            {leave.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Salary Tab */}
          {activeTab === 'salary' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Base Salary</p>
                  <p className="text-2xl font-bold text-gray-800">{currency}{employee.salary.toLocaleString()}</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Total Earned (This Year)</p>
                  <p className="text-2xl font-bold text-green-600">{currency}570,000</p>
                </div>
                <div className="bg-[#4fbf8b]/10 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Latest Payment</p>
                  <p className="text-2xl font-bold text-[#4fbf8b]">{currency}48,000</p>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">Month</th>
                      <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">Base Salary</th>
                      <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">Bonus</th>
                      <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">Deductions</th>
                      <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">Net Salary</th>
                      <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {salaryHistory.map((salary, index) => (
                      <tr key={index} className="border-t border-gray-100">
                        <td className="px-4 py-3 text-sm font-medium text-gray-800">{salary.month}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{currency}{salary.baseSalary.toLocaleString()}</td>
                        <td className="px-4 py-3 text-sm text-green-600">+{currency}{salary.bonus.toLocaleString()}</td>
                        <td className="px-4 py-3 text-sm text-red-600">-{currency}{salary.deductions.toLocaleString()}</td>
                        <td className="px-4 py-3 text-sm font-bold text-gray-800">{currency}{salary.finalSalary.toLocaleString()}</td>
                        <td className="px-4 py-3">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(salary.status)}`}>
                            {salary.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;
