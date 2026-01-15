import useUsers from "../hooks/useUsers";
import useAuth  from "../hooks/useAuth";
import { Link } from "react-router-dom";
import backIcon from "../assets/images/home.png";

export default function UsersList(){
    const { user } = useAuth();
    const { users, loading, error } = useUsers();

    if (loading) return(
        <div className="flex justify-center">
            <p className="text-[50px] font-bold mt-[30vh] bg-[#F2F2F2] rounded-[30px] text-center w-[80vh]">Cargando Usuarios...</p>;
        </div>
    ); 
    if (error)  return (
        <div className="flex justify-center">
            <p className="text-[50px] font-bold mt-[30vh] bg-[#F2F2F2] rounded-[30px] text-center w-[80vh]">{ error }</p>
        </div>);
    return (
        <div className="mt-[5vh] flex flex-col gap-10">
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
            </div>
            
            <div className="flex flex-col bg-[#D9D8D7] gap-4 justify-center items-center rounded-[10px] w-full h-[40vh] overflow-hidden">
                <table className="w-[150vh] text-center text-[20px]">
                    <thead className="bg-[#263140] text-white">
                        <tr>
                            <th>id</th>
                            <th>Nombre</th>
                            <th>Email</th>
                        </tr>
                    </thead>
                    <tbody className="bg-[#F2F2F2]">
                        {users.map(user => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.mail}</td>
                            </tr>
                        ))}   
                    </tbody>
                </table>
            </div>  
        </div>
        
    );
};
