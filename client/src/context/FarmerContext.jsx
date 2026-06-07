import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { loginFarmer, registerFarmer, getFarmerProfile, updateFarmerProfile } from "../api/farmerApi";
import { getFarmerRentals, createRental } from "../api/rentalApi";
import { getFarmerSupplies, createSupply } from "../api/supplyApi";
import { getFarmerAgreements, createAgreement, requestSettlement } from "../api/agreementApi";

export const FarmerContext = createContext();

export const FarmerProvider = ({ children }) => {
  const navigate = useNavigate();
  const [isFarmer, setIsFarmer] = useState(false);
  const [farmerData, setFarmerData] = useState(null);
  const [rentals, setRentals] = useState([]);
  const [agreements, setAgreements] = useState([]);
  const [supplies, setSupplies] = useState([]);
  const [earnings, setEarnings] = useState({ total: 0, pending: 0 });
  const [loading, setLoading] = useState(false);

  // Fetch Farmer Data
  const fetchFarmerData = async (farmerId) => {
    try {
      setLoading(true);
      // Fetch profile
      const profileRes = await getFarmerProfile(farmerId);
      setFarmerData(profileRes.data.farmer);

      // Fetch rentals
      const rentalsRes = await getFarmerRentals(farmerId);
      setRentals(rentalsRes.data.rentals || []);

      // Fetch supplies
      const suppliesRes = await getFarmerSupplies(farmerId);
      setSupplies(suppliesRes.data.supplies || []);

      // Fetch agreements
      const agreementsRes = await getFarmerAgreements(farmerId);
      setAgreements(agreementsRes.data.agreements || []);

      // Calculate earnings from agreements
      let total = 0;
      let pending = 0;
      agreementsRes.data.agreements?.forEach(agg => {
        total += agg.totalEarnings || 0;
        pending += agg.pendingPayment || 0;
      });
      
      // Also calculate earnings from supplies not linked to agreements
      suppliesRes.data.supplies?.forEach(supply => {
        if (!supply.agreement) {
          total += supply.totalAmount || 0;
          pending += supply.farmerShare || 0;
        }
      });
      
      setEarnings({ total, pending });
    } catch (error) {
      console.error("Error fetching farmer data:", error);
      toast.error("Failed to load farmer data");
    } finally {
      setLoading(false);
    }
  };

  // Farmer Login
  const farmerLogin = async (email, password) => {
    try {
      setLoading(true);
      const res = await loginFarmer({ email, password });
      
      if (res.data.success) {
        setIsFarmer(true);
        setFarmerData(res.data.farmer);
        
        // Fetch all related data
        await fetchFarmerData(res.data.farmer._id);
        
        // Store farmer ID in localStorage for persistence
        localStorage.setItem("farmerId", res.data.farmer._id);
        
        toast.success("Login successful!");
        navigate("/farmer");
        return true;
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
    return false;
  };

  // Farmer Register
  const farmerRegister = async (data) => {
    try {
      setLoading(true);
      const res = await registerFarmer(data);
      
      if (res.data.success) {
        setIsFarmer(true);
        setFarmerData(res.data.farmer);
        
        // Store farmer ID
        localStorage.setItem("farmerId", res.data.farmer._id);
        
        toast.success("Registration successful!");
        navigate("/farmer");
        return true;
      }
    } catch (error) {
      console.error("Registration error:", error);
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
    return false;
  };

  // Update Farmer Profile
  const updateFarmer = async (data) => {
    try {
      const farmerId = localStorage.getItem("farmerId");
      if (!farmerId) {
        toast.error("Please login first");
        return false;
      }

      const res = await updateFarmerProfile(farmerId, data);
      
      if (res.data.success) {
        setFarmerData(res.data.farmer);
        toast.success("Profile updated successfully!");
        return true;
      }
    } catch (error) {
      console.error("Update profile error:", error);
      toast.error(error.response?.data?.message || "Failed to update profile");
    }
    return false;
  };

  // Farmer Logout
  const farmerLogout = () => {
    setIsFarmer(false);
    setFarmerData(null);
    setRentals([]);
    setAgreements([]);
    setSupplies([]);
    setEarnings({ total: 0, pending: 0 });
    localStorage.removeItem("farmerId");
    navigate("/");
    toast.success("Logged out successfully!");
  };

  // Rent Equipment
  const rentEquipment = async (equipment) => {
    try {
      const farmerId = localStorage.getItem("farmerId");
      if (!farmerId) {
        toast.error("Please login first");
        return false;
      }

      const res = await createRental({
        farmer: farmerId,
        item: equipment.item,
        duration: equipment.duration,
        condition: equipment.condition,
        dueDate: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000),
        status: "Active"
      });

      if (res.data.success) {
        setRentals([...rentals, res.data.rental]);
        toast.success(`${equipment.item} rented successfully!`);
        return true;
      }
    } catch (error) {
      console.error("Rent equipment error:", error);
      toast.error("Failed to rent equipment");
    }
    return false;
  };

  // Supply Products
  const supplyProduct = async (product) => {
    try {
      const farmerId = localStorage.getItem("farmerId");
      if (!farmerId) {
        toast.error("Please login first");
        return false;
      }

      const res = await createSupply({
        farmer: farmerId,
        type: product.type,
        quantity: product.quantity,
        quantityKg: product.quantityKg,
        unit: product.unit,
        pricePerKg: product.pricePerKg,
        totalAmount: product.totalAmount,
        companyShare: product.companyShare,
        farmerShare: product.farmerShare,
        agreement: product.agreement,
        image: product.image,
        deliveryStatus: product.deliveryStatus || "Pending",
        status: "Pending"
      });

      if (res.data.success) {
        setSupplies([...supplies, res.data.supply]);
        
        // Refresh agreements and recalculate earnings
        const agreementsRes = await getFarmerAgreements(farmerId);
        const suppliesRes = await getFarmerSupplies(farmerId);
        setAgreements(agreementsRes.data.agreements || []);
        setSupplies(suppliesRes.data.supplies || []);
        
        // Recalculate earnings from all sources
        let total = 0;
        let pending = 0;
        
        // From agreements
        agreementsRes.data.agreements?.forEach(agg => {
          total += agg.totalEarnings || 0;
          pending += agg.pendingPayment || 0;
        });
        
        // From supplies not linked to agreements
        suppliesRes.data.supplies?.forEach(supply => {
          if (!supply.agreement) {
            total += supply.totalAmount || 0;
            pending += supply.farmerShare || 0;
          }
        });
        
        setEarnings({ total, pending });
        
        toast.success("Product submitted for supply!");
        return true;
      }
    } catch (error) {
      console.error("Supply product error:", error);
      toast.error("Failed to submit supply");
    }
    return false;
  };

  // Create Agreement
  const addAgreement = async (agreementData) => {
    try {
      const farmerId = localStorage.getItem("farmerId");
      if (!farmerId) {
        toast.error("Please login first");
        return false;
      }

      const res = await createAgreement({
        farmer: farmerId,
        ...agreementData,
        status: "Active"
      });

      if (res.data.success) {
        setAgreements([...agreements, res.data.agreement]);
        toast.success("Agreement created successfully!");
        return true;
      }
    } catch (error) {
      console.error("Create agreement error:", error);
      toast.error("Failed to create agreement");
    }
    return false;
  };

  // Request Settlement
  const settleAgreement = async (agreementId) => {
    try {
      const res = await requestSettlement(agreementId);
      
      if (res.data.success) {
        toast.success("Settlement request submitted!");
        // Refresh agreements
        const farmerId = localStorage.getItem("farmerId");
        if (farmerId) {
          const agreementsRes = await getFarmerAgreements(farmerId);
          setAgreements(agreementsRes.data.agreements || []);
        }
        return true;
      }
    } catch (error) {
      console.error("Settlement error:", error);
      toast.error("Failed to request settlement");
    }
    return false;
  };

  // Check for existing session
  const checkFarmerSession = async () => {
    const farmerId = localStorage.getItem("farmerId");
    if (farmerId) {
      try {
        await fetchFarmerData(farmerId);
        setIsFarmer(true);
      } catch (error) {
        localStorage.removeItem("farmerId");
      }
    }
  };

  const value = {
    isFarmer,
    setIsFarmer,
    farmerData,
    setFarmerData,
    rentals,
    setRentals,
    agreements,
    setAgreements,
    supplies,
    setSupplies,
    earnings,
    setEarnings,
    loading,
    farmerLogin,
    farmerRegister,
    farmerLogout,
    updateFarmer,
    rentEquipment,
    supplyProduct,
    addAgreement,
    settleAgreement,
    checkFarmerSession
  };

  return (
    <FarmerContext.Provider value={value}>
      {children}
    </FarmerContext.Provider>
  );
};

export const useFarmerContext = () => {
  return useContext(FarmerContext);
};
