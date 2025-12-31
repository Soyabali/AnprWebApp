// utils/logoutHandler.ts
import { NavigateFunction } from "react-router-dom";

export const handleLogout = (navigate: NavigateFunction) => {
  // Clear all storage
  localStorage.clear();
  sessionStorage.clear();
  
  // Optional: Show logout toast
  // toast.success("Logged out successfully!");
  
  // Navigate to login
  navigate("/");
};