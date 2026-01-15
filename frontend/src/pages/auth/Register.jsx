import { useState } from 'react';
import useAuth from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom'; 

export default function Register(){
    const { register } = useAuth();
    const navigate = useNavigate();

    // datos donde se guarda los datos y se envian los datos 
    const [name, setName]           = useState("");
    const [email, setEmail]         = useState("");
    const [password, setPassword]   = useState("");

    const [error, setError]         = useState(""); // para mostrar una alerta
    const [success, setSuccess]     = useState(""); // alerta exitosa
    const [loading, setLoading]     = useState(false); // no deja cargar el boton del form

    const handleSubmit = async (e) => {
        e.preventDefault(); 
        setError("");
        setLoading(true);
        try {
            // console.log({name,email,password});
            const result = await register({name,email,password});
            if (!result.success) {
                setError(result.message || "No fue posible completar el registro");
                return;
            }
            setSuccess("Te registraste correctamente. Ahora puedes iniciar sesión.");
            setTimeout(() => {
                navigate("/login");
            }, 1500);
        } catch (err) {
            console.error(err);
            setError("Ocurrió un error inesperado. Inténtalo nuevamente.");
        } finally {
            setLoading(false);
        }
    }

    return(
        <div className='bg-[#F2F2F2] max-w-md mx-auto mt-[20vh] p-6 bg-white rounded-lg shadow-lg'>
            <h2 className='text-2xl mb-4 font-bold text-center'>Register</h2>
            <br />
            {error && (
                <div className='mb-4 rounded border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700'>
                    {error}
                </div>
            )}
             {success && (
                <div className='mb-4 rounded border border-green-300 bg-red-50 px-3 py-2 text-sm text-red-700'>
                    {success}
                </div>
            )}

            <form onSubmit={handleSubmit} className='flex flex-col gap-7 items-center' method='POST'>
                <input  type="text"      name='name'     placeholder='Nombre'     value={name}     onChange={(e) => setName(e.target.value)}     className="border p-2 rounded w-[300px] shadow-lg"/>
                <input  type="email"     name='email'    placeholder='Correo'     value={email}    onChange={(e) => setEmail(e.target.value)}    className="border p-2 rounded w-[300px] shadow-lg"/>
                <input  type="password"  name='password' placeholder='Contraseña' value={password} onChange={(e) => setPassword(e.target.value)} className="border p-2 rounded w-[300px] shadow-lg"/>
                <button type='submit'    disabled={loading} className='bg-[#263140] text-white py-2 rounded-full w-[120px] font-bold'>Registrarse</button>
            </form>
        </div>
    );
};