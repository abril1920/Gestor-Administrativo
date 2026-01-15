const db = require('../config/database'); // aquí importamos el pool
const bcrypt = require("bcryptjs");

const UserModel = {
  getAll: async () => {
    const [rows] = await db.query('SELECT * FROM users');
    return rows;
  },

  create: async ({ name, email , password}) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const [result] = await db.query(
      'INSERT INTO users (name, mail, password) VALUES (?, ?, ?)',
      [name, email, hashedPassword]
    );

    return {
      id: result.insertId,
      name,
      email,
      password,
    };
  },

  findById: async ({mail}) =>{
    const [result] = await db.query(
      'SELECT * FROM users WHERE mail = ?',[mail]
    );
    return result[0];
  },
};

module.exports = UserModel;
