import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getRestaurantById } from '../../services/restaurantService';
import CartContext from '../../context/CartContext';
import { Plus, ArrowLeft, Star, MapPin, Clock, CheckCircle, XCircle, UtensilsCrossed, ShoppingCart, Truck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { famousRestaurants } from './Restaurants';
import { menuData, ItemCard } from './Menu';

const menuFallbackImages = [
  'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80',
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80',
  'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80',
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80',
  'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400&q=80',
  'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=400&q=80',
];

const RestaurantDetail = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    getRestaurantById(id)
      .then((data) => { setRestaurant(data); setLoading(false); })
      .catch(() => {
        const localRestaurant = famousRestaurants.find(r => r.id === id);
        if (localRestaurant) {
          const mockMenu = menuData.flatMap(c => c.items.map((item, idx) => ({ ...item, id: `${c.id}-${idx}`, gradient: c.gradient })));
          setRestaurant({ ...localRestaurant, menu: mockMenu });
        }
        setLoading(false);
      });
  }, [id]);

  const handleAdd = (item) => {
    const result = addToCart(item, restaurant.id);
    setToast(result.error ? { msg: result.error, ok: false } : { msg: `${item.name} added!`, ok: true });
    setTimeout(() => setToast(null), 2500);
  };

  if (loading) return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-b from-emerald-50/50 via-white to-emerald-50/50">
      <div className="w-10 h-10 border-[3px] border-emerald-200 border-t-emerald-600 rounded-full animate-spin" />
    </div>
  );

  if (!restaurant) return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center gap-4 text-gray-500">
      <XCircle size={48} /> <p className="font-medium">Restaurant not found</p>
      <Link to="/restaurants" className="text-emerald-600 hover:underline text-sm">← Back to restaurants</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/50 via-white to-emerald-50/50 w-full pb-20">
      {/* Hero */}
      <div className="relative w-full h-[50vh] sm:h-[55vh]">
        <img
          src={restaurant.image_url || 'https://images.unsplash.com/photo-1517248135467-2c7ed3ab7229?w=1600&q=80'}
          alt={restaurant.name}
          className="absolute inset-0 w-full h-full object-cover brightness-75 contrast-105"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1517248135467-2c7ed3ab7229?w=1600&q=80'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/70" />

        <div className="absolute inset-0 max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between py-6">
          <Link to="/restaurants" className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm bg-white/10 backdrop-blur-lg px-4 py-2 rounded-full border border-white/20 w-fit transition">
            <ArrowLeft size={14} /> All Restaurants
          </Link>

          <div className="mb-2">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl sm:text-5xl font-black text-white mb-3 drop-shadow-xl">{restaurant.name}</motion.h1>
            <div className="flex flex-wrap items-center gap-3 text-white/80 text-sm">
              <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1"><Star size={12} fill="white" /> 4.8</span>
              <span className="flex items-center gap-1"><MapPin size={14} /> {restaurant.address}</span>
              <span className="flex items-center gap-1"><Clock size={14} /> 25-30 min</span>
              <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm flex items-center gap-1"><Truck size={14} /> Free Delivery</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Menu */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-2">
              <UtensilsCrossed size={22} className="text-emerald-500" /> Full Menu
            </h2>

            {(!restaurant.menu || restaurant.menu.length === 0) ? (
              <div className="text-center py-20 text-gray-400 bg-white rounded-2xl shadow-md">
                <UtensilsCrossed size={40} className="mx-auto mb-3 opacity-40" />
                <p className="font-medium">No items available yet</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {restaurant.menu.map((item) => (
                  <ItemCard
                    key={item.id || item.name}
                    item={item}
                    gradient={item.gradient || 'from-emerald-600 to-green-500'}
                    onAdd={handleAdd}
                    justAdded={toast?.ok && toast?.msg.includes(item.name) ? item.name : null}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-md p-6 lg:sticky lg:top-24">
              <h3 className="font-bold text-gray-900 mb-4 text-lg">About</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-6">{restaurant.description || 'Authentic local flavors prepared fresh daily by expert chefs.'}</p>
              <div className="space-y-3 text-sm">
                {[['Hours', '09:00 AM – 10:00 PM'], ['Min Order', 'रु 200'], ['Delivery Fee', 'Free 🎉']].map(([k, v]) => (
                  <div key={k} className="flex justify-between py-2.5 border-b border-emerald-50 last:border-0">
                    <span className="text-gray-400">{k}</span>
                    <span className="font-bold text-gray-700">{v}</span>
                  </div>
                ))}
              </div>

              <Link to="/cart" className="mt-6 w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-emerald-600 to-green-500 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition text-sm">
                <ShoppingCart size={16} /> View Cart
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }}
            className={`fixed bottom-6 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-6 px-6 py-3 rounded-xl shadow-2xl text-white text-sm font-medium flex items-center gap-2 z-50 ${toast.ok ? 'bg-emerald-600' : 'bg-red-500'}`}>
            {toast.ok ? <CheckCircle size={16} /> : <XCircle size={16} />} {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RestaurantDetail;
