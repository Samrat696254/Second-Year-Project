const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'online_food_ordering',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

console.log(`[DB] Connecting to ${process.env.DB_NAME || 'online_food_ordering'} on ${process.env.DB_HOST || 'localhost'} as ${process.env.DB_USER || 'root'}`);

module.exports = pool;
