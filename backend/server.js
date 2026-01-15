const app       = require('./src/app');
const dotenv    = require('dotenv');
dotenv.config({path: './.env'});

const connectDB = require("./src/config/database");
const testConnection = async () => {
    try {
        const connect = await connectDB.getConnection();
        console.log("Conexión a la base de datos exitosa");
        connect.release();
    } catch (error) {
        console.error("Error connecting to the database:", error);
    }
}
testConnection();

PORT = 4000;
app.listen(PORT, () =>{
    console.log(`servidor corriendo en el puerto http://localhost:${PORT}`);
}); 


