const express   = require("express");       // sirve para crear el servidor que nos permite manejar las rutas
const cors      = require("cors");          // sirve para permitir el acceso desde el frontend
const app       = express();                // inicializa express

// Middleware sirve para permitir el acceso desde el frontend
app.use(cors());                            // CORS = Cross-Origin Resource Sharing
app.use(express.json());                    // para que el servidor entienda JSON

const authRoutes = require("./routes/auth.routes");
app.use("/auth", authRoutes);

const productRoutes = require("./routes/product.routes");
app.use("/products", productRoutes);    

// app.get("/",(req, res) =>{
//     res.send("Esta Muestra el dashboard de la API, si no esta autenticado, redirige a /login");
// });

module.exports = app;