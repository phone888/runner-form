// useAuth.ts
import { useContext } from "react";
import { AuthContext } from "./AuthProvider";

export const useAuth = () => {
  const { user, login, logout } = useContext(AuthContext);

  // เพิ่ม isAuthenticated ตรงนี้
  const isAuthenticated = !!user;

  return { user, login, logout, isAuthenticated };
};
