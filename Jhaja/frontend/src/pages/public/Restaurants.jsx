import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getRestaurants } from '../../services/restaurantService';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Clock, MapPin, Search, X, Store, Bike, BadgePercent, Truck, Flame, Heart, Award, Filter, ChevronDown } from 'lucide-react';

/* ─────────────────────────────────────────────
   20 FAMOUS NEPAL RESTAURANTS
───────────────────────────────────────────── */
export const famousRestaurants = [
  {
    id: 'f1', name: 'Bhojan Griha', address: 'Dillibazar, Kathmandu',
    description: 'Heritage Newari cuisine served in a beautifully restored 150-year-old brick house with traditional live music.',
    image_url: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=600&q=80',
    rating: 4.9, delivery_time: '30-40 min', cuisine: 'Newari', price: '$$$$', popular: true, freeDelivery: false,
  },
  {
    id: 'f2', name: 'Krishnarpan', address: 'Dwarika Hotel, Battisputali',
    description: 'Fine dining Nepali tasting menu with up to 22 courses. A world-renowned culinary experience inside Dwarika\'s Hotel.',
    image_url: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=600&q=80',
    rating: 5.0, delivery_time: '45-55 min', cuisine: 'Fine Dining', price: '$$$$', popular: true, freeDelivery: false,
  },
  {
    id: 'f3', name: 'Himalayan Momo House', address: 'Thamel, Kathmandu',
    description: 'The legendary momo destination — 15+ varieties of steamed, fried, jhol & kothey momos since 1998.',
    image_url: 'https://images.unsplash.com/photo-1525610553991-2bede1a236e2?w=600&q=80',
    rating: 4.8, delivery_time: '15-20 min', cuisine: 'Momos', price: '$', popular: true, freeDelivery: true,
  },
  {
    id: 'f4', name: 'Thakali Kitchen', address: 'New Road, Kathmandu',
    description: 'Authentic Thakali thali sets from the Mustang region. Dal, bhat, tarkari, achar & ghee — served with love.',
    image_url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80',
    rating: 4.7, delivery_time: '20-28 min', cuisine: 'Thakali', price: '$$', popular: false, freeDelivery: true,
  },
  {
    id: 'f5', name: 'Newari Bhoj', address: 'Kirtipur, Kathmandu',
    description: 'Iconic Kirtipur restaurant serving Newari feast — samay baji, choila, chatamari, aila & more on traditional plates.',
    image_url: 'https://images.unsplash.com/photo-1590846406792-0adc7f928f1d?w=600&q=80',
    rating: 4.9, delivery_time: '25-35 min', cuisine: 'Newari', price: '$$', popular: true, freeDelivery: false,
  },
  {
    id: 'f6', name: 'Roadhouse Café', address: 'Jhamsikhel, Lalitpur',
    description: 'Wood-fired pizza & craft beer in a rustic industrial setting. A Patan favorite for over 15 years.',
    image_url: 'https://images.unsplash.com/photo-1517248135467-2c7ed3ab7229?w=600&q=80',
    rating: 4.6, delivery_time: '25-35 min', cuisine: 'Pizza & Western', price: '$$$', popular: false, freeDelivery: true,
  },
  {
    id: 'f7', name: 'Trisara', address: 'Lazimpat, Kathmandu',
    description: 'Contemporary Nepali cuisine with a focus on organic, local ingredients. Cocktails with Himalayan herbs.',
    image_url: 'https://images.unsplash.com/photo-1574936145840-28808d77a0b6?w=600&q=80',
    rating: 4.8, delivery_time: '30-40 min', cuisine: 'Modern Nepali', price: '$$$', popular: true, freeDelivery: false,
  },
  {
    id: 'f8', name: 'Bhaktapur Juju Dhau Palace', address: 'Durbar Square, Bhaktapur',
    description: 'Home of the legendary King Curd (Juju Dhau). Creamy, sweet, served in traditional clay pots since 1970.',
    image_url: 'https://images.unsplash.com/photo-1560614382-3367eb78ba9d?w=600&q=80',
    rating: 4.9, delivery_time: '35-45 min', cuisine: 'Desserts', price: '$', popular: true, freeDelivery: false,
  },
  {
    id: 'f9', name: 'Bajeko Sekuwa', address: 'Multiple Locations',
    description: 'Nepal\'s beloved grilled meat chain. Smoky, charred sekuwa skewers, momos, and cold drinks at affordable prices.',
    image_url: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&q=80',
    rating: 4.5, delivery_time: '15-25 min', cuisine: 'Grills & BBQ', price: '$', popular: true, freeDelivery: true,
  },
  {
    id: 'f10', name: 'Newa Lahana', address: 'Patan Durbar Square, Lalitpur',
    description: 'Authentic Newar experience in a heritage courtyard. Bara, yomari, chatamari & traditional rice wine.',
    image_url: 'https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?w=600&q=80',
    rating: 4.7, delivery_time: '20-30 min', cuisine: 'Newari', price: '$$', popular: false, freeDelivery: true,
  },
  {
    id: 'f11', name: 'Everest Dine', address: 'Soaltee Mode, Kathmandu',
    description: 'Stunning Himalayan views with multi-cuisine buffet. Perfect for family gatherings and celebrations.',
    image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
    rating: 4.6, delivery_time: '30-40 min', cuisine: 'Multi-Cuisine', price: '$$$', popular: false, freeDelivery: false,
  },
  {
    id: 'f12', name: 'Momo Magic', address: 'Baluwatar, Kathmandu',
    description: 'Creative momo laboratory — try their famous cheese burst momo, pizza momo, and chocolate dessert momo!',
    image_url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80',
    rating: 4.8, delivery_time: '15-20 min', cuisine: 'Momos', price: '$', popular: true, freeDelivery: true,
  },
  {
    id: 'f13', name: 'Utse Restaurant', address: 'Thamel, Kathmandu',
    description: 'Traditional Tibetan & Sherpa cuisine in the heart of Thamel. Famous for thukpa, tingmo & butter tea.',
    image_url: 'https://images.unsplash.com/photo-1520209268518-caa697b049d5?w=600&q=80',
    rating: 4.5, delivery_time: '20-30 min', cuisine: 'Tibetan', price: '$$', popular: false, freeDelivery: true,
  },
  {
    id: 'f14', name: 'Kathmandu Steak House', address: 'Durbar Marg, Kathmandu',
    description: 'Premium steaks, burgers & sizzlers. Imported and local cuts grilled to perfection since 2010.',
    image_url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600&q=80',
    rating: 4.7, delivery_time: '25-35 min', cuisine: 'Steaks', price: '$$$', popular: false, freeDelivery: false,
  },
  {
    id: 'f15', name: 'Yangling Tibetan Restaurant', address: 'Thamel, Kathmandu',
    description: 'Iconic tiny eatery beloved by locals and travelers. Best thukpa and laphing noodles in the valley.',
    image_url: 'https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=600&q=80',
    rating: 4.8, delivery_time: '15-25 min', cuisine: 'Tibetan', price: '$', popular: true, freeDelivery: true,
  },
  {
    id: 'f16', name: 'Nepali Chulo', address: 'Tangal, Kathmandu',
    description: 'Wood-fired traditional cooking (chulo) with organic vegetables. Authentic home-style Nepali dal bhat experience.',
    image_url: 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=600&q=80',
    rating: 4.6, delivery_time: '25-35 min', cuisine: 'Traditional', price: '$$', popular: false, freeDelivery: true,
  },
  {
    id: 'f17', name: 'Café Soma', address: 'Jhamsikhel, Lalitpur',
    description: 'Trendy café with Nepali fusion brunch, specialty coffee, and the best Instagram-worthy desserts in Patan.',
    image_url: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=600&q=80',
    rating: 4.7, delivery_time: '20-30 min', cuisine: 'Café & Brunch', price: '$$', popular: false, freeDelivery: false,
  },
  {
    id: 'f18', name: 'Pokhara Thakali Bhanchha', address: 'Lakeside, Pokhara',
    description: 'Mountain-view Thakali spot in Pokhara. Generous portions with ghee rice, mutton curry & seasonal greens.',
    image_url: 'https://images.unsplash.com/photo-1549488344-c0fb9fa29bb1?w=600&q=80',
    rating: 4.8, delivery_time: '20-30 min', cuisine: 'Thakali', price: '$$', popular: true, freeDelivery: true,
  },
  {
    id: 'f19', name: 'Paleti Café & Restaurant', address: 'Bouddha, Kathmandu',
    description: 'Rooftop dining overlooking Boudhanath Stupa. Nepali, Tibetan & continental dishes with spiritual vibes.',
    image_url: 'https://images.unsplash.com/photo-1518012674251-86dd997b4ec8?w=600&q=80',
    rating: 4.6, delivery_time: '25-35 min', cuisine: 'Multi-Cuisine', price: '$$', popular: false, freeDelivery: false,
  },
  {
    id: 'f20', name: 'Sel Roti House', address: 'Boudha, Kathmandu',
    description: 'Festival flavors year-round — crispy sel roti, aloo tarkari, gundruk ko jhol & piping hot Nepali masala tea.',
    image_url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80',
    rating: 4.9, delivery_time: '15-20 min', cuisine: 'Traditional', price: '$', popular: true, freeDelivery: true,
  },
];

const cuisineFilters = ['All', 'Momos', 'Newari', 'Thakali', 'Traditional', 'Tibetan', 'Fine Dining', 'Modern Nepali', 'Pizza & Western', 'Grills & BBQ', 'Steaks', 'Café & Brunch', 'Desserts', 'Multi-Cuisine'];

const Restaurants = () => {
  const [apiRestaurants, setApiRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [cuisineFilter, setCuisineFilter] = useState('All');
  const [sortBy, setSortBy] = useState('popular');

  useEffect(() => {
    getRestaurants()
      .then((data) => { setApiRestaurants(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  // Merge API restaurants with famous restaurants (avoiding duplicates by name)
  const apiNames = new Set(apiRestaurants.map(r => r.name.toLowerCase()));
  const allRestaurants = [
    ...apiRestaurants.map(r => ({
      ...r,
      rating: r.rating || 4.5 + Math.random() * 0.5,
      delivery_time: r.delivery_time || '20-30 min',
      cuisine: r.cuisine || 'Traditional',
      price: r.price || '$$',
      popular: r.popular || false,
      freeDelivery: r.freeDelivery || false,
    })),
    ...famousRestaurants.filter(r => !apiNames.has(r.name.toLowerCase())),
  ];

  // Filter
  const filtered = allRestaurants.filter(r => {
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.description?.toLowerCase().includes(search.toLowerCase()) ||
      r.address?.toLowerCase().includes(search.toLowerCase());
    const matchCuisine = cuisineFilter === 'All' || r.cuisine === cuisineFilter;
    return matchSearch && matchCuisine;
  });

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'popular') return (b.popular ? 1 : 0) - (a.popular ? 1 : 0) || b.rating - a.rating;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0;
  });

  if (loading) return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-b from-emerald-50/50 via-white to-emerald-50/50">
      <div className="w-10 h-10 border-[3px] border-emerald-200 border-t-emerald-600 rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/50 via-white to-emerald-50/50 w-full">
      {/* Hero Banner */}
      <div className="relative w-full overflow-hidden min-h-[55vh] flex items-center justify-center pt-24 pb-16">
        <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80" alt="Food banner" className="absolute inset-0 w-full h-full object-cover brightness-75 contrast-105" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/80" />
        <div className="relative z-10 flex flex-col items-center justify-center px-4 text-center w-full">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-6">
            <span className="inline-flex items-center gap-2 px-5 py-2 min-h-[36px] bg-emerald-500/90 backdrop-blur-md text-white md:text-base text-sm font-bold rounded-full shadow-lg border border-emerald-400/50">
              <Flame size={16} /> {allRestaurants.length} Restaurants
            </span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="text-5xl sm:text-7xl lg:text-8xl font-black leading-tight text-white mb-6 drop-shadow-2xl">
            Discover Nepal's <span className="text-emerald-400">Best</span> 🍽️
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-white/90 text-xl sm:text-2xl font-light mb-12 max-w-2xl text-center">From legendary momo houses to heritage Newari feasts — all your favorites, delivered</motion.p>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="w-full max-w-2xl relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/60" size={24} />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search restaurants, cuisines, locations..." className="w-full pl-16 pr-12 py-5 rounded-full bg-white/20 border border-white/30 text-white text-lg placeholder-white/70 focus:outline-none focus:border-emerald-400 focus:bg-white/30 transition shadow-2xl backdrop-blur-md" />
            {search && <button onClick={() => setSearch('')} className="absolute right-6 top-1/2 -translate-y-1/2 text-white/60 hover:text-white"><X size={24} /></button>}
          </motion.div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="w-full bg-gradient-to-r from-emerald-600 to-green-500">
        <div className="max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap justify-center gap-6 sm:gap-12 text-sm text-white font-semibold">
          <div className="flex items-center gap-2"><Store size={15} /> {allRestaurants.length}+ Restaurants</div>
          <div className="flex items-center gap-2"><Bike size={15} /> 25 Min Avg Delivery</div>
          <div className="flex items-center gap-2"><Award size={15} /> 4.7★ Average Rating</div>
          <div className="flex items-center gap-2"><BadgePercent size={15} /> Daily Offers</div>
        </div>
      </div>

      {/* Cuisine Filter + Sort */}
      <div className="max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
          {/* Cuisine chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            <Filter size={15} className="text-emerald-500 shrink-0" />
            {cuisineFilters.map(c => (
              <button key={c} onClick={() => setCuisineFilter(c)}
                className={`px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all border ${cuisineFilter === c
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-emerald-300 hover:text-emerald-700'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Sort:</span>
            {[{ id: 'popular', label: '🔥 Popular' }, { id: 'rating', label: '⭐ Rating' }, { id: 'name', label: '🔤 Name' }].map(s => (
              <button key={s.id} onClick={() => setSortBy(s.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${sortBy === s.id ? 'bg-gray-900 text-white' : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'}`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-sm text-gray-400">{sorted.length} restaurants found {cuisineFilter !== 'All' && `in "${cuisineFilter}"`} {search && `matching "${search}"`}</p>
      </div>

      {/* Restaurant Grid */}
      <div className="max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {sorted.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Store size={52} className="mb-4" />
            <p className="text-lg font-semibold">No restaurants found</p>
            <p className="text-sm mb-4">Try a different search or filter</p>
            <button onClick={() => { setSearch(''); setCuisineFilter('All'); }} className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-bold shadow-md hover:bg-emerald-700 transition">Clear Filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence>
              {sorted.map((r, i) => (
                <motion.div
                  key={r.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.03 }}
                  whileHover={{ y: -7, boxShadow: '0 20px 40px rgba(0,0,0,0.12)' }}
                >
                  <Link to={`/restaurants/${r.id}`} className="group flex flex-col bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden h-full">
                    <div className="relative h-56 sm:h-60 overflow-hidden shrink-0">
                      <img
                        src={r.image_url}
                        alt={r.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        loading="lazy"
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80'; }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                      {/* Rating badge */}
                      <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-gray-900 px-3 py-1.5 rounded-full text-[13px] font-bold shadow flex items-center gap-1">
                        <Star size={14} fill="#FBBF24" stroke="#FBBF24" /> {typeof r.rating === 'number' ? r.rating.toFixed(1) : r.rating}
                      </div>

                      {/* Popular badge */}
                      {r.popular && (
                        <span className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-red-500 text-white text-[12px] font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                          <Flame size={12} /> Popular
                        </span>
                      )}

                      {/* Free delivery badge */}
                      {r.freeDelivery && (
                        <div className="absolute bottom-4 right-4 bg-green-500 text-white px-3 py-1.5 rounded-full text-[12px] font-bold shadow flex items-center gap-1">
                          <Truck size={14} /> Free
                        </div>
                      )}

                      {/* Cuisine badge */}
                      <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm text-gray-800 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider shadow">
                        {r.cuisine}
                      </div>
                    </div>

                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-emerald-600 transition leading-snug line-clamp-2">{r.name}</h3>
                        <span className="text-emerald-600 font-extrabold text-lg shrink-0">{r.price}</span>
                      </div>

                      <p className="text-sm text-gray-500 mb-6 line-clamp-2 leading-relaxed">{r.description}</p>

                      <div className="flex items-center justify-between text-[13px] text-gray-500 pt-4 border-t border-gray-100 mt-auto">
                        <span className="flex items-center gap-1.5"><MapPin size={14} className="text-emerald-500" /> <span className="line-clamp-1">{r.address}</span></span>
                        <span className="flex items-center gap-1.5 font-bold text-emerald-600 shrink-0"><Clock size={14} /> {r.delivery_time}</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

export default Restaurants;
