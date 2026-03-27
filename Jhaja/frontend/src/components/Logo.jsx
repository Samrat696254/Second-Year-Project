import { motion } from 'framer-motion';
import { Utensils } from 'lucide-react';

const Logo = ({ size = 'md', className = '', variant = 'dark' }) => {
  const sizes = {
    sm: { box: 'w-8 h-10', text: 'text-lg', dot: 'w-1 h-1', char: 'text-xs' },
    md: { box: 'w-11 h-12', text: 'text-xl sm:text-2xl', dot: 'w-1.5 h-1.5', char: 'text-base' },
    lg: { box: 'w-16 h-20', text: 'text-3xl sm:text-4xl', dot: 'w-2 h-2', char: 'text-xl' }
  };

  const s = sizes[size] || sizes.md;

  // variant dark uses gray-900, light uses white
  const textColor = variant === 'dark' ? 'text-gray-900' : 'text-white';

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Redesigned Mark inspired by reference image */}
      <motion.div
        className={`${s.box} flex items-center justify-center relative group/mark`}
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Reference Image Stylized Rays (Orange) with staggered entry */}
          <motion.path
            d="M22 42C12 30 18 15 32 30L38 45C38 45 28 50 22 42Z"
            fill="#F58220"
            initial={{ opacity: 0, scale: 0.5, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
          />
          <motion.path
            d="M42 35C42 15 58 15 58 35L50 50C50 50 42 50 42 35Z"
            fill="#F58220"
            initial={{ opacity: 0, scale: 0.5, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.15 }}
          />
          <motion.path
            d="M68 42C78 15 84 30 74 42L62 45C62 45 72 50 68 42Z"
            fill="#F58220"
            initial={{ opacity: 0, scale: 0.5, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.2 }}
          />

          {/* Stylized 'O' (Dark Gray) */}
          <motion.path
            d="M45 88C31.2 88 20 76.8 20 63C20 49.2 31.2 38 45 38C58.8 38 70 49.2 70 63C70 76.8 58.8 88 45 88ZM45 53C39.5 53 35 57.5 35 63C35 68.5 39.5 73 45 73C50.5 73 55 68.5 55 63C35 63 50.5 53 45 53Z"
            fill="#4D4D4D"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.25 }}
          />

          {/* Stylized 'K' (Dark Gray) */}
          <motion.path
            d="M75 40L62 63L75 86L90 86L77 63L90 40H75Z"
            fill="#4D4D4D"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.3 }}
          />
        </svg>

        {/* Shine Overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 group-hover/mark:opacity-100 transition-opacity" />
      </motion.div>

      {/* Brand Name (Reverted to previous style as requested) */}
      <div className={`${s.text} font-black tracking-tight ${textColor} flex items-center`} style={{ fontFamily: 'Georgia, serif' }}>
        <span className="bg-gradient-to-br from-emerald-600 via-emerald-500 to-green-500 bg-clip-text text-transparent mr-1">Online</span>
        <span className={variant === 'dark' ? 'text-gray-900' : 'text-white'}>Khaja</span>
      </div>
    </div>
  );
};

export default Logo;
