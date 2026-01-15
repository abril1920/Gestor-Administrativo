import useAuth from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export default function Dashboard(){
    const { user } = useAuth();
    const navigate = useNavigate();
    return(
        <div className='flex justify-center'>
        <div className='bg-[#D9D8D7] h-[50vh] w-[150vh] mt-[15vh] p-6 rounded-lg border-1 shadow-lg overflow-hidden'>
            <h1 className='text-[5vh] mb-4 text-center font-bold mt-5'>Bienvenido al Dashboard</h1>
            <p className='text-[2vh] font-bold text-center'>Usuario: {user.name} </p>
            <div className='flex flex-row h-[20vh] gap-[5vh] justify-around mt-10 '>
                <div className='bg-[#F2F2F2] w-[60vh] flex flex-col items-center justify-center gap-[3vh] rounded-lg shadow-lg overflow-hidden'>
                    <h2 className='text-[3vh] font-bold'>Productos</h2>
                    <button type='button' onClick={()=>{ navigate("/dashboard/products");}} className='text-[2vh] text-white bg-[#263140] p-3 m-1 w-1/3 font-bold rounded-full'>Ver Productos</button>
                </div>
                <div className='bg-[#F2F2F2] w-[60vh] flex flex-col items-center justify-center gap-[3vh] rounded-lg shadow-lg overflow-hidden'>
                    <h2 className='text-[3vh] font-bold'>usuarios</h2>
                    <button type='button' onClick={()=>{ navigate("/dashboard/users");}} className='text-[2vh] text-white bg-[#263140] p-3 m-1 w-1/3 font-bold rounded-[100vh]'>Ver Usuarios</button>
                </div>
            </div>
        </div>
        </div>
    );
};