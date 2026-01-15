import axios from 'axios'; // Libreria para hace solicitudes HTTP desde el navegad o un servidor Nodejs
// import.meta.env.VITE_API_URL_AUTH

const api = axios.create({
    baseURL: "http://localhost:4000/",
    headers: {"Content-Type": "application/json"}
});

api.interceptors.request.use(
    (config) =>{
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        // console.log("➡️ REQUEST:", config.method?.toUpperCase(), config.url);
        // console.log("BODY:", config.data);

        return config;
    },
    (error) => Promise.reject(error)
);

export default api;

// Interceptor - Funcion que permite interceptar y modificar peticiones HTTP o respuestas antes de que seanm envi adas o manejadas por tu aplicacion
// Intercepetor.reques.use Registra una funcion que se ejecuta antes de enviar cada peticion HTTP hehca con api
// Config - Objeto de confgiguracion de la peticion que acios va a enviar. Contiene url, method, headers, data, params,etc
//localstorage.getItem("token") Lee del localstorage el valor almacenado bajo la clave token donde normalmente se guarda el JWT o token de acceso 
// si existe el token, se sobre escirbe la cabecera Authorization con el formato standar Bearer ${token}



