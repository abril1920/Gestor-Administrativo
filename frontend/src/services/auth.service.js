import api from "../api/axios.js";

export const registerUser = async (data) =>{
    try {
        // console.log("Auth.service",data);
        const res = await api.post("auth/register", data);
        return res;
    } catch (error) {
        throw error.response?.data?.message || "Error al registrar usuario";
    }
    
};
export const loginUser = async (data) =>{
    try {
        console.log(data);
        const res = await api.post("auth/login", data);
        return res;
    } catch (error) {
        throw error.response?.data?.message || "Error al iniciar sesión";
    }
};

export const getUsers = async () =>{
    try {
        const res = await api.post("auth/allusers");
        return res.data;
    } catch (error) {
        throw error.response?.data?.message || "Error al obtener los usuarios", error;
    }
};