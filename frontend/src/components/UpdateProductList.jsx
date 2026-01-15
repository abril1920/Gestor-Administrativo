import { useEffect, useState } from "react";

const initial = { name: "", cost:"", price:"", unit:""};

export function UpdateProductList({ selectedProduct, onCancel, onSave}) {
    const [form, setForm]       = useState(initial);
    const [error, setError]     = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() =>{
        setError("");
        if (selectedProduct) {
            setForm({
                name:  selectedProduct.name  ?? "",
                cost:  selectedProduct.cost  ?? "",
                price: selectedProduct.price ?? "",
                unit:  selectedProduct.unit  ?? "",
            });
        } else {
            setForm(initial);
        }
    }, [selectedProduct]);

    if (!selectedProduct) {
        return (
            <div className="h-full flex items-center justify-center text-gray-600 font-semibold">
                Selecciona un producto para editar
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
                name:   form.name.trim(),
                cost:   Number(form.cost),
                price:  Number(form.price),
                unit:   Number(form.unit),
            }); 
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="h-full flex flex-col">
            <h3 className="text-xl font-bold mb-3">Editar producto</h3>
            <p>{selectedProduct.id}</p>
            {error && (
                <div className="mb-3 rounded border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
                </div>
            )}
            <form onSubmit={handleSubmit} className="flex flex-col gap-3 flex-1">
                <input className="border p-2 rounded" value={form.name}  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} placeholder="Nombre"/>
                <input className="border p-2 rounded" value={form.cost}  onChange={(e) => setForm((p) => ({ ...p, cost: e.target.value.replace(/\D/g, "") }))} placeholder="Costo" />
                <input className="border p-2 rounded" value={form.price} onChange={(e) => setForm((p) => ({ ...p, price: e.target.value.replace(/\D/g, "") }))} placeholder="Precio" />
                <input className="border p-2 rounded" value={form.unit}  onChange={(e) => setForm((p) => ({ ...p, unit: e.target.value.replace(/\D/g, "") }))} placeholder="Unidades" />
                <div className="mt-auto flex gap-2">
                    <button type="button" onClick={onCancel} className="w-1/2 border border-gray-300 rounded py-2" disabled={loading}> Cancelar</button>
                    <button type="submit" className="w-1/2 bg-[#263140] text-white rounded py-2 disabled:opacity-60" disabled={loading}> {loading ? "Actualizando..." : "Actualizar"}</button>
                </div>
            </form>
        </div>
    );
};
