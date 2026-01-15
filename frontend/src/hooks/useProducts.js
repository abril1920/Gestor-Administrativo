import { useEffect, useState } from "react";
import { getProducts, registerProduct, updateProduct, deleteProduct } from "../services/product.service";

export default function useProducts() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading]   = useState(true);
    const [error, setError]       = useState(null);

    useEffect(() => {
        getProducts()
        .then(setProducts)
        .catch((err) => {
            console.err(err);
            setError("Error en cargar los productos..");
        })
        .finally(()=>setLoading(false));
    }, []);

    const register = async (productData) => {
        try {
            const res = await registerProduct(productData);
            return { success : true, message: "Producto registrado con exito."};
        } catch (error) {
            const message =
            typeof error === "string" ? error : error.response?.data?.message || "Error al registrar productos";
            return { success: false, message}
        }
    };

    const updateProducts = async (id, productData) => {
        try {
            const res = await updateProduct(id ,productData);
            const updated = {id,...productData};
            setProducts(prev =>
                prev.map(p => (p.id === id ? updated : p))
            );
            return { success : true, message : "Producto actua  lizado con exito."};
        } catch (error) {
            const message = 
            typeof error === "string" ? error : error.response?.data?.message || "Error al actualizar productos";
            return { success: false, message}
            
        }
    };

    const deleteProducts = async (id) => {
        try {
            const res = await deleteProduct(id);
            setProducts(prev => prev.filter(p => p.id !== id));
            return { success : true, message : "Producto Eliminado con exito."};
        } catch (error) {
            const message = 
            typeof error === "string" ? error : error.response?.data?.message || "Error al eliminar el producto";
            return { success: false, message}
        }
    };

    return { products, loading, error, register, updateProducts, deleteProducts };
}