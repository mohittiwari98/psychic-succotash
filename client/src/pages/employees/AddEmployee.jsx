import { addEmployee } from "../../api/employeeApi";
import { useState } from "react";
import { useAppContext } from "../../context/AppContext";
import assets from "../../assets/assets";
import toast from "react-hot-toast";

const AddEmployee = () => {
  const { currency } = useAppContext();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Worker",
    department: "Operations",
    salary: "",
    joiningDate: "",
    address: "",
    gender: "Male",
    dob: "",
    emergencyContact: "",
  });

  const roles = [
    "HR",
    "Manager",
    "Sales Executive",
    "Marketing Manager",
    "Accountant",
    "IT Specialist",
    "Operations Manager",
    "Worker",
    "Cashier",
  ];

  const departments = [
    "HR",
    "Sales",
    "Marketing",
    "Finance",
    "Operations",
    "IT",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  /* ===========================
        ✅ UPDATED HANDLE SUBMIT
     =========================== */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone || !formData.salary) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);

      const employeeData = {
        ...formData,
        salary: Number(formData.salary),
        status: "Active",
      };

      await addEmployee(employeeData);

      toast.success("✅ Employee Added Successfully");

      // RESET FORM
      setFormData({
        name: "",
        email: "",
        phone: "",
        role: "Worker",
        department: "Operations",
        salary: "",
        joiningDate: "",
        address: "",
        gender: "Male",
        dob: "",
        emergencyContact: "",
      });

    } catch (error) {
      console.error(error);
      toast.error("❌ Failed to add employee");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Add Employee
        </h1>
        <p className="text-gray-500">
          Register a new employee to the company
        </p>
      </div>

      {/* FORM */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* PERSONAL INFO */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Personal Information
            </h3>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">

              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="input"
                required
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="input"
                required
              />

              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone"
                className="input"
                required
              />

              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="input"
              >
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>

              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                className="input"
              />

              <input
                name="emergencyContact"
                value={formData.emergencyContact}
                onChange={handleChange}
                placeholder="Emergency Contact"
                className="input"
              />
            </div>
          </div>

          {/* COMPANY INFO */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Company Information
            </h3>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">

              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="input"
              >
                {roles.map((role) => (
                  <option key={role}>{role}</option>
                ))}
              </select>

              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                className="input"
              >
                {departments.map((dept) => (
                  <option key={dept}>{dept}</option>
                ))}
              </select>

              <input
                type="number"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                placeholder={`Salary (${currency})`}
                className="input"
                required
              />

              <input
                type="date"
                name="joiningDate"
                value={formData.joiningDate}
                onChange={handleChange}
                className="input"
                required
              />
            </div>
          </div>

          {/* ADDRESS */}
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Full Address"
            rows={3}
            className="input"
          />

          {/* BUTTONS */}
          <div className="flex justify-end gap-4 border-t pt-4">

            <button
              type="button"
              onClick={() =>
                setFormData({
                  name: "",
                  email: "",
                  phone: "",
                  role: "Worker",
                  department: "Operations",
                  salary: "",
                  joiningDate: "",
                  address: "",
                  gender: "Male",
                  dob: "",
                  emergencyContact: "",
                })
              }
              className="px-6 py-2 border rounded-lg"
            >
              Reset
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-[#4fbf8b] text-white rounded-lg hover:bg-[#3da371] flex items-center gap-2"
            >
              <img src={assets.add_icon} className="w-4" />
              {loading ? "Adding..." : "Add Employee"}
            </button>

          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEmployee;