import api from "../api/axios.js";

export const registerProduct = async (data) => {
    try {
        const res = await api.post("products/register", data);
        return res; 
    } catch (error) {
        throw error.response?.data?.message || "Error al registrar el Producto";
    }
};
export const updateProduct = async (id, data) => {
    // console.log("id:",id );
    // console.log("data:",data );
    try {
        const res = await api.put(`products/${id}`, data);
        return res;
    } catch (error) {
        throw error.response?.data?.message || "Error al actualizar el producto";
    }
};
export const getProducts = async () => {
    try {
        const res = await api.post("products/getall");
        return res.data;
    } catch (error) {
        throw error.response?.data?.message || "Error al leer los productos";
    }
};
export const deleteProduct = async (id) => {
    try {
        const res = await api.delete(`/products/${id}`);
        return res.data;
    } catch (error) {
        throw error.response?.data?.message || "Error al leer los productos";
    }
};
