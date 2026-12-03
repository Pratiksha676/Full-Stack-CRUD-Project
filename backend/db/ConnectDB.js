const mysql = require("mysql2/promise");

const ConnectDB = async () => {
  const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    allowPublicKeyRetrieval: true
  });

  await pool.query("SELECT 1");

  console.log("MySQL Database Connected Successfully!");

  await pool.query(
    `CREATE TABLE IF NOT EXISTS \`${process.env.DB_TABLENAME}\` (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(50) NOT NULL,
      email VARCHAR(100) NOT NULL UNIQUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`
  );

  console.log("User table created or already exists.");

  return pool;
};

module.exports = ConnectDB;