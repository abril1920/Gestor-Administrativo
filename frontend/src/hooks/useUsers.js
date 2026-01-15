import { useEffect, useState } from "react";
import { getUsers } from "../services/auth.service";

export default function useUsers() {
    const [users, setUsers]     = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError]     = useState(null);

    useEffect(() => {
        getUsers()
        .then(setUsers)
        .catch((err)=> {
            console.err("Real Error ", err);
            setError("Error cargando usuarios...");
        })
        .finally(()=> setLoading(false));
    }, []);

    return { users, loading, error };
}