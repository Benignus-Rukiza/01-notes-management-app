// import mysql2 promise module
const mysql = require("mysql2/promise");

// impoert dotenv
require("dotenv").config();

// create the mysql connection pool
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT),

  waitForConnection: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Export datbase pool  
module.exports = db;     