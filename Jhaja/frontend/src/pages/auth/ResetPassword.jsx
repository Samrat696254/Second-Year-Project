import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { resetPassword } from '../../services/authService';
import { motion } from 'framer-motion';
import { Lock, Hash, Eye, EyeOff, ArrowRight, Sparkles } from 'lucide-react';

const ResetPassword = () => {
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || '');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      const res = await resetPassword(email, otp, newPassword);
      setMessage(res.message || 'Password reset successfully.');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to reset password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans overflow-hidden">
      {/* ─── LEFT PANEL (Desktop Only) ─── */}
      <div className="hidden lg:flex w-1/2 relative bg-emerald-950 items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80" 
            alt="Authentic Nepali Food" 
            className="w-full h-full object-cover opacity-40" 
          />
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/95 via-emerald-900/80 to-emerald-950/60 mix-blend-multiply" />
        </div>
        <div className="relative z-10 w-full max-w-xl p-16 text-white">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/20 border border-emerald-400/30 rounded-full text-emerald-300 text-xs font-black uppercase tracking-widest mb-10">
              <Sparkles size={16} /> Secure Reset
            </div>
            
            <h1 className="text-7xl xl:text-8xl font-black mb-8 leading-[1.05] tracking-tight">
              Create a <br/>
              <span className="text-emerald-400">new password.</span>
            </h1>
            
            <p className="text-emerald-50/80 text-xl font-medium leading-relaxed mb-12 pr-10">
              Please enter the OTP sent to your email along with your new password.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ─── RIGHT PANEL: CLEAN FORM ─── */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 xl:p-24 overflow-y-auto relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }}
          className="relative w-full max-w-lg backdrop-blur-2xl bg-white/70 border border-white/40 rounded-[40px] p-8 sm:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.05)] shadow-emerald-900/5"
        >
          <div className="relative z-10">
            <div className="mb-12">
              <Link to="/" className="inline-flex items-center gap-3 mb-10 group/logo">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-green-400 flex items-center justify-center text-white font-black text-xl shadow-lg ring-4 ring-emerald-500/10">OK</div>
                <span className="text-3xl font-black text-gray-900 tracking-tighter">OnlineKhaja<span className="text-emerald-500">.</span></span>
              </Link>
              <h2 className="text-5xl font-black text-gray-900 mb-3 tracking-tight">Reset Password</h2>
              <p className="text-gray-500 font-medium text-lg leading-relaxed">Enter your OTP and new credentials.</p>
            </div>

            {error && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-red-50/80 backdrop-blur-md text-red-600 text-sm font-bold px-5 py-4 rounded-2xl mb-10 border border-red-100/50 flex items-center gap-3">
                <span className="text-lg">❌</span> {error}
              </motion.div>
            )}
            {message && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-emerald-50/80 backdrop-blur-md text-emerald-600 text-sm font-bold px-5 py-4 rounded-2xl mb-10 border border-emerald-100/50 flex items-center gap-3">
                <span className="text-lg">✅</span> {message}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-3">
                <label className="text-xs font-black text-emerald-600/60 uppercase tracking-[0.25em] ml-1">Email</label>
                <div className="relative group/input">
                  <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address" className="w-full px-5 py-5 bg-white/50 border border-gray-100 rounded-[22px] text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-[6px] focus:ring-emerald-500/5 focus:border-emerald-500/50 transition-all duration-300 font-medium shadow-sm" />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-black text-emerald-600/60 uppercase tracking-[0.25em] ml-1">OTP Code</label>
                <div className="relative group/input">
                  <Hash size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-emerald-500 transition-colors duration-300" />
                  <input type="text" required value={otp} onChange={e => setOtp(e.target.value)} placeholder="000000" className="w-full pl-14 pr-5 py-5 bg-white/50 border border-gray-100 rounded-[22px] text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-[6px] focus:ring-emerald-500/5 focus:border-emerald-500/50 transition-all duration-300 font-medium shadow-sm tracking-[0.25em]" />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-black text-emerald-600/60 uppercase tracking-[0.25em] ml-1">New Password</label>
                <div className="relative group/input">
                  <Lock size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-emerald-500 transition-colors duration-300" />
                  <input type={show ? 'text' : 'password'} required value={newPassword} onChange={e => setNewPassword(e.target.value)} placeholder="••••••••" className="w-full pl-14 pr-14 py-5 bg-white/50 border border-gray-100 rounded-[22px] text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-[6px] focus:ring-emerald-500/5 focus:border-emerald-500/50 transition-all duration-300 font-medium shadow-sm" />
                  <button type="button" onClick={() => setShow(s => !s)} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-600 p-2 transition-colors duration-300">
                    {show ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="pt-6">
                <motion.button 
                  whileHover={{ scale: 1.02, y: -2 }} 
                  whileTap={{ scale: 0.98 }} 
                  type="submit" disabled={loading}
                  className="group w-full flex items-center justify-center gap-3 py-5.5 bg-gradient-to-r from-emerald-600 to-green-500 text-white font-black rounded-2xl shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 text-lg disabled:opacity-50"
                >
                  {loading ? 'Resetting...' : 'Reset Password'}
                  {!loading && <ArrowRight size={20} className="group-hover:translate-x-1.5 transition-transform duration-300" />}
                </motion.button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ResetPassword;
