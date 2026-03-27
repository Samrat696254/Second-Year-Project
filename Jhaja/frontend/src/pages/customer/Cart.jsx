import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CartContext from '../../context/CartContext';
import AuthContext from '../../context/AuthContext';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ArrowLeft, ShieldCheck, Truck, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PHOTOS, FALLBACK } from '../public/Menu';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, getCartTotal } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const subtotal = getCartTotal();
  const deliveryFee = subtotal > 0 ? 50 : 0;
  const tax = subtotal * 0.13; // 13% VAT
  const total = subtotal + deliveryFee + tax;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-[#fafaf8] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/food.png')] opacity-[0.03] pointer-events-none" />
        <motion.div 
          initial={{ y: 20, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }} 
          className="text-center relative z-10"
        >
          <div className="w-32 h-32 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
            <ShoppingBag size={56} strokeWidth={1.5} />
          </div>
          <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: 'Georgia, serif' }}>Your cart is empty</h2>
          <p className="text-gray-500 mb-10 max-w-sm mx-auto text-lg">Looks like you haven't added any of Nepal's finest delicacies yet.</p>
          <Link to="/menu" className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-600 to-green-500 text-white px-10 py-4 rounded-2xl font-black shadow-xl hover:shadow-emerald-500/20 transition-all hover:-translate-y-1">
            Explore Menu <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-[#FDFCFB] p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <button 
              onClick={() => navigate('/menu')} 
              className="group inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-emerald-100 text-emerald-600 font-black rounded-xl mb-6 shadow-sm hover:bg-emerald-50 hover:border-emerald-200 transition-all hover:-translate-x-1"
            >
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> 
              Back to Menu
            </button>
            <h1 className="text-5xl font-black text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>
              Your Cart <span className="text-emerald-500 ml-2">({cart.length})</span>
            </h1>
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-500 font-medium bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-100">
            <span className="flex items-center gap-2"><Clock size={16} className="text-emerald-500" /> 25-35 min</span>
            <span className="flex items-center gap-2"><Truck size={16} className="text-emerald-500" /> Standard Delivery</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-10 items-start">
          {/* Main Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence mode="popLayout">
              {cart.map((item, i) => (
                <motion.div
                  key={item.menu_item_id || item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.05 }}
                  className="group bg-white rounded-3xl p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-6 shadow-sm border border-gray-100 hover:shadow-md transition-all"
                >
                  {/* Image */}
                  <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-2xl overflow-hidden flex-shrink-0 shadow-md">
                    <img 
                      src={PHOTOS[item.name] || FALLBACK} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-xl font-black text-gray-900 mb-1">{item.name}</h3>
                    <p className="text-gray-400 text-sm mb-4">Authentic Nepali Taste</p>
                    <div className="flex items-center justify-center sm:justify-start gap-4">
                      <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-100">
                        <button 
                          onClick={() => updateQuantity(item.menu_item_id || item.id, item.quantity - 1)}
                          className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-white rounded-lg transition-all"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="w-10 text-center font-black text-gray-900">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.menu_item_id || item.id, item.quantity + 1)}
                          className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-white rounded-lg transition-all"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.menu_item_id || item.id)}
                        className="p-2.5 text-red-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                        title="Remove Item"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-right flex flex-col items-center sm:items-end min-w-[120px]">
                    <p className="text-2xl font-black text-emerald-600">रु {(item.price * item.quantity).toFixed(0)}</p>
                    <p className="text-gray-400 text-xs mt-1 font-bold italic">रु {parseFloat(item.price).toFixed(0)} per unit</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Right Sidebar - Summary */}
          <div className="lg:sticky lg:top-24 space-y-6">
            <div className="bg-white rounded-[32px] p-8 shadow-xl border border-gray-100">
              <h2 className="text-2xl font-black text-gray-900 mb-8">Order Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-500 font-medium">
                  <span>Subtotal</span>
                  <span className="text-gray-900">रु {subtotal.toFixed(0)}</span>
                </div>
                <div className="flex justify-between text-gray-500 font-medium">
                  <span>Delivery Fee</span>
                  <span className="text-emerald-600 font-bold">{deliveryFee > 0 ? `रु ${deliveryFee}` : 'FREE'}</span>
                </div>
                <div className="flex justify-between text-gray-500 font-medium">
                  <span>Taxes (13% VAT)</span>
                  <span className="text-gray-900">रु {tax.toFixed(0)}</span>
                </div>
              </div>

              <div className="bg-emerald-50 rounded-2xl p-6 mb-8 border border-emerald-100">
                <div className="flex justify-between items-center">
                  <span className="text-emerald-900 font-bold uppercase tracking-wider text-xs">Total Amount</span>
                  <span className="text-3xl font-black text-emerald-600">रु {total.toFixed(0)}</span>
                </div>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02, boxShadow: '0 20px 40px rgba(16, 185, 129, 0.2)' }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(user ? '/checkout' : '/login')}
                className="w-full bg-gradient-to-r from-emerald-600 to-green-500 text-white py-5 rounded-2xl font-black text-lg shadow-xl flex items-center justify-center gap-3 transition-all"
              >
                Checkout Now <ArrowRight size={22} />
              </motion.button>

              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-400 font-bold uppercase tracking-widest">
                <ShieldCheck size={14} className="text-emerald-400" /> Secure Checkout
              </div>
            </div>

            {/* Promo card */}
            <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden group">
              <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
              <div className="relative z-10">
                <h4 className="font-black text-lg mb-1">Got a Promo Code?</h4>
                <p className="text-white/70 text-sm mb-4">Enter it at the final step to save even more on your feast!</p>
                <div className="flex gap-2">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-black text-xs">!</div>
                  <span className="text-xs font-bold leading-tight opacity-90">Applies to total including delivery fees.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


export default Cart;
