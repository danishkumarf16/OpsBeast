import { useEffect, useState } from "react";

export const useAuth = () => {
  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");
  }, [token]);

  const login = (t) => setToken(t);
  const logout = () => setToken(null);

  return { token, login, logout, isAuthenticated: !!token };
};
