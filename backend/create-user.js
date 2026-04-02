const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

async function createUser() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: '',
    database: 'crudauth'
  });

  const hashedPassword = await bcrypt.hash('admin123', 10);

  await connection.query(
    'INSERT INTO users (name, mail, password) VALUES (?, ?, ?)',
    ['abril', 'admin@gmail.com', hashedPassword]
  );

  console.log('Usuario creado: abril / abril0756 / admin123');

  await connection.end();
}

createUser().catch(console.error);
