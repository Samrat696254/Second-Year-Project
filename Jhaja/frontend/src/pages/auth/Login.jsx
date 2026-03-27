import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Heart, Sparkles } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const result = await login(email, password);
    if (result.success) {
      const stored = JSON.parse(localStorage.getItem('userInfo') || '{}');
      if (stored.role === 'admin') navigate('/admin-dashboard');
      else navigate('/dashboard');
    } else if (result.code === 'EMAIL_NOT_VERIFIED') {
      navigate('/verify-email', { state: { email } });
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans overflow-hidden">
      {/* ─── LEFT PANEL: STRIKING HERO (Desktop Only) ─── */}
      <div className="hidden lg:flex w-1/2 relative bg-emerald-950 items-center justify-center overflow-hidden">
        {/* Background Image with sophisticated mask */}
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

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-xl p-16 text-white">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/20 border border-emerald-400/30 rounded-full text-emerald-300 text-xs font-black uppercase tracking-widest mb-10">
              <Sparkles size={16} /> Welcome to Nepal's Heritage
            </div>
            
            <h1 className="text-7xl xl:text-8xl font-black mb-8 leading-[1.05] tracking-tight">
              Legendary tastes, <br/>
              <span className="text-emerald-400">delivered fresh.</span>
            </h1>
            
            <p className="text-emerald-50/80 text-xl font-medium leading-relaxed mb-12 pr-10">
              Join 2 million food lovers across the valley. From spicy alleys to your doorstep, we source flavors that tell stories.
            </p>

            <div className="flex items-center gap-6 pt-10 border-t border-white/10">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map(i => (
                  <img key={i} src={`https://i.pravatar.cc/100?img=${i + 20}`} className="w-12 h-12 rounded-full border-2 border-emerald-900 shadow-xl" alt="User" />
                ))}
              </div>
              <p className="text-emerald-100/70 text-sm font-black uppercase tracking-widest">Highly Trusted Service</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ─── RIGHT PANEL: CLEAN FORM ─── */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 xl:p-24 overflow-y-auto relative">
        {/* Decorative background element for extra depth */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" }
          }}
          whileHover={{ y: -5 }}
          className="relative w-full max-w-lg backdrop-blur-2xl bg-white/70 border border-white/40 rounded-[40px] p-8 sm:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.05)] shadow-emerald-900/5 overflow-hidden group transition-all duration-500 hover:shadow-emerald-900/10"
        >
          {/* Subtle Inner Glow following the mouse (fixed position for now) */}
          <div className="absolute inset-x-0 -top-24 -bottom-24 bg-gradient-to-b from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />

          <div className="relative z-10">
            <div className="mb-12">
              <Link to="/" className="inline-flex items-center gap-3 mb-10 group/logo">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-green-400 flex items-center justify-center text-white font-black text-xl shadow-lg ring-4 ring-emerald-500/10 group-hover/logo:scale-110 transition-transform duration-500">OK</div>
                <span className="text-3xl font-black text-gray-900 tracking-tighter group-hover/logo:text-emerald-600 transition-colors">OnlineKhaja<span className="text-emerald-500">.</span></span>
              </Link>
              <h2 className="text-5xl font-black text-gray-900 mb-3 tracking-tight">Sign In</h2>
              <p className="text-gray-500 font-medium text-lg leading-relaxed">Access Nepal's finest culinary experiences.</p>
            </div>

            {error && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-red-50/80 backdrop-blur-md text-red-600 text-sm font-bold px-5 py-4 rounded-2xl mb-10 border border-red-100/50 flex items-center gap-3">
                <span className="text-lg">❌</span> {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-3">
                <label className="text-xs font-black text-emerald-600/60 uppercase tracking-[0.25em] ml-1">Email Address</label>
                <div className="relative group/input">
                  <Mail size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-emerald-500 transition-colors duration-300" />
                  <input 
                    type="email" required 
                    value={email} onChange={e => setEmail(e.target.value)} 
                    placeholder="you@example.com" 
                    className="w-full pl-14 pr-5 py-5 bg-white/50 border border-gray-100 rounded-[22px] text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-[6px] focus:ring-emerald-500/5 focus:border-emerald-500/50 focus:bg-white transition-all duration-300 font-medium shadow-sm" 
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between ml-1">
                  <label className="text-xs font-black text-emerald-600/60 uppercase tracking-[0.25em]">Password</label>
                  <Link to="/forgot-password" size="sm" className="text-[11px] font-black text-emerald-600/40 hover:text-emerald-600 transition-colors tracking-widest uppercase">
                    Forgot?
                  </Link>
                </div>
                <div className="relative group/input">
                  <Lock size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-emerald-500 transition-colors duration-300" />
                  <input 
                    type={show ? 'text' : 'password'} required 
                    value={password} onChange={e => setPassword(e.target.value)} 
                    placeholder="••••••••" 
                    className="w-full pl-14 pr-14 py-5 bg-white/50 border border-gray-100 rounded-[22px] text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-[6px] focus:ring-emerald-500/5 focus:border-emerald-500/50 focus:bg-white transition-all duration-300 font-medium shadow-sm" 
                  />
                  <button type="button" onClick={() => setShow(s => !s)} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-600 p-2 transition-colors duration-300">
                    {show ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2 ml-1">
                <input type="checkbox" id="remember" className="w-5 h-5 rounded-lg border-gray-200 text-emerald-600 focus:ring-emerald-500/20 accent-emerald-500 cursor-pointer transition-all" />
                <label htmlFor="remember" className="text-sm font-bold text-gray-500 cursor-pointer hover:text-emerald-600 transition-colors">Remember me</label>
              </div>

              <div className="pt-6">
                <motion.button 
                  whileHover={{ scale: 1.02, y: -2 }} 
                  whileTap={{ scale: 0.98 }} 
                  type="submit" 
                  className="group w-full flex items-center justify-center gap-3 py-5.5 bg-gradient-to-r from-emerald-600 to-green-500 text-white font-black rounded-2xl shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 text-lg"
                >
                  Sign In to Dashboard
                  <ArrowRight size={20} className="group-hover:translate-x-1.5 transition-transform duration-300" />
                </motion.button>
              </div>
            </form>

            <div className="mt-12 pt-10 border-t border-gray-100/50 text-center">
              <p className="text-gray-500 font-medium text-lg">
                New to OnlineKhaja?{' '}
                <Link to="/register" className="font-black text-emerald-600 hover:text-emerald-500 transition-all duration-300 underline decoration-emerald-500/20 underline-offset-8">
                  Create account
                </Link>
              </p>
            </div>
            
            <div className="mt-10 flex items-center justify-center gap-2.5 text-gray-400 opacity-60">
              <Heart size={14} className="fill-red-400/50 text-red-400/50" />
              <span className="text-[11px] font-black uppercase tracking-[0.4em] translate-y-0.5">Crafted in Nepal</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
