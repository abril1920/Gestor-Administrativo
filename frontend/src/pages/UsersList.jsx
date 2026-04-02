import useUsers from "../hooks/useUsers";
import useAuth from "../hooks/useAuth";
import { Link } from "react-router-dom";
import backIcon from "../assets/images/home.png";

export default function UsersList() {
    const { user } = useAuth();
    const { users, loading, error } = useUsers();

    if (loading) return (
        <div className="flex justify-center items-center min-h-[60vh]">
            <div className="card text-center py-12">
                <div className="animate-spin w-12 h-12 border-4 border-[#BF9169] border-t-transparent rounded-full mx-auto mb-4"></div>
                <p className="text-xl font-semibold text-gray-600">Cargando Usuarios...</p>
            </div>
        </div>
    );

    if (error) return (
        <div className="flex justify-center items-center min-h-[60vh]">
            <div className="card text-center py-12">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                </div>
                <p className="text-xl text-red-600">{error}</p>
            </div>
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <Link className="bg-white w-12 h-12 rounded-full flex justify-center items-center shadow-md hover:shadow-lg transition-shadow" to="/dashboard">
                        <img src={backIcon} alt="Volver" style={{ width: "24px", height: "24px" }} />
                    </Link>
                    <span className="text-gray-600 font-medium">Volver al Dashboard</span>
                </div>
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-[#263140]">Lista de Usuarios</h1>
                    <p className="text-gray-500">Usuario: {user.name}</p>
                </div>
                <div className="w-24"></div>
            </div>

            <div className="card overflow-hidden p-0">
                <div className="bg-[#263140] px-6 py-4 flex items-center justify-between">
                    <h2 className="text-white font-semibold">Usuarios ({users.length})</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-50 border-b">
                                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">ID</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Nombre</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Correo</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {users.map((user, index) => (
                                <tr key={user.id} className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-[#F5EDE4] transition-colors`}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-[#BF9169] rounded-full flex items-center justify-center">
                                                <span className="text-white font-semibold">{user.name?.charAt(0).toUpperCase()}</span>
                                            </div>
                                            <span className="font-medium text-[#263140]">{user.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.mail}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {users.length === 0 && (
                    <div className="p-12 text-center text-gray-500">
                        <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                        <p>No hay usuarios registrados</p>
                    </div>
                )}
            </div>
        </div>
    );
}
