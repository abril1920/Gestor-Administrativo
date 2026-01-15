import { createContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import { loginUser, registerUser } from "../services/auth.service";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) =>{
  const [user, setUser]         = useState(null);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const payload = jwtDecode(token);
        setUser({
          name: payload.name ,
          mail: payload.mail , 
          id: payload.sub
        });
      } catch(err) {
        console.error("Error decodificando Token: ", err);
        localStorage.removeItem("token");
      }
    }
    setLoading(false);
  }, []);

  const login = async (mail, password) => {
    try {
      const res = await loginUser({mail,password});
      localStorage.setItem("token", res.data.token);

      const payload = jwtDecode(res.data.token);
      setUser({
        name: payload.name ,
        mail: payload.mail,
        id:   payload.sub , 
      });
      return { success : true};
    } catch(error) {
      return { success: false, message: error}
    };
  };

  const register = async (userData) => {
    try {
      // console.log(userData);
      const res = await registerUser(userData);
      return { success : true, message: "Registro Exitoso"};
    } catch (error) {
      const message =
      typeof error === "string" ? error : error.response?.data?.message || "Error al registrarse";
      return { success: false, message}
    } 
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading , 
      login , 
      register , 
      logout 
    }}>
    {children}
    </AuthContext.Provider>
  );
};