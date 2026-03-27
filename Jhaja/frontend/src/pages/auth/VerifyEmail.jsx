import { useState, useContext, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowRight, RefreshCw, Mail, CheckCircle, AlertCircle } from 'lucide-react';

const VerifyEmail = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const { verifyEmail } = useContext(AuthContext); // You'll need to add this to AuthContext
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || '';

  useEffect(() => {
    if (!email) {
      // If no email in state, they shouldn't be here unless they came directly
      // Allow them to stay but they'll need to enter email (future enhancement)
    }
  }, [email]);

  const handleChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`).focus();
    }
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    const otpString = otp.join('');
    if (otpString.length !== 6) {
      setError('Please enter all 6 digits');
      return;
    }

    setError('');
    setLoading(true);
    try {
      const result = await verifyEmail(email, otpString);
      if (result.success) {
        setSuccess(true);
        setTimeout(() => {
          navigate(result.role === 'admin' ? '/admin-dashboard' : '/dashboard');
        }, 2000);
      } else {
        setError(result.message || 'Verification failed. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!email) {
      setError('Email not found. Please try registering again.');
      return;
    }
    setResending(true);
    setError('');
    try {
      const authService = await import('../../services/authService');
      const result = await authService.resendOTP(email);
      // alert(result.message);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to resend OTP. Please try again.');
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 sm:p-12 relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] -mr-64 -mt-64" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] -ml-64 -mb-64" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-lg bg-white/80 backdrop-blur-xl border border-white/40 rounded-[40px] p-8 sm:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.05)] text-center group"
      >
        {!success ? (
          <>
            <div className="mb-10">
              <div className="w-20 h-20 rounded-3xl bg-emerald-50 flex items-center justify-center mx-auto mb-6 border border-emerald-100 shadow-sm relative group-hover:scale-110 transition-transform duration-500">
                <ShieldCheck size={36} className="text-emerald-600" />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
                  <span className="text-[10px] text-white font-bold">6</span>
                </div>
              </div>
              <h1 className="text-4xl font-black text-gray-900 mb-3 tracking-tight">Verify Email</h1>
              <p className="text-gray-500 font-medium">
                We've sent a 6-digit code to <br />
                <span className="text-emerald-600 font-bold">{email || 'your email'}</span>
              </p>
            </div>

            {error && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-red-50 text-red-600 text-sm font-bold px-4 py-3 rounded-2xl mb-8 border border-red-100 flex items-center justify-center gap-2">
                <AlertCircle size={16} /> {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="flex justify-between gap-2 sm:gap-4">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    id={`otp-${i}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(i, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                    className="w-full h-14 sm:h-16 text-center text-2xl font-black bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-[6px] focus:ring-emerald-500/5 focus:border-emerald-500/50 focus:bg-white transition-all duration-300 shadow-inner"
                  />
                ))}
              </div>

              <div className="pt-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={loading}
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 py-5 bg-gradient-to-r from-emerald-600 to-green-500 text-white font-black rounded-2xl shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/40 disabled:opacity-50 transition-all text-lg"
                >
                  {loading ? 'Verifying...' : 'Verify Now'}
                  {!loading && <ArrowRight size={20} />}
                </motion.button>
              </div>
            </form>

            <div className="mt-10">
              <p className="text-gray-400 font-medium text-sm">
                Didn't receive the code?{' '}
                <button 
                  onClick={handleResend}
                  disabled={resending}
                  className="text-emerald-600 font-black hover:underline underline-offset-4 disabled:opacity-50"
                >
                  {resending ? 'Sending...' : 'Resend Code'}
                </button>
              </p>
            </div>
          </>
        ) : (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="py-10">
            <div className="w-24 h-24 rounded-full bg-emerald-500 flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-emerald-500/30">
              <CheckCircle size={48} className="text-white" />
            </div>
            <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">Verified!</h2>
            <p className="text-gray-500 font-medium text-lg leading-relaxed">
              Welcome to the family. <br />
              Redirecting you to your dashboard...
            </p>
            <div className="mt-10 flex justify-center">
              <RefreshCw className="text-emerald-500 animate-spin" size={24} />
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default VerifyEmail;
