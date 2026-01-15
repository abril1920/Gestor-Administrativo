import { Link } from 'react-router-dom';
import useAuth  from '../hooks/useAuth';

export default function NavBar() {
    const {user, logout} = useAuth();
    return (
        <nav className='bg-white shadow p-4 flex justify-between font-bold'>
            <Link to="/dashboard" className='text-[#263140]'>Dashboard</Link>
            {user ? 
                (
                <div className="flex items-center gap-4">
                    <span>{user.email}</span>
                    <button onClick={logout} className="bg-[#8C6249] text-white px-3 py-1 rounded">Logout</button>
                </div>
                ) 
            : 
                (
                <div className='flex gap-2'>
                    <Link to="/register" className='text-[#263140]' >Register</Link>
                    <br />
                    <Link to="/login" className='text-[#263140]'>Login</Link>
                </div>
                )}
        </nav>
    );
}