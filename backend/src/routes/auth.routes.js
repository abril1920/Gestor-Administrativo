const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/auth.controller');

// router.get('/login', (req, res) => {
//     res.send("Mostrar formulario de login");
// });
// router.get('/register', (req, res) => {
//     res.send("Mostrar formulario de registro");
// });
// router.get('/allusers',   AuthController.getAllUsers);
router.post('/allusers',   AuthController.getAllUsers);
router.post('/login',     AuthController.login);
router.post('/register',  AuthController.register);

module.exports = router;