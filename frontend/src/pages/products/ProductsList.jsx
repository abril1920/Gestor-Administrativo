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

export default function ProductList(){
    const { user } = useAuth();
    const { products, loading , error, updateProducts, deleteProducts} = useProducts();
    const [selectedProduct, setSelectedProduct] = useState(null);  
    const [uiError, setUiError] = useState("");

    const handleEdit = (product) => {
        setUiError(uiError);
        setSelectedProduct(product);
    };

    const handleDelete = async (id) => {
        setUiError("");
        const ok = window.confirm("¿Seguro que quiere eliminar el producto");
        if (!ok) return;

        const result = await deleteProducts(id);
        if (!result.success) setUiError(result.message) || "No fue posible eliminar el producto";

        // si estabas editando el mismo producto, limpia el form
        if (selectedProduct?.id === id) setSelectedProduct(null);
    }

    if (loading) return(
        <div className="flex justify-center">
            <p className="text-[50px] font-bold mt-[30vh] bg-[#F2F2F2] rounded-[30px] text-center w-[80vh]">Cargando Productos...</p>;
        </div>
    ); 
    if (error)  return (
        <div className="flex justify-center">
            <p className="text-[50px] font-bold mt-[30vh] bg-[#F2F2F2] rounded-[30px] text-center w-[80vh]">{ error }</p>
        </div>);
    return(
        <div className="flex flex-col mt-[20px] gap-4">
            <div className="flex items-center">
                <div className=" flex items-center gap-5 w-[30vh]">
                    <Link className="bg-[#F2F2F2] w-[50px] h-[50px] rounded-full flex justify-center items-center" to="/dashboard">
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
                    <p className="font-bold text-[2vh]">Volver al Dashboard</p>
                </div>
                <div className="w-[100vh] flex flex-col items-center justify-center">
                    <h1 className="text-[5vh] font-bold text-center" >Lista de productos</h1>
                    <p className="text-[2vh] font-bold text-center">Usuario: {user.name} </p>
                </div>
                <div className=" flex items-center gap-5 w-[30vh]">
                    <p className="font-bold text-[2vh]">Agregar Producto</p>
                    <Link className="bg-[#F2F2F2] w-[50px] h-[50px] rounded-full flex justify-center items-center" to="/dashboard/products/productForm">
                        <img 
                            src={plusIcon} 
                            alt="Agregar Producto"
                            style={{
                                width: "30px",
                                height: "30px",
                                cursor: "pointer",
                            }} 
                        />
                    </Link>  
                </div>
            </div>
            <div className="rounded-[10px] p-0 m-0 flex flex-row gap-10 justify-center items-center bg-[#D9D8D7] w-full h-[70vh]">   
                <div className="rounded-[20px] bg-[#263140] w-full max-w-[100vh] h-[60vh] flex flex-col overflow-y-auto overflow-x-hidden">
                    {products.map((product) =>(
                        <div key={product.id} className="m-2 bg-[#F2F2F2] w-[auto] h-[14vh] p-2 grid grid-cols-8 gap-5 font-bold shadow-lg rounded-[10px]">
                            <div className="col-span-1 flex justify-center items-center">
                                <img src={shoppingCart} 
                                    alt="Agregar Producto"
                                    style={{
                                        width: "30px",
                                        height: "30px",
                                    }} 
                                />
                            </div>
                            <div className="col-span-6 flex flex-col gap-2 text-[2vh] p-2 shadow-xl shadow-gray-500/40 ">
                                <p>{product.name}</p>
                                <div className="flex flex-row gap-10">
                                    <p>costo: {formatNumber(product.cost)}</p>
                                    <p>precio de venta: {formatNumber(product.price)}</p>
                                    <p>unidades: {formatNumber(product.unit)}</p>
                                </div>
                                <div className="flex flex-row gap-10">
                                   <p>total costos: {formatNumber(getTotalCost(product.cost, product.unit))} </p>  
                                   <p>total precio de venta: {formatNumber(getTotalPrice(product.price, product.unit))} </p>  
                                </div>
                            </div>
                            <div className="col-span-1 w-[10vh]  flex flex-col gap-5 items-center justify-center">
                                <button onClick={() => handleEdit(product)} className="bg-[#263140] text-white w-full h-10 rounded-lg">Editar</button>
                                <button onClick={() => handleDelete(product.id)} className="bg-[#263140] text-white w-full h-10 rounded-lg">Eliminar</button>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="rounded-[20px] bg-[#F2F2F2] w-[50vh] h-[60vh] p-10 text-center">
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
    )
};