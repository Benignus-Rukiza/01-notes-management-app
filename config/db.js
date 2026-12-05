
require("dotenv").config();

const mysql = require("mysql2/promise");

const isProduction = process.env.NODE_ENV === "production";

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT || 3306),

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,

  // Secure connection for TiDB Cloud
  ssl: isProduction
    ? { minVersion: "TLSv1.2" }
    : undefined,
});

module.exports = db;
