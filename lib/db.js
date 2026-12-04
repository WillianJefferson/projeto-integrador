import mysql from "mysql2/promise";

// Cria um pool de conexões com o MariaDB.
const db = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3309),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  // Aguarda uma conexão disponível.
  waitForConnections: true,

  // Limite de conexões simultâneas.
  connectionLimit: 10,

  // Limite da fila de espera.
  queueLimit: 0,

  // Suporte a caracteres especiais.
  charset: "utf8mb4",
});

// Exporta a conexão para utilização nas APIs.
export default db;
