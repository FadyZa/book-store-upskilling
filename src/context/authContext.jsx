import { jwtDecode } from "jwt-decode";
import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    function initUser() {
      const storedToken = localStorage.getItem("accessToken");

      if (storedToken) {
        const decodedUser = jwtDecode(storedToken);
        console.log(decodedUser);
        setToken(storedToken);
        setUser(decodedUser);
      }
      setIsLoading(false);
    }

    initUser();
  }, []);

  function login(tokenFromServer, userData) {
    localStorage.setItem("accessToken", tokenFromServer);
    setToken(tokenFromServer);
    setUser(userData);
  }

  function logout() {
    localStorage.removeItem("accessToken");
    setToken(null);
    setUser(null);
  }

  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider
      value={{ user, token, isLoading, login, logout, isAuthenticated }}
    >
      {!isLoading && children}
    </AuthContext.Provider>
  );
}
