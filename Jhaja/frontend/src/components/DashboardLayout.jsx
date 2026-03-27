import { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import CartContext from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home, UtensilsCrossed, Building2, User, ShoppingCart,
  LogOut, Menu as MenuIcon, X, Search, ChevronRight, ShieldCheck,
  Package
} from 'lucide-react';
import Logo from './Logo';

// ─── SIDEBAR NAV ITEMS ────────────────────────────────────────────────────────
const roleLinks = {
  customer: [
    { to: '/dashboard',   icon: User,            label: 'Dashboard' },
    { to: '/menu',        icon: UtensilsCrossed, label: 'Browse Menu' },
    { to: '/orders',      icon: Package,         label: 'My Orders' },
    { to: '/profile',     icon: ShieldCheck,     label: 'My Profile' },
  ],
  admin: [
    { to: '/admin-dashboard', icon: ShieldCheck, label: 'Admin Dashboard' },
    { to: '/orders',          icon: Package,     label: 'All Orders' },
    { to: '/profile',         icon: User,        label: 'My Profile' },
  ],
};

const commonLinks = [
  { to: '/', icon: Home, label: 'Return Home' },
];

// ─── SIDEBAR COMPONENT ────────────────────────────────────────────────────────
function DashboardSidebar({ onClose }) {
  const { user, logout } = useContext(AuthContext);
  const { cart, setIsCartOpen } = useContext(CartContext);
  const cartCount = cart.reduce((t, i) => t + (i.quantity || 1), 0);
  const location = useLocation();
  const navigate = useNavigate();

  const userRole = user?.role || 'customer';
  const links = [...(roleLinks[userRole] || roleLinks.customer), ...commonLinks];

  return (
    <div className="flex flex-col h-full bg-white border-r border-gray-100">
      {/* Logo */}
      <div className="flex items-center justify-between px-6 py-6 border-b border-gray-100 shrink-0">
        <Link to="/" onClick={onClose} className="hover:scale-105 transition-transform">
          <Logo size="sm" />
        </Link>
        {onClose && (
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-gray-100 text-gray-400">
            <X size={20} />
          </button>
        )}
      </div>

      {/* User Badge */}
      {user && (
        <div className="px-4 py-6 border-b border-gray-50 shrink-0">
          <div className="flex items-center gap-3 p-4 bg-emerald-50 rounded-3xl border border-emerald-100/50">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-green-400 flex items-center justify-center text-white font-black text-lg shadow-lg shadow-emerald-500/20">
              {user.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-black text-gray-900 text-sm truncate">{user.name}</p>
              <span className="text-[9px] font-black text-emerald-600 uppercase tracking-[0.2em]">{user.role}</span>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-2 custom-scrollbar">
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-3 mb-4">Main Menu</p>
        {links.map(({ to, icon: Icon, label }) => {
          const active = location.pathname === to;
          return (
            <Link
              key={to}
              to={to}
              onClick={onClose}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-[1.25rem] font-bold text-sm transition-all duration-300 group ${
                active
                  ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-500/30 -translate-y-0.5'
                  : 'text-gray-500 hover:bg-emerald-50 hover:text-emerald-700'
              }`}
            >
              <Icon size={20} className={active ? 'text-white' : 'text-gray-400 group-hover:text-emerald-500 transition-colors'} />
              {label}
              {active && <ChevronRight size={14} className="ml-auto" />}
            </Link>
          );
        })}

        {/* Cart button for customers */}
        {userRole === 'customer' && (
          <button
            onClick={() => { setIsCartOpen(true); if(onClose) onClose(); }}
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-[1.25rem] font-bold text-sm text-gray-500 hover:bg-emerald-50 hover:text-emerald-700 transition-all duration-300 group"
          >
            <ShoppingCart size={20} className="text-gray-400 group-hover:text-emerald-500 transition-colors" />
            My Shopping Cart
            {cartCount > 0 && (
              <span className="ml-auto bg-emerald-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full min-w-[24px] text-center shadow-md">
                {cartCount}
              </span>
            )}
          </button>
        )}
      </nav>

      {/* Sign Out */}
      {user && (
        <div className="px-4 py-6 border-t border-gray-100 shrink-0">
          <button
            onClick={() => { logout(); navigate('/'); if(onClose) onClose(); }}
            className="w-full flex items-center gap-3 px-4 py-4 rounded-[1.25rem] font-black uppercase tracking-widest text-[11px] text-red-500 bg-red-50/50 hover:bg-red-50 transition-all duration-300 group border border-transparent hover:border-red-100"
          >
            <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}


// ─── DASHBOARD LAYOUT ─────────────────────────────────────────────────────────
export default function DashboardLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cart, setIsCartOpen } = useContext(CartContext);
  const cartCount = cart.reduce((t, i) => t + (i.quantity || 1), 0);
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/menu?search=${encodeURIComponent(search.trim())}`);
      setSearch('');
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 font-sans overflow-hidden">
      {/* ─── Desktop Sidebar ─── */}
      <aside className="hidden lg:flex flex-col w-64 xl:w-72 shrink-0 h-full">
        <DashboardSidebar />
      </aside>

      {/* ─── Mobile Sidebar Overlay ─── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[200] lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
              className="fixed top-0 left-0 bottom-0 w-72 z-[201] lg:hidden shadow-2xl"
            >
              <DashboardSidebar onClose={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ─── Main Content Area ─── */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* ─── Top Bar ─── */}
        <header className="h-16 shrink-0 bg-white border-b border-gray-100 flex items-center px-4 gap-4 shadow-sm">
          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 rounded-xl hover:bg-gray-100 text-gray-600"
          >
            <MenuIcon size={22} />
          </button>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-xl">
            <div className="relative">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search for a dish… (e.g., Momo, Thali)"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 transition-all font-medium"
              />
            </div>
          </form>

          {/* Cart icon */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl transition shadow-md shrink-0"
          >
            <ShoppingCart size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] rounded-full px-1.5 py-0.5 min-w-[16px] text-center font-black border border-white">
                {cartCount}
              </span>
            )}
          </button>
        </header>

        {/* ─── Scrollable Page Content ─── */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
