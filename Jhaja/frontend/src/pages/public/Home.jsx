// src/components/Home.jsx
import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence, useAnimation } from 'framer-motion';
import AuthContext from '../../context/AuthContext';
import CartContext from '../../context/CartContext';
import {
  ShoppingCart, MapPin, Star, Clock, ChevronRight, ChevronLeft,
  Truck, Zap, Heart, Leaf, Users, Phone, Mail, Facebook, Instagram,
  Twitter, Youtube, ArrowRight, Award, ShieldCheck, CreditCard,
  Smartphone, Play, Download, ArrowUp, Globe, UtensilsCrossed, Search,
  X, Eye, EyeOff, User, Lock, LogIn, UserPlus, ChevronDown,
  MessageCircle, Send, MapPin as Pin, UtensilsCrossed as Fork,
  CheckCircle, Building2
} from 'lucide-react';

// ====================== CONFIG & DATA ======================
const heroBg = "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80";

const fallbackImg = "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80";

const floatingElements = [
  { src: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&q=80", type: 'food', alt: 'Momo' },
  { src: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80", type: 'food', alt: 'Choila' },
  { src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80", type: 'food', alt: 'Newari Khaja' },
  { src: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=400&q=80", type: 'food', alt: 'Sel Roti' },
  { src: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80", type: 'food', alt: 'Juju Dhau' },
  { src: "https://images.unsplash.com/photo-1526069631228-723c945bea6b?w=400&q=80", type: 'artifact', alt: 'Prayer Flags' },
];

const categories = [
  { name: "Momo", icon: "🥟", desc: "Steamed · Fried · Jhol", color: "bg-orange-50" },
  { name: "Dal Bhat", icon: "🍛", desc: "Power 24 Hour Meal", color: "bg-yellow-50" },
  { name: "Newari Khaja", icon: "🥘", desc: "Samay Baji Set", color: "bg-red-50" },
  { name: "Thakali Thali", icon: "🍲", desc: "Mountain Feast", color: "bg-emerald-50" },
  { name: "Sel Roti", icon: "🍩", desc: "Festival Delight", color: "bg-pink-50" },
  { name: "Juju Dhau", icon: "🥛", desc: "Bhaktapur King Curd", color: "bg-blue-50" },
  { name: "Choila", icon: "🍖", desc: "Spicy Grilled Meat", color: "bg-amber-50" },
  { name: "Gundruk", icon: "🥬", desc: "Fermented Veggie", color: "bg-lime-50" },
  { name: "Chatamari", icon: "🥞", desc: "Newari Crepe", color: "bg-violet-50" },
  { name: "Yomari", icon: "🥠", desc: "Sweet Dumpling", color: "bg-teal-50" },
];


const bestSellers = [
  { id: 1, name: "Buff Steam Momo (10 pcs)", price: 199, original: 280, rating: 4.9, orders: "45,678", img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=600&q=80", tag: "Trending Now", desc: "Juicy buffalo meat momos steamed to perfection" },
  { id: 2, name: "Chicken Choila Set", price: 399, original: 499, rating: 4.8, orders: "28,945", img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80", tag: "Spicy Favorite", desc: "Grilled chicken with spicy marinade and sides" },
  { id: 3, name: "Veg Thakali Thali", price: 599, original: 750, rating: 5.0, orders: "15,432", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80", tag: "Healthy Pick", desc: "Vegetarian platter with dal, rice, veggies" },
  { id: 4, name: "Dal Bhat Tarkari", price: 299, original: 399, rating: 4.7, orders: "52,189", img: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&q=80", tag: "Daily Essential", desc: "Classic Nepali meal with lentils and curry" },
  { id: 5, name: "Newari Bara Platter", price: 549, original: 699, rating: 4.9, orders: "10,567", img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80", tag: "Cultural Gem", desc: "Lentil patties with Newari accompaniments" },
  { id: 6, name: "Juju Dhau Bowl", price: 199, original: 249, rating: 5.0, orders: "18,901", img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80", tag: "Sweet Treat", desc: "Creamy king curd from Bhaktapur" },
  { id: 7, name: "Gundruk Achar Set", price: 149, original: 199, rating: 4.8, orders: "12,345", img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80", tag: "Vegan Choice", desc: "Fermented leafy greens pickle set" },
  { id: 8, name: "Sel Roti with Tea", price: 199, original: 280, rating: 4.8, orders: "22,789", img: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&q=80", tag: "Breakfast Hit", desc: "Crispy rice doughnut with hot tea" },
];

const flashOffers = [
  { title: "60% OFF New Users", code: "NEPAL60", timeLeft: "01:59:59", discount: "60%", badge: "WELCOME" },
  { title: "Buy 2 Get 1 Free Thali", code: "THALI321", timeLeft: "04:32:45", discount: "B2G1", badge: "FAMILY" },
  { title: "Free Delivery All Day", code: "FREERIDE", timeLeft: "Ends Tonight", discount: "0 Delivery", badge: "UNLIMITED" },
  { title: "Flash Momo Deal", code: "MOMOFLASH", timeLeft: "00:45:30", discount: "40%", badge: "QUICK" },
];

const customerReviews = [
  { id: 1, name: "Sita Magar", location: "Thamel", avatar: "https://i.pravatar.cc/150?img=68", rating: 5, text: "The momo was so juicy and arrived super hot. Best delivery experience in Kathmandu!", time: "1 day ago" },
  { id: 2, name: "Hari Bahadur", location: "Lalitpur", avatar: "https://i.pravatar.cc/150?img=5", rating: 5, text: "Authentic Thakali thali, felt like home. Huge portions and quick delivery.", time: "4 days ago" },
  { id: 3, name: "Maya Tamang", location: "Bhaktapur", avatar: "https://i.pravatar.cc/150?img=12", rating: 4.5, text: "Live tracking is amazing. Juju Dhau was creamy and perfect.", time: "2 days ago" },
  { id: 4, name: "Rajesh Shakya", location: "Pokhara", avatar: "https://i.pravatar.cc/150?img=3", rating: 5, text: "Newari set was spot on. Got extra chiura as bonus!", time: "6 days ago" },
  { id: 5, name: "Laxmi Gurung", location: "Boudha", avatar: "https://i.pravatar.cc/150?img=48", rating: 4.9, text: "Sel Roti reminded me of Tihar. Fast and friendly service.", time: "3 days ago" },
];

const topRestaurants = [
  { name: "Himalayan Momo House", time: "15-20 min", rating: 4.9, freeDelivery: true, img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80", distance: "0.8 km", desc: "Specializing in various momo varieties" },
  { name: "Annapurna Thakali Bhancha", time: "20-28 min", rating: 4.8, freeDelivery: true, img: "https://images.unsplash.com/photo-1517248135467-2c7ed3ab7229?w=600&q=80", distance: "2.1 km", desc: "Authentic Thakali cuisine from the mountains" },
  { name: "Bhaktapur Juju Dhau Palace", time: "25-35 min", rating: 4.9, freeDelivery: false, img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80", distance: "3.9 km", desc: "Famous for creamy Juju Dhau yogurt" },
  { name: "Newa Heritage Kitchen", time: "18-25 min", rating: 4.7, freeDelivery: true, img: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&q=80", distance: "1.5 km", desc: "Traditional Newari dishes with a modern twist" },
];

// ====================== LOGIN / SIGNUP MODAL ======================
function AuthModal({ isOpen, onClose, onSuccess }) {
  const { login, register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (mode === 'signup' && form.password !== form.confirm) {
      return setError("Passwords do not match");
    }
    setLoading(true);
    try {
      let result;
      if (mode === 'login') {
        result = await login(form.email, form.password);
      } else {
        result = await register(form.name, form.email, form.password, 'customer');
      }
      if (!result.success) {
        setError(result.message || 'Authentication failed');
        setLoading(false);
        return;
      }
      setSuccess(true);
      setTimeout(() => {
        onClose();
        if (onSuccess) onSuccess();
        const storedUser = JSON.parse(localStorage.getItem('userInfo') || '{}');
        if (storedUser.role === 'admin') navigate('/admin-dashboard');
        else navigate('/dashboard');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Authentication failed');
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)' }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ scale: 0.85, opacity: 0, y: 40 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.85, opacity: 0, y: 40 }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden"
        >
          {/* Top gradient banner */}
          <div className="h-2 bg-gradient-to-r from-emerald-500 via-green-400 to-teal-500" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition"
          >
            <X size={16} className="text-gray-600" />
          </button>

          <div className="p-8">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-6">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-green-400 flex items-center justify-center text-white font-bold text-lg">
                OK
              </div>
              <span className="text-xl font-extrabold bg-gradient-to-r from-emerald-600 to-green-500 bg-clip-text text-transparent">
                Online Khaja
              </span>
            </div>

            {/* Mode Toggle */}
            <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
              {['login', 'signup'].map(m => (
                <button
                  key={m}
                  onClick={() => { setMode(m); setSuccess(false); setError(''); }}
                  className={`flex-1 py-2.5 rounded-lg font-semibold text-sm transition-all ${mode === m
                    ? 'bg-white shadow text-emerald-600'
                    : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                  {m === 'login' ? '🔑 Sign In' : '✨ Create Account'}
                </button>
              ))}
            </div>

            {error && <div className="text-red-500 text-sm mb-4 text-center">{error}</div>}

            {success ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center py-8 gap-3"
              >
                <CheckCircle size={56} className="text-emerald-500" />
                <p className="text-xl font-bold text-gray-800">
                  {mode === 'login' ? 'Welcome back!' : 'Account created!'}
                </p>
                <p className="text-gray-500 text-sm">Redirecting you to the menu…</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'signup' && (
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Full Name"
                      required
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition"
                    />
                  </div>
                )}

                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition"
                  />
                </div>

                {mode === 'signup' && (
                  <div className="relative">
                    <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={form.phone}
                      onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition"
                    />
                  </div>
                )}

                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    required
                    value={form.password}
                    onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                    className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(p => !p)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>

                {mode === 'signup' && (
                  <div className="relative">
                    <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type={showConfirm ? 'text' : 'password'}
                      placeholder="Confirm Password"
                      required
                      value={form.confirm}
                      onChange={e => setForm(f => ({ ...f, confirm: e.target.value }))}
                      className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(p => !p)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                )}

                {mode === 'login' && (
                  <div className="flex justify-end">
                    <button type="button" className="text-xs text-emerald-600 hover:underline">
                      Forgot Password?
                    </button>
                  </div>
                )}

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-gradient-to-r from-emerald-600 to-green-500 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all text-sm disabled:opacity-50"
                >
                  {loading ? 'Please wait…' : mode === 'login' ? 'Sign In →' : 'Create Account →'}
                </motion.button>

                {/* Social login divider */}
                <div className="flex items-center gap-3 my-2">
                  <div className="flex-1 h-px bg-gray-100" />
                  <span className="text-xs text-gray-400">or continue with</span>
                  <div className="flex-1 h-px bg-gray-100" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {['🇬 Google', '📘 Facebook'].map(provider => (
                    <button
                      key={provider}
                      type="button"
                      className="py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
                    >
                      {provider}
                    </button>
                  ))}
                </div>

                {mode === 'signup' && (
                  <p className="text-center text-xs text-gray-400 mt-2">
                    By creating an account, you agree to our{' '}
                    <span className="text-emerald-600 underline cursor-pointer">Terms of Service</span>
                  </p>
                )}
              </form>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ====================== MAIN HOME PAGE ======================
export default function Home() {
  const { user, logout } = useContext(AuthContext);
  const { cart, addToCart: globalAddToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const isLoggedIn = !!user;
  const cartCount = cart.reduce((total, item) => total + (item.quantity || 1), 0);

  const [currentReview, setCurrentReview] = useState(0);
  const [flashSeconds, setFlashSeconds] = useState(3600 * 2 + 1800);
  const [addedItem, setAddedItem] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);

  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 1000], [0, -200]);
  const heroScale = useTransform(scrollY, [0, 500], [1, 1.2]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0.3]);
  const rotate = useTransform(scrollY, [0, 800], [0, 5]);

  useEffect(() => {
    const timer = setInterval(() => setFlashSeconds(prev => Math.max(0, prev - 1)), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReview(prev => (prev + 1) % customerReviews.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
    const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  const addToCartAction = (item) => {
    setAddedItem(item.name);
    // Add dummy item to real cart context (using restaurant 1 as default)
    globalAddToCart({ id: item.id, name: item.name, price: item.price, restaurant_id: 1 }, 1);
    setTimeout(() => setAddedItem(null), 3000);
  };

  const nextReview = () => setCurrentReview(p => (p + 1) % customerReviews.length);
  const prevReview = () => setCurrentReview(p => (p - 1 + customerReviews.length) % customerReviews.length);

  const handleLoginSuccess = () => {
    setAuthOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/50 via-white to-emerald-50/50 text-gray-900 font-sans relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/asanoha-400px.png')] opacity-5 pointer-events-none" />

      {/* ====================== AUTH MODAL ====================== */}
      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onSuccess={handleLoginSuccess}
      />


      {/* ====================== HERO ====================== */}
      <section className="relative min-h-screen bg-gray-900 flex items-center pb-20 lg:pb-32 overflow-hidden">
        {/* Background Layer */}
        <motion.div style={{ y: parallaxY, scale: heroScale }} className="absolute inset-0 z-0 bg-gray-900">
          <img src={heroBg} alt="Nepali food" className="w-full h-full object-cover brightness-50 contrast-125 opacity-60" onError={(e) => { e.target.src = fallbackImg; }} />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
        </motion.div>

        {/* Animated Background Blobs */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/30 rounded-full blur-[120px] mix-blend-screen pointer-events-none z-0" 
        />
        <motion.div 
          animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-green-500/20 rounded-full blur-[150px] mix-blend-screen pointer-events-none z-0" 
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.15, delayChildren: 0.2 }
                }
              }}
              className="lg:col-span-7 space-y-8 mt-[2cm]"
            >
              {/* Badge */}
              <motion.div 
                variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-orange-500/90 to-amber-500/90 backdrop-blur-lg rounded-full border border-orange-300/50 shadow-[0_0_40px_rgba(249,115,22,0.8)]"
              >
                <div className="flex bg-white/20 p-2 rounded-full shadow-inner animate-pulse ring-1 ring-white/50">
                  <Zap className="w-5 h-5 text-yellow-100" />
                </div>
                <span className="text-base sm:text-lg font-extrabold text-white tracking-wider uppercase drop-shadow-lg">Hot • 25 Min • Valley Wide</span>
              </motion.div>

              {/* Title */}
              <motion.h1 
                variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="text-5xl sm:text-7xl lg:text-[5.5rem] font-black leading-[1.1] text-white drop-shadow-2xl"
              >
                स्वादिष्ट नेपाली खाजा
                <span className="block mt-2 bg-gradient-to-r from-emerald-400 via-green-300 to-teal-200 bg-clip-text text-transparent pb-2">
                  घरमै डेलिभरी
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p 
                variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
                className="text-xl sm:text-2xl text-gray-300 max-w-2xl font-medium leading-relaxed"
              >
                Momo, Thakali, Newari, Sel, Juju Dhau — fresh and hot, at your door in 25 mins!
              </motion.p>

              {/* Search Bar */}
              <motion.div 
                variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 }, hover: { scale: 1.02 } }}
                whileHover="hover"
                className="relative max-w-2xl group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-green-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-500" />
                <div className="relative flex items-center bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden shadow-2xl focus-within:ring-2 focus-within:ring-emerald-400/50 transition-all">
                  <Search className="w-6 h-6 text-gray-300 ml-6" />
                  <input 
                    type="text" 
                    placeholder="Search food... (e.g., Momo, Thakali)" 
                    className="w-full px-4 py-5 bg-transparent text-white text-lg placeholder-gray-400 focus:outline-none" 
                  />
                  <button className="hidden sm:block mr-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl transition-colors shadow-lg shadow-emerald-500/30">
                    Search
                  </button>
                </div>
              </motion.div>

              {/* Action Buttons */}
              <motion.div 
                variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
                className="flex flex-col sm:flex-row gap-5 pt-4"
              >
                <Link to="/restaurants" className="relative group overflow-hidden flex items-center justify-center gap-3 px-8 py-4 bg-emerald-500 text-white font-bold text-lg rounded-2xl shadow-[0_0_40px_rgba(16,185,129,0.4)] hover:shadow-[0_0_60px_rgba(16,185,129,0.6)] transition-all">
                  <motion.span 
                    animate={{ x: ['-200%', '200%'] }} 
                    transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }} 
                    className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12" 
                  />
                  <span className="relative z-10">Order Now</span>
                  <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/login" className="group flex items-center justify-center gap-3 px-8 py-4 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 hover:border-white/30 text-white font-bold text-lg rounded-2xl transition-all">
                  <User className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" /> 
                  Sign In Free
                </Link>
              </motion.div>

              {/* Stats/Badges */}
              <motion.div 
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                className="flex flex-wrap items-center gap-8 pt-6 border-t border-white/10 text-gray-300 font-medium"
              >
                {[ 
                  { icon: Truck, text: '25 Min Delivery' }, 
                  { icon: Leaf, text: 'Fresh Ingredients' }, 
                  { icon: Heart, text: 'Authentic Nepali Taste' } 
                ].map((stat, idx) => (
                  <motion.div key={idx} whileHover={{ scale: 1.05, color: '#fff' }} className="flex items-center gap-2.5 cursor-pointer transition-colors">
                    <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                      <stat.icon className="w-5 h-5 text-emerald-400" />
                    </div>
                    <span>{stat.text}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Content - 3D/Floating Gallery */}
            <div className="hidden lg:block lg:col-span-5 relative h-[600px] xl:h-[700px]">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                className="absolute inset-0 flex items-center justify-center perspective-[1200px]"
              >
                {/* Center Main Image */}
                <motion.div 
                  animate={{ y: [-15, 15, -15], rotateZ: [0, 2, -2, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute z-30 w-72 h-72 xl:w-80 xl:h-80 rounded-[2.5rem] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.6)] border-[6px] border-white/20 backdrop-blur-md"
                  style={{ transformStyle: 'preserve-3d', transform: 'translateZ(50px)' }}
                >
                  <img src={floatingElements[0].src} alt={floatingElements[0].alt} className="w-full h-full object-cover scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <div className="bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full w-fit mb-2 shadow-lg">Featured</div>
                    <span className="text-white font-black text-2xl drop-shadow-lg">{floatingElements[0].alt}</span>
                  </div>
                </motion.div>

                {/* Orbiting Elements */}
                {floatingElements.slice(1).map((el, i) => {
                  const angle = (i / (floatingElements.length - 1)) * Math.PI * 2;
                  const radius = 240; 
                  return (
                    <motion.div
                      key={i}
                      className="absolute z-20 rounded-2xl overflow-hidden shadow-[0_15px_35px_rgba(0,0,0,0.4)] border-4 border-white/10 bg-gray-900"
                      style={{ 
                        width: 130 + (i%2)*20, 
                        height: 130 + (i%2)*20,
                      }}
                      animate={{ 
                        x: [
                          Math.cos(angle) * radius, 
                          Math.cos(angle + Math.PI/2) * radius, 
                          Math.cos(angle + Math.PI) * radius,
                          Math.cos(angle + Math.PI*1.5) * radius,
                          Math.cos(angle + Math.PI*2) * radius
                        ],
                        y: [
                          Math.sin(angle) * radius * 0.8, 
                          Math.sin(angle + Math.PI/2) * radius * 0.8, 
                          Math.sin(angle + Math.PI) * radius * 0.8,
                          Math.sin(angle + Math.PI*1.5) * radius * 0.8,
                          Math.sin(angle + Math.PI*2) * radius * 0.8
                        ],
                        zIndex: [
                          Math.sin(angle) > 0 ? 40 : 10,
                          Math.sin(angle + Math.PI/2) > 0 ? 40 : 10,
                          Math.sin(angle + Math.PI) > 0 ? 40 : 10,
                          Math.sin(angle + Math.PI*1.5) > 0 ? 40 : 10,
                          Math.sin(angle + Math.PI*2) > 0 ? 40 : 10,
                        ],
                        scale: [
                          Math.sin(angle) > 0 ? 1.1 : 0.9,
                          Math.sin(angle + Math.PI/2) > 0 ? 1.1 : 0.9,
                          Math.sin(angle + Math.PI) > 0 ? 1.1 : 0.9,
                          Math.sin(angle + Math.PI*1.5) > 0 ? 1.1 : 0.9,
                          Math.sin(angle + Math.PI*2) > 0 ? 1.1 : 0.9,
                        ]
                      }}
                      transition={{ 
                        duration: 30, 
                        repeat: Infinity, 
                        ease: "linear",
                      }}
                    >
                      <img src={el.src} alt={el.alt} className="w-full h-full object-cover opacity-80 hover:opacity-100 hover:scale-110 transition-all duration-500" />
                    </motion.div>
                  )
                })}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================== FLASH SALE ====================== */}
      <section className="py-24 bg-gradient-to-br from-orange-100/50 to-yellow-100/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_50%,rgba(255,255,255,0.5)_100%)] opacity-30 animate-pulse" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col md:flex-row items-center justify-between mb-12">
            <div>
              <h2 className="text-5xl sm:text-6xl font-black text-gray-900 mb-2">Flash Deals</h2>
              <p className="text-xl text-gray-600">Grab before they vanish! Limited time offers with big savings.</p>
            </div>
            <div className="flex items-center gap-4 text-3xl font-bold text-orange-600 mt-4 md:mt-0">
              <Clock className="w-8 h-8" />
              {formatTime(flashSeconds)}
            </div>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {flashOffers.map((offer, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1, type: "spring" }} whileHover={{ scale: 1.05 }} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-orange-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-orange-500 text-white px-4 py-1 rounded-bl-2xl font-bold">{offer.badge}</div>
                <h3 className="text-2xl font-bold mb-3">{offer.title}</h3>
                <div className="text-4xl font-black text-orange-600 mb-4">{offer.discount}</div>
                <div className="text-lg text-gray-600 mb-2">Code: <span className="font-bold">{offer.code}</span></div>
                <div className="text-base text-gray-500">Expires: <span className="font-bold text-orange-600">{offer.timeLeft}</span></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================== CATEGORIES ====================== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-5xl sm:text-6xl font-black text-center mb-4">Discover Categories</motion.h2>
          <p className="text-center text-gray-500 text-lg mb-14">Explore Nepal's most beloved cuisines — tap to browse</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
            {categories.map((cat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05, duration: 0.4 }} whileHover={{ scale: 1.08, y: -6 }} className={`${cat.color} rounded-2xl p-6 flex flex-col items-center text-center shadow-md hover:shadow-xl cursor-pointer border border-gray-100/60 transition-shadow`}>
                <div className="text-5xl mb-3">{cat.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{cat.name}</h3>
                <p className="text-sm text-gray-500">{cat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================== BEST SELLERS ====================== */}
      <section className="py-24 bg-gradient-to-br from-emerald-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-5xl sm:text-6xl font-black text-center mb-16">Top Picks Near You</motion.h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {bestSellers.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} whileHover={{ y: -10, rotate: 2 }} className="bg-white rounded-2xl shadow-md overflow-hidden group">
                <div className="relative h-48">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" loading="lazy" onError={(e) => { e.target.src = fallbackImg; }} />
                  <div className="absolute top-2 left-2 bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium">{item.tag}</div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 line-clamp-1">{item.name}</h3>
                  <p className="text-base text-gray-600 mb-3">{item.desc}</p>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex">{Array(5).fill(0).map((_, idx) => <Star key={idx} size={18} fill={idx < Math.floor(item.rating) ? "#FBBF24" : "none"} stroke="#FBBF24" />)}</div>
                    <span className="text-xs text-gray-500">({item.orders})</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-black text-emerald-600">रु {item.price}</span>
                      <span className="text-sm line-through text-gray-400 ml-2">रु {item.original}</span>
                    </div>
                    <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => addToCartAction(item)} className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium">Add</motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================== TOP RESTAURANTS ====================== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-5xl sm:text-6xl font-black text-center mb-16">Popular Spots</motion.h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {topRestaurants.map((r, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} whileHover={{ scale: 1.05, y: -5 }} className="bg-white rounded-2xl shadow-md overflow-hidden">
                <div className="relative h-48">
                  <img src={r.img} alt={r.name} className="w-full h-full object-cover" loading="lazy" onError={(e) => { e.target.src = fallbackImg; }} />
                  {r.freeDelivery && (<div className="absolute bottom-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full text-sm flex items-center gap-1"><Truck size={16} /> Free</div>)}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{r.name}</h3>
                  <p className="text-base text-gray-600 mb-3">{r.desc}</p>
                  <div className="flex items-center justify-between text-base">
                    <div className="flex items-center gap-2 text-emerald-600"><Clock size={18} /> {r.time}</div>
                    <div className="flex items-center gap-1"><Star size={18} fill="currentColor" className="text-yellow-400" /> {r.rating}</div>
                  </div>
                  <p className="text-gray-500 mt-2 text-sm">{r.distance}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================== WHY CHOOSE US ====================== */}
      <section className="py-24 bg-gradient-to-br from-white to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-5xl sm:text-6xl font-black text-center mb-16">Why Us?</motion.h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Truck, title: "Swift Delivery", desc: "Under 25 mins or free, with real-time tracking", color: "emerald" },
              { icon: ShieldCheck, title: "Quality Assured", desc: "Hygiene certified kitchens and fresh ingredients", color: "blue" },
              { icon: CreditCard, title: "Easy Pay", desc: "Multiple options including cash, cards, e-wallets", color: "purple" },
              { icon: Users, title: "Support", desc: "Round the clock customer service for any queries", color: "orange" },
            ].map((feature, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.2, type: "spring" }} whileHover={{ y: -10 }} className="text-center p-6 bg-white rounded-2xl shadow-md">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-50 flex items-center justify-center">
                  <feature.icon size={40} className="text-emerald-500" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-base text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================== CUSTOMER REVIEWS ====================== */}
      <section className="py-24 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-5xl sm:text-6xl font-black text-center mb-16">Voices of Satisfaction</motion.h2>
          <div className="relative h-80 md:h-96">
            <AnimatePresence>
              {customerReviews.map((review, idx) => idx === currentReview && (
                <motion.div key={review.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.5 }} className="absolute inset-0 bg-white rounded-2xl p-8 flex flex-col items-center justify-center shadow-lg">
                  <img src={review.avatar} alt={review.name} className="w-20 h-20 rounded-full mb-6 ring-4 ring-emerald-200" />
                  <p className="text-xl italic text-gray-800 max-w-2xl text-center mb-6">"{review.text}"</p>
                  <div className="flex mb-2">{Array(5).fill(0).map((_, s) => <Star key={s} size={20} fill={s < Math.floor(review.rating) ? "#FBBF24" : "none"} stroke="#FBBF24" />)}</div>
                  <div className="font-bold text-lg">{review.name} • {review.location}</div>
                  <div className="text-gray-500 text-sm">{review.time}</div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <div className="flex justify-center gap-4 mt-8">
            <button onClick={prevReview} className="p-3 bg-white rounded-full shadow-md hover:bg-emerald-100 transition"><ChevronLeft size={24} /></button>
            <button onClick={nextReview} className="p-3 bg-white rounded-full shadow-md hover:bg-emerald-100 transition"><ChevronRight size={24} /></button>
          </div>
        </div>
      </section>

      {/* ====================== FINAL CTA ====================== */}
      <section className="py-32 bg-gradient-to-br from-emerald-50 to-green-50 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/food.png')] opacity-[0.04] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center gap-2 px-5 py-2 bg-emerald-100 border border-emerald-200 rounded-full mb-6">
            <span className="text-emerald-700 text-sm font-bold uppercase tracking-wider">🔥 Limited Offer</span>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="text-5xl sm:text-7xl font-black mb-6">
            <span className="bg-gradient-to-r from-emerald-600 to-green-500 bg-clip-text text-transparent">Craving Now?</span>
          </motion.h2>
          <p className="text-xl sm:text-2xl text-gray-600 mb-12 max-w-2xl mx-auto">Get authentic Nepali flavors delivered hot and fast! Order now and experience the difference.</p>
          <Link to="/restaurants">
            <motion.button animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }} className="px-14 py-5 bg-gradient-to-r from-emerald-600 to-green-500 text-white text-2xl font-black rounded-2xl shadow-xl hover:shadow-2xl hover:shadow-emerald-200 cursor-pointer transition-shadow">
              Order Today
            </motion.button>
          </Link>
          <p className="mt-8 text-lg text-gray-500">New users: <span className="font-bold text-emerald-600">50% off</span> + <span className="font-bold text-emerald-600">free delivery</span> on first order</p>
        </div>
      </section>



      {/* Added Item Toast */}
      <AnimatePresence>
        {addedItem && (
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -50 }} className="fixed bottom-20 right-6 bg-emerald-600 text-white px-6 py-4 rounded-xl shadow-xl z-50 flex items-center gap-3">
            <CheckCircle size={18} />
            <span><strong>{addedItem}</strong> added to cart!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}