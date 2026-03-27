import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import CartContext from '../context/CartContext';
import {
  ShoppingCart, User, LogOut, ChevronDown, Building2,
  Home, LayoutDashboard, X, UtensilsCrossed, ArrowRight, Store, ShieldCheck, Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cart, addToCart: globalAddToCart, setIsCartOpen } = useContext(CartContext);
  const navigate = useNavigate();

  const [userDropdown, setUserDropdown] = useState(false);
  const [restaurantDropdown, setRestaurantDropdown] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [search, setSearch] = useState('');

  const cartCount = cart.reduce((t, i) => t + (i.quantity || 1), 0);
  const isLoggedIn = !!user;

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/menu?search=${encodeURIComponent(search.trim())}`);
      setSearch('');
      setMobileMenu(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 20, delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-emerald-100/50 shadow-md"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* ─── Logo ─── */}
        <Link to="/">
          <Logo size="md" />
        </Link>

        {/* ─── Desktop Nav ─── */}
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="w-full relative group">
              <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-emerald-500 transition-colors" />
              <input 
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search dishes..."
                className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500/30 transition-all font-medium text-sm"
              />
            </form>
          </nav>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl transition-shadow shadow-md"
            >
              <ShoppingCart size={20} />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full px-1.5 py-0.5 min-w-[18px] h-4.5 flex items-center justify-center font-bold border-2 border-white"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdown(p => !p)}
                  onBlur={() => setTimeout(() => setUserDropdown(false), 200)}
                  className="flex items-center gap-2 pl-3 pr-4 py-2 border border-emerald-200 rounded-xl hover:bg-emerald-50 transition"
                >
                  <div className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center">
                    <User size={15} className="text-emerald-700" />
                  </div>
                  <span className="text-sm font-semibold text-gray-700 hidden sm:block truncate max-w-[120px]">{user.name || 'Account'}</span>
                  <ChevronDown size={13} className={`text-gray-400 transition-transform ${userDropdown ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {userDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 top-full mt-2 w-52 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50 text-left"
                    >
                      <div className="p-3 bg-emerald-50/50 border-b border-gray-100">
                        <p className="text-[10px] text-emerald-700 uppercase tracking-widest font-bold">Logged in as</p>
                        <p className="text-xs font-semibold text-gray-600 truncate">{user.email}</p>
                      </div>
                      <Link to="/dashboard" onMouseDown={() => setUserDropdown(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-emerald-50 transition">
                        <LayoutDashboard size={15} /> Dashboard
                      </Link>
                      {user.role === 'admin' && (
                        <Link to="/admin-dashboard" onMouseDown={() => setUserDropdown(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm text-purple-600 hover:bg-purple-50 transition border-t border-gray-50">
                          <ShieldCheck size={15} /> Admin Dashboard
                        </Link>
                      )}
                      <button onMouseDown={() => { handleLogout(); setUserDropdown(false); }} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition border-t border-gray-100">
                        <LogOut size={15} /> Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="px-5 py-2 text-sm font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-lg hover:bg-emerald-100 transition">Login</Link>
                <Link to="/register" className="px-5 py-2 text-sm font-bold text-white bg-emerald-600 rounded-lg shadow-md hover:bg-emerald-700 transition">Register</Link>
              </div>
            )}
          </div>
        </div>

        {/* mobile icons */}
        <div className="md:hidden flex items-center gap-3">
          <button onClick={() => setIsCartOpen(true)} className="relative p-2 text-gray-600">
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-[10px] rounded-full px-1.5 py-0.5 font-bold">
                {cartCount}
              </span>
            )}
          </button>
          <button onClick={() => setMobileMenu(true)} className="p-2 text-gray-700">
            <X size={26} className={mobileMenu ? '' : 'rotate-180'} />
          </button>
        </div>

        {/* mobile menu */}
        <AnimatePresence>
          {mobileMenu && (
            <>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileMenu(false)} className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[200]" />
              <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween' }} className="fixed top-0 right-0 h-full w-[280px] bg-white z-[201] shadow-2xl flex flex-col">
                <div className="p-5 flex items-center justify-between border-b border-gray-100">
                  <Logo size="sm" />
                  <button onClick={() => setMobileMenu(false)} className="p-2 text-gray-400 hover:text-emerald-500"><X size={24} /></button>
                </div>
                <div className="p-5 border-b border-gray-100">
                  <form onSubmit={handleSearch} className="relative group">
                    <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                      type="text"
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                      placeholder="Search dishes..."
                      className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-emerald-500/30"
                    />
                  </form>
                </div>
                <div className="flex-1 py-4 overflow-y-auto">
                  <Link to="/" onClick={() => setMobileMenu(false)} className="flex items-center gap-2 px-6 py-4 text-base font-semibold text-gray-800 hover:bg-emerald-50 hover:text-emerald-600 transition tracking-tight border-l-4 border-transparent hover:border-emerald-500">
                    <Home size={20} /> Home Page
                  </Link>
                  <Link to="/menu" onClick={() => setMobileMenu(false)} className="flex items-center gap-2 px-6 py-4 text-base font-semibold text-gray-800 hover:bg-emerald-50 hover:text-emerald-600 transition tracking-tight border-l-4 border-transparent hover:border-emerald-500">
                    <UtensilsCrossed size={20} /> Browse Menu
                  </Link>
                  <Link to="/restaurants" onClick={() => setMobileMenu(false)} className="flex items-center gap-2 px-6 py-4 text-base font-semibold text-gray-800 hover:bg-emerald-50 hover:text-emerald-600 transition tracking-tight border-l-4 border-transparent hover:border-emerald-500">
                    <Building2 size={20} /> Restaurants
                  </Link>
                </div>
                {!isLoggedIn ? (
                  <div className="p-6 bg-gray-50 border-t border-gray-100">
                    <Link to="/login" onClick={() => setMobileMenu(false)} className="flex items-center justify-center w-full py-3.5 bg-emerald-50 text-emerald-700 font-bold rounded-xl mb-3 border border-emerald-100 shadow-sm">Login</Link>
                    <Link to="/register" onClick={() => setMobileMenu(false)} className="flex items-center justify-center w-full py-3.5 bg-emerald-600 text-white font-black rounded-xl shadow-lg">Register Now</Link>
                  </div>
                ) : (
                  <div className="p-6 bg-gray-50 border-t border-gray-100">
                    <button onClick={() => { handleLogout(); setMobileMenu(false); }} className="flex items-center justify-center gap-2 w-full py-3.5 text-red-500 font-bold border-2 border-red-100 rounded-xl"><LogOut size={18} /> Sign Out</button>
                  </div>
                )}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
