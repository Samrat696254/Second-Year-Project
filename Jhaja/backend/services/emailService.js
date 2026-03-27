const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

class EmailService {
  static async sendOTP(email, otp) {
    const mailOptions = {
      from: `"OnlineKhaja Support" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Password Reset OTP - OnlineKhaja',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 10px;">
          <h2 style="color: #059669; text-align: center;">Password Reset Request</h2>
          <p style="color: #475569; font-size: 16px;">Hello,</p>
          <p style="color: #475569; font-size: 16px;">We received a request to reset your password. Here is your One-Time Password (OTP):</p>
          
          <div style="background-color: #f1f5f9; padding: 15px; border-radius: 8px; text-align: center; margin: 25px 0;">
            <span style="font-size: 32px; font-weight: bold; font-family: monospace; letter-spacing: 5px; color: #0f172a;">${otp}</span>
          </div>
          
          <p style="color: #475569; font-size: 14px;">This OTP is valid for <strong>15 minutes</strong>. Do not share this code with anyone.</p>
          <p style="color: #475569; font-size: 14px;">If you didn't request a password reset, please ignore this email or contact support if you have concerns.</p>
          
          <div style="margin-top: 30px; padding-top: 15px; border-top: 1px solid #e2e8f0; text-align: center;">
            <p style="color: #94a3b8; font-size: 12px; margin: 0;">&copy; ${new Date().getFullYear()} OnlineKhaja. All rights reserved.</p>
          </div>
        </div>
      `,
    };

    try {
      await transporter.sendMail(mailOptions);
      return true;
    } catch (error) {
      console.error('Error sending email:', error);
      throw new Error('Failed to send OTP email');
    }
  }

  static async sendVerificationOTP(email, name, otp) {
    const mailOptions = {
      from: `"OnlineKhaja" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: '✅ Verify Your Email - OnlineKhaja',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 10px;">
          <h2 style="color: #059669; text-align: center;">🎉 Welcome to OnlineKhaja, ${name}!</h2>
          <p style="color: #475569; font-size: 16px;">Thank you for creating an account. Please verify your email address using the OTP below:</p>
          <div style="background-color: #f0fdf4; padding: 20px; border-radius: 8px; text-align: center; margin: 25px 0; border: 2px dashed #059669;">
            <p style="color: #059669; font-size: 13px; font-weight: bold; margin: 0 0 10px;">Your Verification Code</p>
            <span style="font-size: 40px; font-weight: bold; font-family: monospace; letter-spacing: 8px; color: #0f172a;">${otp}</span>
          </div>
          <p style="color: #475569; font-size: 14px;">This code expires in <strong>15 minutes</strong>.</p>
          <p style="color: #475569; font-size: 14px;">If you did not create an account, please ignore this email.</p>
          <div style="margin-top: 30px; padding-top: 15px; border-top: 1px solid #e2e8f0; text-align: center;">
            <p style="color: #94a3b8; font-size: 12px; margin: 0;">&copy; ${new Date().getFullYear()} OnlineKhaja. Crafted in Nepal 🇳🇵</p>
          </div>
        </div>
      `,
    };
    try {
      await transporter.sendMail(mailOptions);
      return true;
    } catch (error) {
      console.error('Error sending verification email:', error);
      throw new Error('Failed to send verification email');
    }
  }
}

module.exports = EmailService;
