import useAuth from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();

    return (
        <div className="py-8">
            <div className="max-w-6xl mx-auto">
                <div className="bg-gradient-to-br from-[#BF9169] to-[#A67B5B] rounded-3xl p-8 mb-8 shadow-xl">
                    <h1 className="text-4xl font-bold text-white mb-2">
                        ¡Bienvenido, {user.name}!
                    </h1>
                    <p className="text-white/80">Gestiona tus productos y usuarios de forma eficiente</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="card group cursor-pointer" onClick={() => navigate("/dashboard/products")}>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-14 h-14 bg-[#BF9169]/10 rounded-xl flex items-center justify-center group-hover:bg-[#BF9169]/20 transition-colors">
                                <svg className="w-8 h-8 text-[#BF9169]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                </svg>
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-[#263140]">Productos</h2>
                                <p className="text-gray-500 text-sm">Administra tu inventario</p>
                            </div>
                        </div>
                        <button className="btn-primary w-full">
                            Ver Productos
                            <svg className="w-5 h-5 ml-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>

                    <div className="card group cursor-pointer" onClick={() => navigate("/dashboard/users")}>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-14 h-14 bg-[#8C6249]/10 rounded-xl flex items-center justify-center group-hover:bg-[#8C6249]/20 transition-colors">
                                <svg className="w-8 h-8 text-[#8C6249]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-[#263140]">Usuarios</h2>
                                <p className="text-gray-500 text-sm">Gestiona los usuarios del sistema</p>
                            </div>
                        </div>
                        <button className="btn-primary w-full bg-[#8C6249] hover:bg-[#A67B5B]">
                            Ver Usuarios
                            <svg className="w-5 h-5 ml-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
