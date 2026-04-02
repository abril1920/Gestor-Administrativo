const UserModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt    = require("bcryptjs");

const AuthController = {
    async getAllUsers(req,res){
        const users = await UserModel.getAll();
        res.json(users);
    },

    async login(req,res){
        try {
            const {mail, password} = req.body;
            console.log("BODY:", req.body);

            if (!mail || !password) {
                return res.status(400).json({ error: "Campos requeridos" });
            }

            const user = await UserModel.findById({mail});
            
            if (!user) {
                console.log("Usuario no encontrado para:", mail);
                return res.status(400).json({error: "Usuario no encontrado"});
            }
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(400).json({ error: "Contraseña incorrecta" });
            }
            const token = jwt.sign(
                { sub: user.id, mail: user.mail, name: user.name },
                process.env.JWT_SECRET,
                { expiresIn: "1h" }
            );

            res.json({ token });
        } catch (error) {
            console.error(error);
            res.status(500).json({error: "Error en el servidor"});
        }
    },

    async register (req,res){
        try {
            const {name , email, password } = req.body;

            if (!name || !email || !password) {
                return res.status(400).json({ error: "Todos los campos son obligatorios" });
            }
            const newUser = await UserModel.create({name,email,password});
            res.json(newUser);
        } catch (error) {
            console.error(error);
            res.status(500).json({error: "Error en el servidor"});
        }
    }
}

module.exports = AuthController;