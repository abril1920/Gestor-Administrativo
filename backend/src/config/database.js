const mysql = require('mysql2/promise');    // para conexiones asíncronas
const dotenv = require('dotenv');
dotenv.config({path: '../../.env'});

const connection = mysql.createPool({
    host:     process.env.DB_HOST || 'localhost',
    port:     process.env.DB_PORT || 3305,
    user:     process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '1234',
    database: process.env.DB_NAME || 'crudauth', 
})

// console.log("Database connection pool created, process.env.DB_HOST:", process.env.DB_HOST);

// const testConnection = async () => {
//     try {
//         const connect = await connection.getConnection();
//         console.log("Conexión a la base de datos exitosa");
//         connect.release();
//     } catch (error) {
//         console.error("Error connecting to the database:", error);
//     }
// }

// testConnection();
module.exports = connection;