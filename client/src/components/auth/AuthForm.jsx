import { useMemo, useState } from "react";
import { toast } from "react-hot-toast";
import { authLogin, authRegister } from "../../api/authApi";

const ROLE_OPTIONS = [
  { value: "farmer", label: "Farmer" },
  { value: "seller", label: "Seller" },
  { value: "vendor", label: "Vendor" },
  { value: "employee", label: "Employee" },
];

const roleFieldTemplates = {
  farmer: {
    register: [
      { name: "name", type: "text", label: "Full Name", required: true },
      { name: "village", type: "text", label: "Village", required: true },
      { name: "landSize", type: "text", label: "Land Size", required: true },
      { name: "cropType", type: "text", label: "Crop Type", required: true },
      { name: "phone", type: "tel", label: "Phone Number", required: true },
      { name: "aadhaar", type: "text", label: "Aadhaar Number", required: true },
      { name: "bankAccount", type: "text", label: "Bank Account", required: true },
      { name: "ifsc", type: "text", label: "IFSC Code", required: true },
    ],
  },
  seller: {
    register: [
      { name: "name", type: "text", label: "Full Name", required: true },
      { name: "phone", type: "tel", label: "Phone Number", required: false },
      { name: "address", type: "textarea", label: "Address", required: false },
    ],
  },
  vendor: {
    register: [
      { name: "name", type: "text", label: "Full Name", required: true },
      { name: "phone", type: "tel", label: "Phone Number", required: false },
      { name: "address", type: "textarea", label: "Address", required: false },
    ],
  },
  employee: {
    register: [
      // Backend not implemented in this repo; keep minimal UI fields for now.
      { name: "name", type: "text", label: "Full Name", required: false },
    ],
  },
};

const Input = ({ type, label, value, onChange, placeholder, required }) => {
  return (
    <div className="w-full">
      <label className="block text-sm text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#4fbf8b]"
      />
    </div>
  );
};

const Textarea = ({ label, value, onChange, placeholder, required }) => {
  return (
    <div className="w-full">
      <label className="block text-sm text-gray-700 mb-1">{label}</label>
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        rows={2}
        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#4fbf8b]"
      />
    </div>
  );
};

export default function AuthForm({ initialRole = "seller", initialMode = "login", onAuthed }) {
  const [mode, setMode] = useState(initialMode); // login | register
  const [role, setRole] = useState(initialRole);
  const [loading, setLoading] = useState(false);

  const [payload, setPayload] = useState({
    name: "",
    village: "",
    landSize: "",
    cropType: "",
    phone: "",
    aadhaar: "",
    bankAccount: "",
    ifsc: "",
    email: "",
    password: "",
    confirmPassword: "",
    address: "",
  });

  const registerFields = useMemo(() => {
    return roleFieldTemplates?.[role]?.register || [];
  }, [role]);

  const handleChange = (e) => {
    setPayload((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const canSubmit = useMemo(() => {
    if (loading) return false;
    if (!payload.email || !payload.password) return false;
    if (mode === "register" && payload.password !== payload.confirmPassword) return false;
    return true;
  }, [loading, payload, mode]);

  const submit = async (e) => {
    e.preventDefault();

    if (mode === "register" && payload.password !== payload.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      if (mode === "login") {
        const res = await authLogin({ role, email: payload.email, password: payload.password });

        // Login response shapes differ by role, so we normalize a bit:
        if (res?.data?.success) {
          onAuthed?.({ role, data: res.data });
        }

        toast.success(res?.data?.message || "Login successful");
      } else {
        const registerPayload = {
          ...payload,
          // Common API expectations
          email: payload.email,
          password: payload.password,
        };

        // Drop confirmPassword before sending
        delete registerPayload.confirmPassword;

        const res = await authRegister({ role, payload: registerPayload });
        toast.success(res?.data?.message || "Registration successful");
        onAuthed?.({ role, data: res.data, mode: "register" });
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.message || "Auth failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-white to-green-200 px-4">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-md shadow-2xl rounded-3xl p-8 border border-green-100">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-green-700">
            {roleFieldTemplates?.[role] ? "🌐" : ""} {mode === "login" ? "Login" : "Register"}
          </h2>
          <p className="text-gray-500 mt-2 text-sm">Choose role and continue</p>
        </div>

        <div className="flex gap-3 justify-center mb-6">
          <button
            type="button"
            onClick={() => setMode("login")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold ${
              mode === "login" ? "bg-green-600 text-white" : "bg-white text-green-700 border border-green-100"
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setMode("register")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold ${
              mode === "register" ? "bg-green-600 text-white" : "bg-white text-green-700 border border-green-100"
            }`}
          >
            Register
          </button>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div className="w-full">
            <label className="block text-sm text-gray-700 mb-1">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#4fbf8b]"
            >
              {ROLE_OPTIONS.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>

          {mode === "register" && role === "employee" && (
            <div className="text-xs text-gray-500 bg-gray-50 border border-gray-100 rounded-lg p-3">
              Employee register/login endpoints are not implemented on backend in this repo yet.
            </div>
          )}

          {/* Extra role fields (register only) */}
          {mode === "register" &&
            registerFields.map((f) =>
              f.type === "textarea" ? (
                <Textarea
                  key={f.name}
                  label={f.label}
                  value={payload[f.name] || ""}
                  onChange={handleChange}
                  placeholder={f.label}
                  required={f.required}
                  name={f.name}
                />
              ) : (
                <Input
                  key={f.name}
                  type={f.type}
                  label={f.label}
                  value={payload[f.name] || ""}
                  onChange={handleChange}
                  placeholder={f.label}
                  required={f.required}
                  name={f.name}
                />
              )
            )}

          <Input
            type="email"
            label="Email"
            value={payload.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <Input
            type="password"
            label="Password"
            value={payload.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />

          {mode === "register" && (
            <Input
              type="password"
              label="Confirm Password"
              value={payload.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              required
            />
          )}

          <button
            type="submit"
            disabled={!canSubmit}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition duration-300 shadow-md disabled:opacity-50"
          >
            {loading ? "Please wait..." : mode === "login" ? "Login" : "Create account"}
          </button>
        </form>
      </div>
    </div>
  );
}

