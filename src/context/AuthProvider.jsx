import React, { createContext, useEffect, useState } from "react";
import { getLocalStorage, setLocalStorage } from "../utils/localStorage";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    setLocalStorage();
    const data = getLocalStorage();
    setUserData(data);
    console.log("Auth Data Loaded:", data);
  }, []);

  // Function to manually refresh data
  const refreshData = () => {
    const data = getLocalStorage();
    setUserData(data);
    console.log("Data Refreshed:", data);
  };

  return (
    <AuthContext.Provider value={{ ...userData, refreshData }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
