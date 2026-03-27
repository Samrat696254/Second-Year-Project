const pool = require('../config/db');

async function alterTable() {
  try {
    await pool.query('ALTER TABLE users ADD COLUMN reset_otp VARCHAR(6), ADD COLUMN reset_otp_expiry DATETIME');
    console.log('Columns added successfully');
  } catch (error) {
    if (error.code === 'ER_DUP_FIELDNAME') {
      console.log('Columns already exist');
    } else {
      console.error('Error altering table:', error);
    }
  } finally {
    process.exit(0);
  }
}

alterTable();
