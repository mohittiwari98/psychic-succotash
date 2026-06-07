import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { useFarmerContext } from "../context/FarmerContext";
import AuthForm from "../components/auth/AuthForm";
import { useEffect, useState } from "react";

export default function AuthPage({ initialRole = "seller", initialMode = "login" }) {
  const navigate = useNavigate();
  const { setIsSeller, setIsVendor, setIsEmployee } = useAppContext();
  const { setIsFarmer } = useFarmerContext();
  const [key, setKey] = useState(0);

  // Normalize onAuthed callback handling
  const onAuthed = ({ role, data, mode }) => {
    // data shape varies; we only care about id for session/localStorage + UI flags.
    if (role === "seller") {
      localStorage.setItem("sellerId", data?.seller?._id || data?.seller?._id || data?.seller?._id || data?.seller?._id || data?.seller?._id || data?._id);
      setIsSeller(true);
      navigate("/seller");
      return;
    }

    if (role === "vendor") {
      localStorage.setItem("vendorId", data?.vendor?._id || data?.vendor?._id || data?._id || data?.vendor?._id);
      setIsVendor(true);
      navigate("/vendor");
      return;
    }

    if (role === "farmer") {
      // FarmerContext already sets farmer session + navigates. But since we call farmer endpoints
      // from AuthForm directly, we still set flag here.
      setIsFarmer(true);
      localStorage.setItem("farmerId", data?.farmer?._id || data?._id);
      navigate("/farmer");
      return;
    }

    if (role === "employee") {
      setIsEmployee(true);
      navigate("/employee");
      return;
    }
  };

  // Re-render form when route params change
  useEffect(() => {
    setKey((k) => k + 1);
  }, [initialRole, initialMode]);

  return (
    <AuthForm
      key={key}
      initialRole={initialRole}
      initialMode={initialMode}
      onAuthed={onAuthed}
    />
  );
}

