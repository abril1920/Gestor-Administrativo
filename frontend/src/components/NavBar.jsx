import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

export default function NavBar() {
    const { user, logout } = useAuth();
    return (
        <nav className="bg-white shadow-md">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    <Link to="/dashboard" className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-[#BF9169] rounded-lg flex items-center justify-center">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                            </svg>
                        </div>
                        <span className="text-xl font-bold text-[#263140]">Gestor</span>
                    </Link>

                    {user ? (
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-[#263140] rounded-full flex items-center justify-center">
                                    <span className="text-white font-semibold">
                                        {user.email?.charAt(0).toUpperCase()}
                                    </span>
                                </div>
                                <span className="text-gray-600 font-medium">{user.email}</span>
                            </div>
                            <button 
                                onClick={logout} 
                                className="btn-secondary flex items-center gap-2"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                                Cerrar Sesión
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link to="/register" className="nav-link">Registrarse</Link>
                            <Link to="/login" className="btn-primary !py-2 !px-4">
                                Iniciar Sesión
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
