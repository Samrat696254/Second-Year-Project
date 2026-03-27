/**
 * Dev-only helper to make the app loginable with the seeded credentials
 * from `database.sql`.
 *
 * It updates ONLY the known seed emails, leaving other users intact.
 *
 * Usage:
 *   node scripts/reset_seed_user_passwords.js
 */
require('dotenv').config();

const bcrypt = require('bcryptjs');
const pool = require('../config/db');

const targets = [
  { email: 'admin@example.com', password: 'admin123' },
  { email: 'john@example.com', password: 'password123' },
];

(async () => {
  for (const t of targets) {
    const normEmail = String(t.email).trim().toLowerCase();
    const [rows] = await pool.query(
      'SELECT id FROM users WHERE LOWER(TRIM(email)) = ?',
      [normEmail]
    );
    if (rows.length === 0) {
      console.log(`[reset_seed_user_passwords] No user found for ${normEmail}; skipping.`);
      continue;
    }

    const hash = await bcrypt.hash(String(t.password), await bcrypt.genSalt(10));
    await pool.query('UPDATE users SET password = ? WHERE id = ?', [hash, rows[0].id]);
    console.log(`[reset_seed_user_passwords] Updated password for ${normEmail} (user id ${rows[0].id}).`);
  }
  process.exit(0);
})().catch((e) => {
  console.error('[reset_seed_user_passwords] failed:', e);
  process.exit(1);
});

