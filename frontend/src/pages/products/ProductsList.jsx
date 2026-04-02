import { Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import backIcon from "../../assets/images/home.png";
import plusIcon from "../../assets/images/plus.png";
import shoppingCart from "../../assets/images/shoppingCart.png";
import useProducts from "../../hooks/useProducts";
import { useState } from "react";
import { UpdateProductList } from "../../components/UpdateProductList";
import { getTotalCost, getTotalPrice } from "../../utils/calculoProdcuts";
import { formatNumber } from "../../utils/formatCurrencyProducts";

export default function ProductList() {
    const { user } = useAuth();
    const { products, loading, error, updateProducts, deleteProducts } = useProducts();
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [uiError, setUiError] = useState("");

    const handleEdit = (product) => {
        setUiError(uiError);
        setSelectedProduct(product);
    };

    const handleDelete = async (id) => {
        setUiError("");
        const ok = window.confirm("¿Seguro que quieres eliminar el producto?");
        if (!ok) return;

        const result = await deleteProducts(id);
        if (!result.success) setUiError(result.message) || "No fue posible eliminar el producto";
        if (selectedProduct?.id === id) setSelectedProduct(null);
    }

    if (loading) return (
        <div className="flex justify-center items-center min-h-[60vh]">
            <div className="card text-center py-12">
                <div className="animate-spin w-12 h-12 border-4 border-[#BF9169] border-t-transparent rounded-full mx-auto mb-4"></div>
                <p className="text-xl font-semibold text-gray-600">Cargando Productos...</p>
            </div>
        </div>
    );

    if (error) return (
        <div className="flex justify-center items-center min-h-[60vh]">
            <div className="card text-center py-12">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                </div>
                <p className="text-xl text-red-600">{error}</p>
            </div>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <Link className="bg-white w-12 h-12 rounded-full flex justify-center items-center shadow-md hover:shadow-lg transition-shadow" to="/dashboard">
                        <img src={backIcon} alt="Volver" style={{ width: "24px", height: "24px" }} />
                    </Link>
                    <span className="text-gray-600 font-medium">Volver al Dashboard</span>
                </div>
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-[#263140]">Lista de Productos</h1>
                    <p className="text-gray-500">Usuario: {user.name}</p>
                </div>
                <div className="flex items-center gap-4">
                    <span className="text-gray-600 font-medium">Agregar Producto</span>
                    <Link className="bg-white w-12 h-12 rounded-full flex justify-center items-center shadow-md hover:shadow-lg transition-shadow" to="/dashboard/products/productForm">
                        <img src={plusIcon} alt="Agregar" style={{ width: "24px", height: "24px" }} />
                    </Link>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <div className="card overflow-hidden p-0">
                        <div className="bg-[#263140] px-6 py-4">
                            <h2 className="text-white font-semibold">Productos ({products.length})</h2>
                        </div>
                        <div className="divide-y divide-gray-100 max-h-[500px] overflow-y-auto">
                            {products.map((product) => (
                                <div key={product.id} className="p-4 hover:bg-gray-50 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-[#BF9169]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                            <img src={shoppingCart} alt="" style={{ width: "24px", height: "24px" }} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-semibold text-[#263140] truncate">{product.name}</h3>
                                            <div className="flex flex-wrap gap-4 mt-1 text-sm text-gray-500">
                                                <span>Costo: <strong className="text-[#263140]">{formatNumber(product.cost)}</strong></span>
                                                <span>Venta: <strong className="text-[#263140]">{formatNumber(product.price)}</strong></span>
                                                <span>Stock: <strong className="text-[#263140]">{formatNumber(product.unit)}</strong></span>
                                            </div>
                                            <div className="flex gap-4 mt-1 text-sm text-gray-400">
                                                <span>Total costo: {formatNumber(getTotalCost(product.cost, product.unit))}</span>
                                                <span>Total venta: {formatNumber(getTotalPrice(product.price, product.unit))}</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-2 flex-shrink-0">
                                            <button onClick={() => handleEdit(product)} className="btn-primary !py-2 !px-4 !text-sm">Editar</button>
                                            <button onClick={() => handleDelete(product.id)} className="btn-secondary !bg-red-500 !hover:bg-red-600 !py-2 !px-4 !text-sm">Eliminar</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {products.length === 0 && (
                                <div className="p-12 text-center text-gray-500">
                                    <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                    </svg>
                                    <p>No hay productos registrados</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                <div className="card h-fit">
                    <h2 className="text-lg font-semibold text-[#263140] mb-4">
                        {selectedProduct ? "Editar Producto" : "Selecciona un producto"}
                    </h2>
                    <UpdateProductList
                        selectedProduct={selectedProduct}
                        onCancel={() => setSelectedProduct(null)}
                        onSave={async (id, data) => {
                            const result = await updateProducts(id, data);
                            if (!result.success) {
                                setUiError(result.message);
                                return;
                            }
                            setSelectedProduct(null);
                        }}
                    />
                </div>
            </div>
        </div>
    );
}
