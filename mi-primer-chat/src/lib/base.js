import mysql from 'mysql2/promise';

export async function connectDB() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // Dejar en blanco si no tienes contraseña en XAMPP
    database: 'practica_login',
  });
  return connection;
}