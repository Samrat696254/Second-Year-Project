import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, UtensilsCrossed } from 'lucide-react';

const floatingIcons = [
  { icon: '🥟', top: '15%', left: '10%', delay: 0 },
  { icon: '🍛', top: '70%', left: '15%', delay: 1 },
  { icon: '🍩', top: '20%', right: '15%', delay: 2 },
  { icon: '🥘', top: '75%', right: '10%', delay: 0.5 },
  { icon: '🥛', top: '45%', left: '5%', delay: 1.5 },
  { icon: '🍖', top: '50%', right: '8%', delay: 2.5 },
];

const NotFound = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX - window.innerWidth / 2) * 0.05,
        y: (e.clientY - window.innerHeight / 2) * 0.05
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-[#fafaf8] overflow-hidden relative flex items-center justify-center font-sans py-20">
      {/* Background Texture & Gradient */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/food.png')] opacity-[0.03] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-400/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Floating Elements Background */}
      {floatingIcons.map((item, index) => (
        <motion.div
          key={index}
          className="absolute text-5xl md:text-7xl opacity-40 select-none pointer-events-none drop-shadow-2xl"
          style={{ top: item.top, left: item.left, right: item.right }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            delay: item.delay,
            ease: "easeInOut"
          }}
        >
          {item.icon}
        </motion.div>
      ))}

      {/* Main Content Card */}
      <motion.div 
        className="relative z-10 w-full max-w-3xl mx-auto px-6 text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div
           style={{ x: mousePosition.x, y: mousePosition.y }}
           className="relative inline-block mb-4"
        >
          {/* Big 404 Text */}
          <h1 className="text-[120px] md:text-[200px] font-black leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-green-500 to-teal-500 drop-shadow-xl select-none">
            4<span className="text-gray-900 inline-block animate-pulse" style={{ filter: "drop-shadow(0 0 10px rgba(0,0,0,0.1))" }}>🍽️</span>4
          </h1>
          <div className="absolute inset-0 blur-3xl bg-gradient-to-r from-emerald-600 via-green-500 to-teal-500 opacity-20 -z-10" />
        </motion.div>

        <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6" style={{ fontFamily: 'Georgia,serif' }}>
          Oops! Did someone eat this page?
        </h2>
        
        <p className="text-lg md:text-xl text-gray-500 max-w-lg mx-auto mb-10 leading-relaxed">
          The page you're looking for was either moved, deleted, or completely swallowed whole! Let's get you back to the delicious food.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-600 to-green-500 text-white font-bold rounded-2xl shadow-xl hover:shadow-emerald-500/30 transition-shadow text-lg group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </motion.button>
          </Link>
          
          <Link to="/menu">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-white text-emerald-600 font-bold border-2 border-emerald-100 rounded-2xl shadow-md hover:border-emerald-300 hover:bg-emerald-50 transition-all text-lg group"
            >
              <UtensilsCrossed className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              Browse Menu
            </motion.button>
          </Link>
        </div>

        {/* Search Suggestion */}
        <div className="mt-16 text-gray-400">
          <p className="text-sm font-medium uppercase tracking-widest mb-4">Or satisfy your cravings</p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {['Momo', 'Thakali Thali', 'Newari Khaja', 'Sel Roti'].map((tag, i) => (
              <Link key={i} to="/menu">
                <span className="px-4 py-2 bg-white rounded-full text-sm font-semibold text-gray-600 border border-gray-200 hover:border-emerald-400 hover:text-emerald-600 cursor-pointer transition shadow-sm hover:shadow-md">
                  {tag}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
