/**
 * Local/dev only: set a user's password (bcrypt) by email.
 * Usage: node scripts/set-user-password.js you@example.com "NewStrongPassword1!"
 */
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const bcrypt = require('bcryptjs');
const pool = require('../config/db');

const email = String(process.argv[2] || '')
  .trim()
  .toLowerCase();
const plain = process.argv[3];

if (!email || !plain) {
  console.error('Usage: node scripts/set-user-password.js <email> <new-password>');
  process.exit(1);
}

(async () => {
  const [rows] = await pool.query('SELECT id FROM users WHERE LOWER(TRIM(email)) = ?', [email]);
  if (rows.length === 0) {
    console.error('No user with that email.');
    process.exit(1);
  }
  const hash = await bcrypt.hash(plain, await bcrypt.genSalt(10));
  await pool.query('UPDATE users SET password = ? WHERE id = ?', [hash, rows[0].id]);
  console.log('Password updated for', email);
  process.exit(0);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
