// // este arc es para que valide si el usuario esta autenticado antes de permitirle acceder a ciertas rutas
// const JWT = require("jsonwebtoken");

// const authMiddleware =  (req,res,next) => {
//     const authHeader = req.headers.authorization; // obtiene el token del header que es enviado por el cliente

//     if (!authHeader) {
//         return res.status(401).json({ message: 'No autorizado, falta token' });
//     }

//     const token = authHeader.split(' ')[1]; // sirve para separar el "Bearer" del token con el fin de obtener solo el token

//     try {
//         const decoded = JWT.verify(token, proccess.env.JWT_SECRET); // verifica que el token sea valido
//         req.user = decoded; // agrega la información del usuario decodificada al objeto de la solicitud
//         next(); // llama al siguiente middleware o ruta
//     } catch (err) {
//         return res.status(401).json({ message: 'Token inválido' });
//     }
// };

// module.exports = authMiddleware;