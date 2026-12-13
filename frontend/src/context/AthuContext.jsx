import { createContext, useContext, useState } from "react";
import api from "../services/api.js";
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("civictrack-user")); } catch { return null; }
  });
  async function authenticate(endpoint, values) {
    const { data } = await api.post(`/auth/${endpoint}`, values);
    localStorage.setItem("civictrack-token", data.token);
    localStorage.setItem("civictrack-user", JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  }
  function logout() {
    localStorage.removeItem("civictrack-token");
    localStorage.removeItem("civictrack-user");
    setUser(null);
  }
  return <AuthContext.Provider value={{ user, setUser, authenticate, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
