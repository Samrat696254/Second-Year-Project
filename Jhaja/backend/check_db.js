const mysql = require('mysql2/promise');
require('dotenv').config({ path: 'c:/Users/sande/OneDrive/Videos/OneDrive - London Metropolitan University/Pictures/Jhaja/backend/.env' });

async function checkSchema() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'online_food_ordering',
  });

  try {
    const [rows] = await connection.query('DESCRIBE users');
    console.log('--- USERS TABLE SCHEMA ---');
    console.table(rows);
    
    const [tables] = await connection.query('SHOW TABLES');
    console.log('--- ALL TABLES ---');
    console.table(tables);

  } catch (error) {
    console.error('Error checking schema:', error);
  } finally {
    await connection.end();
  }
}

checkSchema();
