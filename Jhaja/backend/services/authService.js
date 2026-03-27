const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

function normalizeEmail(email) {
  return String(email == null ? '' : email)
    .trim()
    .toLowerCase();
}

// #region agent log
const debugLog = (location, message, data, hypothesisId) => {
  fetch('http://127.0.0.1:7595/ingest/959145a7-4fe7-4f6d-aa3a-4f8c4825fb08', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': 'ba26f2' },
    body: JSON.stringify({
      sessionId: 'ba26f2',
      location,
      message,
      data,
      timestamp: Date.now(),
      hypothesisId,
    }),
  }).catch(() => {});
};
// #endregion

class AuthService {
  static generateToken(id, role) {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '30d' });
  }

  static async registerUser({ name, email, password, role }) {
    email = normalizeEmail(email);
    console.log(`[AUTH] Registering user: ${email}, requested role: ${role}`);
    const [existing] = await pool.query('SELECT * FROM users WHERE LOWER(TRIM(email)) = ?', [email]);
    if (existing.length > 0) throw new Error('User already exists');

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(String(password), salt);
    
    // Normalize role to lowercase, and map 'user' to 'customer'
    let userRole = (role || 'customer').toLowerCase();
    if (userRole === 'user') userRole = 'customer';

    // Generate verification OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiry = new Date(Date.now() + 15 * 60 * 1000); // 15 mins
    console.log(`[AUTH] Generated OTP: ${otp} for ${email}`);

    const [result] = await pool.query(
      'INSERT INTO users (name, email, password, role, verification_otp, verification_otp_expiry) VALUES (?, ?, ?, ?, ?, ?)',
      [name, email, hashedPassword, userRole, otp, expiry]
    );

    // Send OTP email
    console.log(`[AUTH] Sending verification email to ${email}...`);
    let emailStatus = 'Email sent successfully';
    try {
      const EmailService = require('./emailService');
      await EmailService.sendVerificationOTP(email, name, otp);
      console.log(`[AUTH] Verification email sent successfully to ${email}`);
    } catch (err) {
      console.error(`[AUTH] Failed to send verification email to ${email}:`, err.message);
      emailStatus = 'Failed to send email';
    }

    return {
      id: result.insertId,
      name,
      email,
      role: userRole,
      otp, // included for debugging/local development testing
      message: `Registration successful. ${emailStatus}. Please check your email for the verification OTP.`
    };
  }

  static async getAllUsers() {
    console.log('[AUTH] Fetching all users (admin only)');
    const [users] = await pool.query('SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC');
    return users;
  }

  static async loginUser({ email, password }) {
    const normEmail = normalizeEmail(email);
    const pwd = String(password ?? '');

    // #region agent log
    debugLog(
      'authService.js:loginUser:input',
      'login attempt input',
      {
        emailLen: String(email ?? '').length,
        normEmailLen: normEmail.length,
        pwdLen: pwd.length,
        pwdHasOuterWhitespace: pwd !== pwd.trim(),
      },
      'H4'
    );
    // #endregion

    // Runtime evidence via console (shows up in backend terminal).
    console.log('[AuthService] loginUser input', {
      normEmail,
      pwdLen: pwd.length,
      pwdHasOuterWhitespace: pwd !== pwd.trim(),
    });

    const [users] = await pool.query('SELECT * FROM users WHERE LOWER(TRIM(email)) = ?', [normEmail]);
    // #region agent log
    debugLog(
      'authService.js:loginUser:lookup',
      'user lookup result',
      {
        userCount: users.length,
        firstIsBcrypt: users[0]?.password ? String(users[0].password).startsWith('$2') : null,
      },
      'H1'
    );
    // #endregion

    console.log('[AuthService] loginUser lookup', {
      userCount: users.length,
      firstIsBcrypt: users[0]?.password ? String(users[0].password).startsWith('$2') : null,
      storedPrefix: users[0]?.password ? String(users[0].password).slice(0, 4) : null,
      is_verified: users[0]?.is_verified,
    });
    if (users.length === 0) throw new Error('Invalid email or password');

    const user = users[0];
    const stored = user.password == null ? '' : String(user.password);

    let match = false;
    let matchInitial = false;
    let matchTrimmed = false;
    if (stored.startsWith('$2')) {
      matchInitial = await bcrypt.compare(pwd, stored);
      matchTrimmed = false;
      if (!matchInitial && pwd.trim() !== pwd) {
        matchTrimmed = await bcrypt.compare(pwd.trim(), stored);
      }
      match = matchInitial || matchTrimmed;
    } else {
      match = pwd === stored;
    }
    // #region agent log
    debugLog(
      'authService.js:loginUser:password',
      'password match result',
      {
        match,
        matchInitial,
        matchTrimmed,
      },
      'H2'
    );
    // #endregion

    console.log('[AuthService] loginUser password match', {
      match,
      matchInitial,
      matchTrimmed,
    });
    if (!match) throw new Error('Invalid email or password');

    const awaitingOtp =
      !user.is_verified &&
      user.verification_otp != null &&
      String(user.verification_otp).length > 0;
    // #region agent log
    debugLog(
      'authService.js:loginUser:verification',
      'email verification gate',
      {
        is_verified: user.is_verified,
        hasVerificationOtp: user.verification_otp != null && String(user.verification_otp).length > 0,
      },
      'H3'
    );
    // #endregion

    console.log('[AuthService] loginUser verification gate', {
      is_verified: user.is_verified,
      hasVerificationOtp: user.verification_otp != null && String(user.verification_otp).length > 0,
      awaitingOtp,
    });
    if (awaitingOtp) throw new Error('EMAIL_NOT_VERIFIED');

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: this.generateToken(user.id, user.role)
    };
  }

  static async verifyEmail(email, otp) {
    const norm = normalizeEmail(email);
    const [users] = await pool.query(
      'SELECT * FROM users WHERE LOWER(TRIM(email)) = ? AND verification_otp = ? AND verification_otp_expiry > NOW()',
      [norm, otp]
    );
    if (users.length === 0) throw new Error('Invalid or expired OTP');

    const user = users[0];
    await pool.query(
      'UPDATE users SET is_verified = TRUE, verification_otp = NULL, verification_otp_expiry = NULL WHERE id = ?',
      [user.id]
    );

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: this.generateToken(user.id, user.role)
    };
  }

  static async resendVerificationOTP(email) {
    const norm = normalizeEmail(email);
    console.log(`[AUTH] Resending verification OTP for: ${norm}`);
    const [users] = await pool.query(
      'SELECT id, name, is_verified FROM users WHERE LOWER(TRIM(email)) = ?',
      [norm]
    );
    if (users.length === 0) throw new Error('User not found');
    if (users[0].is_verified) throw new Error('User already verified');

    const name = users[0].name;
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiry = new Date(Date.now() + 15 * 60 * 1000);

    await pool.query('UPDATE users SET verification_otp = ?, verification_otp_expiry = ? WHERE id = ?', [
      otp,
      expiry,
      users[0].id,
    ]);

    console.log(`[AUTH] Generated new OTP: ${otp} for ${norm}`);
    
    let emailStatus = 'Email sent successfully';
    try {
      const EmailService = require('./emailService');
      await EmailService.sendVerificationOTP(norm, name, otp);
    } catch (err) {
      console.error(`[AUTH] Failed to resend verification email to ${norm}:`, err.message);
      emailStatus = 'Failed to send email';
    }

    return { 
      message: `OTP resent successfully. ${emailStatus}.`,
      otp // included for debugging
    };
  }


  static async forgotPassword(email) {
    const norm = normalizeEmail(email);
    const [users] = await pool.query('SELECT * FROM users WHERE LOWER(TRIM(email)) = ?', [norm]);
    if (users.length === 0) throw new Error('User not found');
    const row = users[0];

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiry = new Date(Date.now() + 15 * 60 * 1000); // 15 mins

    await pool.query('UPDATE users SET reset_otp = ?, reset_otp_expiry = ? WHERE id = ?', [otp, expiry, row.id]);

    const EmailService = require('./emailService');
    await EmailService.sendOTP(norm, otp);

    return { message: 'OTP sent to your email' };
  }

  static async verifyOTP(email, otp) {
    const norm = normalizeEmail(email);
    const [users] = await pool.query(
      'SELECT * FROM users WHERE LOWER(TRIM(email)) = ? AND reset_otp = ? AND reset_otp_expiry > NOW()',
      [norm, otp]
    );
    if (users.length === 0) throw new Error('Invalid or expired OTP');

    return { message: 'OTP verified successfully' };
  }

  static async resetPassword(email, otp, newPassword) {
    const norm = normalizeEmail(email);
    const [users] = await pool.query(
      'SELECT * FROM users WHERE LOWER(TRIM(email)) = ? AND reset_otp = ? AND reset_otp_expiry > NOW()',
      [norm, otp]
    );
    if (users.length === 0) throw new Error('Invalid or expired OTP');

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(String(newPassword), salt);

    await pool.query('UPDATE users SET password = ?, reset_otp = NULL, reset_otp_expiry = NULL WHERE id = ?', [
      hashedPassword,
      users[0].id,
    ]);

    return { message: 'Password reset successfully' };
  }

  static async getUserById(id) {
    const [users] = await pool.query('SELECT id, name, email, role FROM users WHERE id = ?', [id]);
    if (users.length === 0) throw new Error('User not found');
    return users[0];
  }
}

module.exports = AuthService;
