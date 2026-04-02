const mysql = require('mysql2/promise');

async function setup() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: ''
  });

  console.log('Conectado a MySQL');

  await connection.query('CREATE DATABASE IF NOT EXISTS crudauth');
  console.log('Base de datos crudauth creada');

  await connection.query('USE crudauth');

  await connection.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      mail VARCHAR(100) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL
    )
  `);
  console.log('Tabla users creada');

  await connection.query(`
    CREATE TABLE IF NOT EXISTS products (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      cost DECIMAL(10,2) NOT NULL,
      price DECIMAL(10,2) NOT NULL,
      unit VARCHAR(50) NOT NULL
    )
  `);
  console.log('Tabla products creada');

  await connection.end();
  console.log('Base de datos lista!');
}

setup().catch(console.error);
