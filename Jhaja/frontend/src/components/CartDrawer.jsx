import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import CartContext from '../context/CartContext';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PHOTOS, FALLBACK } from '../pages/public/Menu';
import Logo from './Logo';

const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen, cart, updateQuantity, removeFromCart, getCartTotal } = useContext(CartContext);
  const navigate = useNavigate();

  const total = getCartTotal();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-[#fafaf8] shadow-2xl z-[101] flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white text-gray-900">
              <Logo size="md" />
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors text-gray-400 hover:text-gray-900"
              >
                <X size={24} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-40 py-20">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                    <ShoppingBag size={42} className="text-gray-300" />
                  </div>
                  <p className="font-bold text-gray-400">Your cart is empty</p>
                  <button 
                    onClick={() => { setIsCartOpen(false); navigate('/menu'); }}
                    className="mt-4 text-emerald-600 font-bold text-sm hover:underline"
                  >
                    Start adding items
                  </button>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {cart.map((item) => (
                    <motion.div
                      key={item.menu_item_id || item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="bg-white rounded-2xl p-4 flex gap-4 border border-gray-100 shadow-sm group"
                    >
                      <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-gray-50 border border-gray-100">
                        <img 
                          src={PHOTOS[item.name] || FALLBACK} 
                          alt={item.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                        />
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <h4 className="font-black text-gray-900 truncate text-[15px] leading-tight">{item.name}</h4>
                          <p className="text-emerald-600 font-bold text-sm">रु {item.price}</p>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center bg-gray-50 rounded-lg border border-gray-100 p-0.5">
                            <button onClick={() => updateQuantity(item.menu_item_id || item.id, item.quantity - 1)} className="p-1 px-2 text-gray-400 hover:text-emerald-600 transition-colors"><Minus size={12} /></button>
                            <span className="w-6 text-center font-bold text-xs text-gray-900">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.menu_item_id || item.id, item.quantity + 1)} className="p-1 px-2 text-gray-400 hover:text-emerald-600 transition-colors"><Plus size={12} /></button>
                          </div>
                          <button onClick={() => removeFromCart(item.menu_item_id || item.id)} className="p-1.5 text-gray-300 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-6 bg-white border-t border-gray-100 shadow-[0_-10px_30px_rgba(0,0,0,0.03)] space-y-3">
                <div className="flex justify-between items-center px-1 mb-2">
                  <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Estimated Total</span>
                  <span className="text-2xl font-black text-gray-900">रु {total.toFixed(0)}</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => { setIsCartOpen(false); navigate('/cart'); }}
                    className="py-3.5 bg-gray-50 text-gray-600 rounded-xl font-bold text-sm hover:bg-gray-100 transition-all border border-gray-100"
                  >
                    View Cart
                  </button>
                  <button 
                    onClick={() => { setIsCartOpen(false); navigate('/checkout'); }}
                    className="py-3.5 bg-emerald-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-emerald-500/20 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
                  >
                    Checkout <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
