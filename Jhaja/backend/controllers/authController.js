const db = require('../config/db');
const AuthService = require('../services/authService');

// Register User (bcrypt hash + email OTP — matches AuthService / frontend verify flow)
exports.registerUser = async (req, res) => {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ success: false, message: 'Please provide all fields' });
    }

    try {
        const result = await AuthService.registerUser({ name, email, password, role });
        res.status(201).json({
            success: true,
            data: result,
        });
    } catch (error) {
        if (error.message === 'User already exists') {
            return res.status(400).json({ success: false, message: error.message });
        }
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// Login User (bcrypt compare — DB stores hashed passwords, not plain text)
exports.loginUser = async (req, res) => {
    const email = typeof req.body.email === 'string' ? req.body.email.trim() : req.body.email;
    const { password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    try {
        const userData = await AuthService.loginUser({ email, password });
        res.status(200).json({
            success: true,
            data: userData,
        });
    } catch (error) {
        // #region agent log
        const errMsg = error && error.message ? String(error.message) : 'unknown_error';
        fetch('http://127.0.0.1:7595/ingest/959145a7-4fe7-4f6d-aa3a-4f8c4825fb08', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': 'ba26f2' },
            body: JSON.stringify({
                sessionId: 'ba26f2',
                location: 'authController.js:loginUser',
                message: 'login failed with error',
                data: { errorMessage: errMsg },
                timestamp: Date.now(),
                hypothesisId: 'H5'
            }),
        }).catch(() => {});
        // #endregion

        console.log('[AuthController] loginUser error', {
            errorMessage: errMsg,
        });

        if (error.message === 'EMAIL_NOT_VERIFIED') {
            return res.status(403).json({
                success: false,
                code: 'EMAIL_NOT_VERIFIED',
                message: 'Please verify your email before signing in.',
            });
        }
        if (error.message === 'Invalid email or password') {
            return res.status(401).json({ success: false, message: 'Invalid email or password' });
        }
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

exports.verifyEmail = async (req, res) => {
    const { email, otp } = req.body;
    if (!email || !otp) {
        return res.status(400).json({ success: false, message: 'Email and OTP are required' });
    }
    try {
        const userData = await AuthService.verifyEmail(email, otp);
        res.status(200).json({ success: true, data: userData });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message || 'Verification failed' });
    }
};

exports.resendVerificationOTP = async (req, res) => {
    const { email } = req.body;
    if (!email) {
        return res.status(400).json({ success: false, message: 'Email is required' });
    }
    try {
        const result = await AuthService.resendVerificationOTP(email);
        res.status(200).json({ success: true, data: result });
    } catch (error) {
        const status = error.message === 'User not found' ? 404 : 400;
        res.status(status).json({ success: false, message: error.message || 'Could not resend OTP' });
    }
};

// Get current user profile
exports.getMe = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT id, name, email, role FROM users WHERE id = ?', [req.user.id]);
        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        res.status(200).json({
            success: true,
            data: rows[0]
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// Get all users (Admin)
exports.getAllUsers = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT id, name, email, role, created_at FROM users');
        res.status(200).json({
            success: true,
            data: rows
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};
