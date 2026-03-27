const mysql = require('mysql2/promise');
require('dotenv').config({ path: 'c:/Users/sande/OneDrive/Videos/OneDrive - London Metropolitan University/Pictures/Jhaja/backend/.env' });

const commonPasswords = ['', 'root', 'admin', 'password', '1234', '12345678', 'online_food'];

async function testPasswords() {
  console.log('--- TESTING DATABASE CONNECTIVITY ---');
  for (const pwd of commonPasswords) {
    try {
      console.log(`Testing password: "${pwd}"...`);
      const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: 'root',
        password: pwd,
        database: process.env.DB_NAME || 'online_food_ordering',
      });
      console.log(`✅ SUCCESS WITH PASSWORD: "${pwd}"`);
      await connection.end();
      process.exit(0);
    } catch (error) {
      console.log(`❌ Failed: ${error.message}`);
    }
  }
  console.log('--- ALL ATTEMPTS FAILED ---');
  process.exit(1);
}

testPasswords();
