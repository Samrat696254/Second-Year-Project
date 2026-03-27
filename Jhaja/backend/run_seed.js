const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function runSeed() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true
  });

  try {
    const seedPath = path.join(__dirname, 'database', 'seeds', '01_dummy_data.sql');
    const sql = fs.readFileSync(seedPath, 'utf8');
    
    console.log('Running seed...');
    await connection.query(sql);
    console.log('Seed completed successfully.');

  } catch (error) {
    console.error('Error running seed:', error);
  } finally {
    await connection.end();
  }
}

runSeed();
