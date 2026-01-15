import { useState }           from "react";
import { useNavigate, Link }  from "react-router-dom";
import useProduct             from "../../hooks/useProducts";
import backIcon               from "../../assets/images/home.png";
import useAuth                from  "../../hooks/useAuth";

export default function Products() {
    const {user} = useAuth();
    const { register } = useProduct();
    const navigate = useNavigate();
    const [name,  setName]  = useState("");
    const [cost,  setCost]  = useState("");
    const [price, setPrice] = useState("");
    const [unit,  setUnit]  = useState("");

    const [error,   setError]   = useState("");
    const [success, setSuccess]  = useState("");
    const [loading, setLoading] = useState(false);

    // const formatCurrency = (value) => {
    //     if (!value) return "";
    //     console.log(value);
    //     const number = value.replace(/\D/g, "");
    //     console.log(number);
    //     return new Intl.NumberFormat("es-CO").format(number);
    // };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            if (!name || !cost || !price || !unit) {
                setError("Todos los campos son obligatorios");
                return;
            }

            // const costValid = formatCurrency(cost);
            // console.log(costValid);
            // const priceValid = formatCurrency(price);
            // console.log(priceValid);

            const result = await register({name,cost,price,unit});
            if (!result.success) {
                setError(result.message || "No fue posible registrar el producto");
                return;
            }
            setSuccess("Producto registrado con exito.");
            setTimeout(() => {
                navigate("/dashboard/products");
            }, 1500);
        } catch (err) {
            setError("Ocurrio un error inesperado. Intentalo nuevamente", err)
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="flex flex-col gap-10 mt-[5vh]">
            <div className="grid grid-cols-3 ">
                <div className=" flex justify-center items-center gap-5 w-[30vh]">
                    <Link className="bg-[#F2F2F2] w-[50px] h-[50px] rounded-full flex justify-center items-center" to="/dashboard/products">
                        <img 
                            src={backIcon} 
                            alt="Volver al dashboard"
                            style={{
                                width: "30px",
                                height: "30px",
                                cursor: "pointer",
                            }} 
                        />   
                    </Link> 
                    <p className="font-bold text-[2vh]">Volver a la lista de productos</p>
                </div>
                <div>
                    <h2 className="text-[5vh] font-bold text-center">Crear nuevo Producto</h2>
                    <p className="text-[2vh] font-bold text-center">Usuario: {user.name}</p>
                </div>
            </div>
            <div className="flex justify-center h-[60vh] w-auto">
                <form method="POST" onSubmit={handleSubmit} className="flex flex-col gap-7 items-center bg-[#F2F2F2] items-center justify-center w-[50vh] m-10  rounded-[10px]">
                    <h3 className="text-[3vh] font-bold">Crear Producto</h3>
                    {error && (
                        <div className='mb-2 rounded border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700 '>
                            {error}
                        </div>
                    )}
                    {success && (
                        <div className='mb-4 rounded border border-green-300 bg-green-50 px-3 py-2 text-sm text-green-700'>
                            {success}
                        </div>
                    )}
                    <input type="text"   name="name"  placeholder="Nombre del producto"   value={name}  onChange={(e) => setName(e.target.value)}  className="border p-2 rounded-[5px] w-[300px] border-black/5 shadow-lg"/>
                    <input type="number" name="cost"  placeholder="Costo del producto"    value={cost}  onChange={(e) => setCost(e.target.value)}  className="border p-2 rounded-[5px] w-[300px] border-black/5 shadow-lg"/>
                    <input type="number" name="price" placeholder="Precio del producto"   value={price} onChange={(e) => setPrice(e.target.value)} className="border p-2 rounded-[5px] w-[300px] border-black/5 shadow-lg"/>
                    <input type="number" name="unit"  placeholder="Unidades del producto" value={unit}  onChange={(e) => setUnit(e.target.value)}  className="border p-2 rounded-[5px] w-[300px] border-black/5 shadow-lg"/>
                    <button type="submit" disabled={loading} className="bg-[#263140] text-white w-[15vh] h-[4vh] text-[2vh] rounded-full font-bold mt-5">Registrar</button>
                </form>  
            </div>
        </div>
    );
}