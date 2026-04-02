import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useProduct from "../../hooks/useProducts";
import backIcon from "../../assets/images/home.png";
import useAuth from "../../hooks/useAuth";

export default function Products() {
    const { user } = useAuth();
    const { register } = useProduct();
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [cost, setCost] = useState("");
    const [price, setPrice] = useState("");
    const [unit, setUnit] = useState("");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            if (!name || !cost || !price || !unit) {
                setError("Todos los campos son obligatorios");
                return;
            }

            const result = await register({ name, cost, price, unit });
            if (!result.success) {
                setError(result.message || "No fue posible registrar el producto");
                return;
            }
            setSuccess("Producto registrado con éxito.");
            setTimeout(() => {
                navigate("/dashboard/products");
            }, 1500);
        } catch (err) {
            setError("Ocurrió un error inesperado. Inténtalo nuevamente", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-lg mx-auto">
            <div className="flex items-center gap-4 mb-8">
                <Link className="bg-white w-12 h-12 rounded-full flex justify-center items-center shadow-md hover:shadow-lg transition-shadow" to="/dashboard/products">
                    <img src={backIcon} alt="Volver" style={{ width: "24px", height: "24px" }} />
                </Link>
                <span className="text-gray-600 font-medium">Volver a productos</span>
            </div>

            <div className="form-container">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-[#BF9169] rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                    </div>
                    <h2 className="text-3xl font-bold text-[#263140]">Crear Producto</h2>
                    <p className="text-gray-500 mt-2">Usuario: {user.name}</p>
                </div>

                {error && (
                    <div className="alert-error flex items-center gap-2">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                        {error}
                    </div>
                )}

                {success && (
                    <div className="alert-success flex items-center gap-2">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {success}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Nombre del producto</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Ej: Laptop HP"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className="input-field"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Costo</label>
                            <input
                                type="number"
                                name="cost"
                                placeholder="0.00"
                                value={cost}
                                onChange={(e) => setCost(e.target.value)}
                                required
                                min="0"
                                step="0.01"
                                className="input-field"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Precio de venta</label>
                            <input
                                type="number"
                                name="price"
                                placeholder="0.00"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                required
                                min="0"
                                step="0.01"
                                className="input-field"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Unidades en stock</label>
                        <input
                            type="number"
                            name="unit"
                            placeholder="Cantidad disponible"
                            value={unit}
                            onChange={(e) => setUnit(e.target.value)}
                            required
                            min="1"
                            className="input-field"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full flex items-center justify-center gap-2"
                    >
                        {loading ? (
                            <>
                                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Registrando...
                            </>
                        ) : (
                            <>
                                Registrar Producto
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}
