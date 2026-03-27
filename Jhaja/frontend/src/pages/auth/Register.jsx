import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck, Star, Sparkles, Heart } from 'lucide-react';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'customer' });
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const set = (k, v) => setForm({ ...form, [k]: v });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    console.log('[Register] Submitting form with role:', form.role);
    const result = await register(form.name, form.email, form.password, form.role);
    if (result.success) {
      console.log('[Register] Success, navigating to verify-email');
      navigate('/verify-email', { state: { email: form.email } });
    } else {
      console.error('[Register] Failed:', result.message);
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
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80" 
            alt="Premium restaurant" 
            className="w-full h-full object-cover opacity-40" 
          />
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/95 via-emerald-900/80 to-emerald-950/60 mix-blend-multiply" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-xl p-16 text-white">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/20 border border-emerald-400/30 rounded-full text-emerald-300 text-xs font-black uppercase tracking-widest mb-10">
              <Star size={16} className="text-emerald-400" /> Secure & Trusted Platform
            </div>
            
            <h1 className="text-7xl xl:text-8xl font-black mb-8 leading-[1.05] tracking-tight">
              Taste the <br/>
              <span className="text-emerald-400">best of Nepal.</span>
            </h1>
            
            <p className="text-emerald-50/80 text-xl font-medium leading-relaxed mb-12 pr-10">
              Create an account in seconds and unlock a world of authentic flavors, exclusive deals, and lightning-fast delivery.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-10 border-t border-white/10">
              <div className="space-y-1">
                <span className="text-3xl font-black text-white">120+</span>
                <p className="text-[10px] text-emerald-400 font-black uppercase tracking-widest">Kitchens</p>
              </div>
              <div className="space-y-1">
                <span className="text-3xl font-black text-white">25m</span>
                <p className="text-[10px] text-emerald-400 font-black uppercase tracking-widest">Avg Delivery</p>
              </div>
              <div className="space-y-1">
                <span className="text-3xl font-black text-white">4.9★</span>
                <p className="text-[10px] text-emerald-400 font-black uppercase tracking-widest">User Rating</p>
              </div>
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
          {/* Subtle Inner Glow */}
          <div className="absolute inset-x-0 -top-24 -bottom-24 bg-gradient-to-b from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />

          <div className="relative z-10">
            <div className="mb-10">
              <Link to="/" className="inline-flex items-center gap-3 mb-8 group/logo">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-green-400 flex items-center justify-center text-white font-black text-xl shadow-lg ring-4 ring-emerald-500/10 group-hover/logo:scale-110 transition-transform duration-500">OK</div>
                <span className="text-3xl font-black text-gray-900 tracking-tighter group-hover/logo:text-emerald-600 transition-colors">OnlineKhaja<span className="text-emerald-500">.</span></span>
              </Link>
              <h2 className="text-5xl font-black text-gray-900 mb-2 tracking-tight">Create Account</h2>
              <p className="text-gray-500 font-medium text-lg leading-relaxed">Be part of the food revolution.</p>
            </div>

            {error && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-red-50/80 backdrop-blur-md text-red-600 text-sm font-bold px-5 py-4 rounded-2xl mb-8 border border-red-100/50 flex items-center gap-3">
                <span className="text-lg">❌</span> {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-3">
                <label className="text-xs font-black text-emerald-600/60 uppercase tracking-[0.25em] ml-1">Full Name</label>
                <div className="relative group/input">
                  <User size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-emerald-500 transition-colors duration-300" />
                  <input 
                    type="text" required 
                    value={form.name} onChange={e => set('name', e.target.value)} 
                    placeholder="John Doe" 
                    className="w-full pl-14 pr-5 py-5 bg-white/50 border border-gray-100 rounded-[22px] text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-[6px] focus:ring-emerald-500/5 focus:border-emerald-500/50 focus:bg-white transition-all duration-300 font-medium shadow-sm" 
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-black text-emerald-600/60 uppercase tracking-[0.25em] ml-1">Email Address</label>
                <div className="relative group/input">
                  <Mail size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-emerald-500 transition-colors duration-300" />
                  <input 
                    type="email" required 
                    value={form.email} onChange={e => set('email', e.target.value)} 
                    placeholder="you@example.com" 
                    className="w-full pl-14 pr-5 py-5 bg-white/50 border border-gray-100 rounded-[22px] text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-[6px] focus:ring-emerald-500/5 focus:border-emerald-500/50 focus:bg-white transition-all duration-300 font-medium shadow-sm" 
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-black text-emerald-600/60 uppercase tracking-[0.25em] ml-1">I am a</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'customer', label: '🛍️ Customer', desc: 'Order food online' },
                    { value: 'admin', label: '🛠️ Admin', desc: 'Manage the platform' },
                  ].map(opt => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => set('role', opt.value)}
                      className={`flex flex-col items-start p-4 rounded-[18px] border-2 transition-all duration-200 ${
                        form.role === opt.value
                          ? 'border-emerald-500 bg-emerald-50/80 shadow-md shadow-emerald-500/10'
                          : 'border-gray-100 bg-white/50 hover:border-emerald-200'
                      }`}
                    >
                      <span className="text-base font-black text-gray-900">{opt.label}</span>
                      <span className="text-xs text-gray-500 mt-0.5">{opt.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-black text-emerald-600/60 uppercase tracking-[0.25em] ml-1">Password</label>
                <div className="relative group/input">
                  <Lock size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-emerald-500 transition-colors duration-300" />
                  <input 
                    type={show ? 'text' : 'password'} required 
                    value={form.password} onChange={e => set('password', e.target.value)} 
                    placeholder="••••••••" 
                    className="w-full pl-14 pr-14 py-5 bg-white/50 border border-gray-100 rounded-[22px] text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-[6px] focus:ring-emerald-500/5 focus:border-emerald-500/50 focus:bg-white transition-all duration-300 font-medium shadow-sm" 
                  />
                  <button type="button" onClick={() => setShow(s => !s)} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-600 p-2 transition-colors duration-300">
                    {show ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="pt-6">
                <motion.button 
                  whileHover={{ scale: 1.02, y: -2 }} 
                  whileTap={{ scale: 0.98 }} 
                  type="submit" 
                  className="group w-full flex items-center justify-center gap-3 py-5.5 bg-gradient-to-r from-emerald-600 to-green-500 text-white font-black rounded-2xl shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 text-lg"
                >
                  Create Your Account 
                  <ArrowRight size={20} className="group-hover:translate-x-1.5 transition-transform duration-300" />
                </motion.button>
              </div>
            </form>

            <div className="mt-10 pt-8 border-t border-gray-100/50 text-center">
              <p className="text-gray-500 font-medium text-lg">
                Already a member?{' '}
                <Link to="/login" className="font-black text-emerald-600 hover:text-emerald-500 transition-all duration-300 underline decoration-emerald-500/20 underline-offset-8">
                  Sign in here
                </Link>
              </p>
            </div>

            <div className="mt-8 flex items-center justify-center gap-2.5 text-gray-400 opacity-60">
              <Star size={14} className="fill-emerald-500/50 text-emerald-500/50" />
              <span className="text-[11px] font-black uppercase tracking-[0.4em] translate-y-0.5">Built for foodies</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
