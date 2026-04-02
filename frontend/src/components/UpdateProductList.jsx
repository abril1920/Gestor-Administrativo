import { useEffect, useState } from "react";

const initial = { name: "", cost: "", price: "", unit: "" };

export function UpdateProductList({ selectedProduct, onCancel, onSave }) {
    const [form, setForm] = useState(initial);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setError("");
        if (selectedProduct) {
            setForm({
                name: selectedProduct.name ?? "",
                cost: selectedProduct.cost ?? "",
                price: selectedProduct.price ?? "",
                unit: selectedProduct.unit ?? "",
            });
        } else {
            setForm(initial);
        }
    }, [selectedProduct]);

    if (!selectedProduct) {
        return (
            <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                </div>
                <p className="text-gray-500 font-medium">Selecciona un producto para editar</p>
            </div>
        );
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!form.name.trim()) return setError("El nombre es obligatorio");
        if (Number(form.cost) < 0 || Number(form.price) < 0) return setError("Costo/Precio inválidos");
        if (Number(form.unit) < 0) return setError("Unidades inválidas");

        setLoading(true);

        try {
            await onSave(selectedProduct.id, {
                name: form.name.trim(),
                cost: Number(form.cost),
                price: Number(form.price),
                unit: Number(form.unit),
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-[#F5EDE4] rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#BF9169] rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                </div>
                <div>
                    <h3 className="font-bold text-[#263140]">Editar Producto</h3>
                    <p className="text-sm text-gray-500">ID: #{selectedProduct.id}</p>
                </div>
            </div>

            {error && (
                <div className="alert-error flex items-center gap-2">
                    <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                    <input
                        type="text"
                        className="input-field"
                        value={form.name}
                        onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                        placeholder="Nombre del producto"
                    />
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Costo</label>
                        <input
                            type="number"
                            className="input-field"
                            value={form.cost}
                            onChange={(e) => setForm((p) => ({ ...p, cost: e.target.value.replace(/\D/g, "") }))}
                            placeholder="0.00"
                            min="0"
                            step="0.01"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Precio</label>
                        <input
                            type="number"
                            className="input-field"
                            value={form.price}
                            onChange={(e) => setForm((p) => ({ ...p, price: e.target.value.replace(/\D/g, "") }))}
                            placeholder="0.00"
                            min="0"
                            step="0.01"
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Unidades</label>
                    <input
                        type="number"
                        className="input-field"
                        value={form.unit}
                        onChange={(e) => setForm((p) => ({ ...p, unit: e.target.value.replace(/\D/g, "") }))}
                        placeholder="Cantidad"
                        min="1"
                    />
                </div>

                <div className="flex gap-3 pt-2">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="flex-1 py-2.5 px-4 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
                        disabled={loading}
                    >
                        Cancelar
                    </button>
                    <button
                        type="submit"
                        className="flex-1 btn-primary"
                        disabled={loading}
                    >
                        {loading ? "Actualizando..." : "Actualizar"}
                    </button>
                </div>
            </form>
        </div>
    );
}
