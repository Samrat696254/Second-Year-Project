const mysql = require('mysql2/promise');
require('dotenv').config();

async function listDBs() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
  });

  try {
    const [dbs] = await connection.query('SHOW DATABASES');
    console.log('Databases:', dbs.map(d => d.Database).join(', '));
    
    await connection.query('USE online_food_ordering');
    const [tables] = await connection.query('SHOW TABLES');
    console.log('Tables in online_food_ordering:', tables.map(t => Object.values(t)[0]).join(', '));

    const [orderCount] = await connection.query('SELECT COUNT(*) as count FROM orders');
    console.log('Order count:', orderCount[0].count);

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await connection.end();
  }
}

listDBs();
