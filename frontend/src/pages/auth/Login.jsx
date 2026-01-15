import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth  from '../../hooks/useAuth';

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail]       = useState("");
    const [password, setPassword] = useState("");
    const [error, setError]       = useState("");
    const [success, setSuccess]   = useState("");
    const [loading, setLoading]   = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const result = await login(email, password);
            if (!result.success) {
                setError(result.message || "Credenciales inválidas");
                return;
            }
            setSuccess("Iniciando...");
            setTimeout(() => {
                navigate('/dashboard');
            }, 1500);
            
        } catch (err) {
            setError("Ocurrió un error inesperado. Intenta de nuevo");
            console.error(err);
        } finally{
            setLoading(false);
        }
    }

    return (
        <div className='bg-[#F2F2F2] max-w-md mx-auto mt-[20vh] p-6 rounded-lg shadow-lg'>
            <h2 className='text-2xl mb-4 font-bold text-center'>Login</h2>
            <br />
            {error && (
                <div className="mb-4 rounded border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
                </div>
            )}
            {success && (
                <div className="mb-4 rounded border border-green-300 bg-green-50 px-2 py-2 text-sm text-green-700">
                {success}
                </div>
            )}
            <form onSubmit={handleSubmit} className='flex flex-col gap-7  items-center' method='POST'>
                <input type="email"     name='email'    placeholder='Email'      value={email}    onChange={(e) => setEmail(e.target.value)}    required className='border p-2 rounded w-[300px] shadow-lg '/>
                <input type="password"  name='password' placeholder='Contraseña' value={password} onChange={(e) => setPassword(e.target.value)} required className='border p-2 rounded w-[300px] shadow-lg'/>
                <button type='submit' disabled={loading} className='bg-[#263140] text-white py-2 rounded-full w-[120px] font-bold'>Ingresar</button>
            </form>
        </div>
    );
}
