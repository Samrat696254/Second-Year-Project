import { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Leaf, Star, Plus, CheckCircle, 
  UtensilsCrossed, Flame, ShoppingCart, Filter,
  ChefHat, Sparkles
} from 'lucide-react';
import CartContext from '../../context/CartContext';
import { menuData, PHOTOS, FALLBACK } from '../public/Menu'; // Reuse the data and photos

const CustomerMenu = () => {
  const { cart, addToCart: globalAddToCart, setIsCartOpen } = useContext(CartContext);
  const [activeCat, setActiveCat] = useState('momo');
  const [search, setSearch] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [justAdded, setJustAdded] = useState(null);

  const cat = menuData.find(c => c.id === activeCat);

  const addToCart = (item) => {
    setJustAdded(item.name);
    // Use item.name as ID since hardcoded data doesn't have unique IDs
    globalAddToCart({ id: item.name, name: item.name, price: item.price, restaurant_id: 1 }, 1);
    setIsCartOpen(true);
    setTimeout(() => setJustAdded(null), 2000);
  };

  const filtered = (() => {
    let items = search.trim() 
      ? menuData.flatMap(c => c.items.map(i => ({ ...i, catGradient: c.gradient, catId: c.id })))
      : (cat?.items || []);

    return items.filter(item => 
      (!vegOnly || item.isVeg) && 
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  })();

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      
      {/* ─── HEADER SECTION ─── */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white p-8 rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-3xl -mr-32 -mt-32 opacity-50" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase tracking-widest rounded-full mb-3">
            <Sparkles size={12} /> Today's Selection
          </div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Explore Our Menu</h1>
          <p className="text-gray-500 font-medium mt-1 italic">Authentic Nepali delicacies prepared fresh for you.</p>
        </div>

        <div className="relative z-10 flex flex-wrap gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:flex-none min-w-[200px]">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search dishes..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold focus:outline-none focus:border-emerald-500 focus:bg-white transition-all"
            />
          </div>
          <button 
            onClick={() => setVegOnly(!vegOnly)}
            className={`flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-black uppercase tracking-widest transition-all ${
              vegOnly ? 'bg-green-600 text-white shadow-lg shadow-green-500/20' : 'bg-gray-50 text-gray-500 border border-gray-100 hover:bg-gray-100'
            }`}
          >
            <Leaf size={16} /> Veg Only
          </button>
        </div>
      </div>

      {/* ─── CATEGORY TABS ─── */}
      <div className="flex overflow-x-auto gap-3 pb-4 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
        {menuData.map(c => (
          <button
            key={c.id}
            onClick={() => { setActiveCat(c.id); setSearch(''); }}
            className={`flex items-center gap-3 px-6 py-3.5 rounded-2xl whitespace-nowrap transition-all duration-300 font-black uppercase tracking-widest text-[11px] ${
              activeCat === c.id 
                ? `bg-gradient-to-r ${c.gradient} text-white shadow-xl shadow-gray-200` 
                : 'bg-white text-gray-400 border border-gray-100 hover:border-emerald-200 hover:text-emerald-600'
            }`}
          >
            <span className="text-lg">{c.emoji}</span>
            {c.title}
          </button>
        ))}
      </div>

      {/* ─── DISHES GRID ─── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((item, idx) => (
            <motion.div
              layout
              key={item.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: idx * 0.05 }}
              className="group bg-white rounded-[2rem] overflow-hidden shadow-lg shadow-gray-200/50 border border-gray-100 hover:border-emerald-200 transition-all duration-300 flex flex-col"
            >
              {/* Photo Area */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={PHOTOS[item.name] || FALLBACK} 
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                {item.popular && (
                  <div className="absolute top-3 right-3 bg-amber-500 text-white text-[10px] font-black px-3 py-1 rounded-full shadow-lg flex items-center gap-1 uppercase tracking-tighter">
                    <Flame size={12} fill="white" /> Popular
                  </div>
                )}
                
                <div className={`absolute bottom-3 left-3 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest text-white backdrop-blur-md ${item.isVeg ? 'bg-green-500/80' : 'bg-red-500/80'}`}>
                  {item.isVeg ? 'Veg' : 'Non-Veg'}
                </div>
              </div>

              {/* Content Area */}
              <div className="p-6 flex flex-col flex-1 space-y-4">
                <div className="flex justify-between items-start gap-4">
                  <h3 className="font-black text-gray-900 leading-tight group-hover:text-emerald-600 transition-colors uppercase text-sm tracking-tight">{item.name}</h3>
                  <div className="flex items-center gap-1 px-2 py-0.5 bg-amber-50 rounded-lg shrink-0">
                    <Star size={10} className="fill-amber-400 text-amber-400" />
                    <span className="text-[10px] font-black text-amber-700">{item.rating}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-auto">
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">Price</p>
                    <p className="text-xl font-black text-emerald-600">रु {item.price}</p>
                  </div>
                  <button 
                    onClick={() => addToCart(item)}
                    className={`p-3 rounded-xl shadow-lg transition-all active:scale-90 ${
                      justAdded === item.name 
                        ? 'bg-green-500 text-white scale-110' 
                        : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-500/20'
                    }`}
                  >
                    {justAdded === item.name ? <CheckCircle size={20} /> : <Plus size={20} />}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <div className="bg-white rounded-[2.5rem] p-20 text-center border-2 border-dashed border-gray-100 shadow-sm">
          <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8">
            <UtensilsCrossed size={40} className="text-gray-300" />
          </div>
          <h3 className="text-2xl font-black text-gray-900 mb-2">No dishes found</h3>
          <p className="text-gray-500 font-medium">Try adjusting your search or category filters.</p>
        </div>
      )}

      {/* ─── TOAST ─── */}
      <AnimatePresence>
        {justAdded && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-10 right-10 z-[100] bg-emerald-950 text-white px-8 py-4 rounded-[1.5rem] shadow-2xl flex items-center gap-4 border border-emerald-800"
          >
            <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center">
              <ShoppingCart size={20} />
            </div>
            <div>
              <p className="font-black text-sm">{justAdded}</p>
              <p className="text-xs text-emerald-400 font-medium">Added to your feast!</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default CustomerMenu;
