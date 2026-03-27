const mysql = require('mysql2/promise');
require('dotenv').config();

const fs = require('fs');

async function checkOrdersTable() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'online_food_ordering',
  });

  let results = '';

  try {
    const [rows] = await connection.query('DESCRIBE `orders`');
    results += '--- ORDERS TABLE COLUMNS ---\n';
    rows.forEach(row => results += row.Field + '\n');

    const [rows2] = await connection.query('SELECT COUNT(*) as count FROM `orders`');
    results += `Total orders: ${rows2[0].count}\n`;

  } catch (error) {
    results += `Error: ${error.message}\n`;
  } finally {
    await connection.end();
    fs.writeFileSync('diag_results.txt', results);
  }
}

checkOrdersTable();
