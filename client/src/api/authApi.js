import { loginSeller, registerSeller } from "./sellerApi";
import { loginVendor, registerVendor } from "./vendorApi";
import { loginFarmer, registerFarmer } from "./farmerApi";

// NOTE: Employee currently has no backend login/register in this repo.
// We intentionally keep employee mapping minimal (UI-only / handled elsewhere).

export const authLogin = async ({ role, email, password }) => {
  switch (role) {
    case "seller":
      return loginSeller({ email, password });
    case "vendor":
      return loginVendor({ email, password });
    case "farmer":
      return loginFarmer({ email, password });
    // employee: return null (or throw) since not wired to backend
    case "employee":
      throw new Error("Employee login is not implemented in authApi yet.");
    default:
      throw new Error(`Unknown role: ${role}`);
  }
};

export const authRegister = async ({ role, payload }) => {
  switch (role) {
    case "seller":
      return registerSeller(payload);
    case "vendor":
      return registerVendor(payload);
    case "farmer":
      return registerFarmer(payload);
    case "employee":
      throw new Error("Employee registration is not implemented in authApi yet.");
    default:
      throw new Error(`Unknown role: ${role}`);
  }
};

