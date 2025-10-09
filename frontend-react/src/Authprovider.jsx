import { useState, useContext, createContext } from 'react';

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  // Check if a token exists and set logged-in state accordingly
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem("accessToken"));

  return (
    <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
export { AuthContext };
