const mysql = require('mysql2/promise');
require('dotenv').config();
const fs = require('fs');

async function inspectData() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'online_food_ordering',
  });

  try {
    let output = '--- ALL USERS ---\n';
    const [users] = await connection.query('SELECT id, name, email, role FROM users');
    users.forEach(u => output += `${u.id}: ${u.name} (${u.email}) - ${u.role}\n`);

    output += '\n--- ALL ORDERS ---\n';
    const [orders] = await connection.query('SELECT * FROM orders');
    if (orders.length === 0) {
        output += 'No orders found.\n';
    } else {
        orders.forEach(o => output += `ID: ${o.id}, Customer: ${o.customer_id}, Restaurant: ${o.restaurant_id}, Total: ${o.total_amount}, Status: ${o.status}\n`);
    }

    fs.writeFileSync('inspect_results.txt', output);
    console.log('Results written to inspect_results.txt');

  } catch (error) {
    console.error('Error during inspection:', error);
  } finally {
    await connection.end();
  }
}

inspectData();
