// src/pages/Menu.jsx
import React, { useState, useEffect, useRef, useContext } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import CartContext from '../../context/CartContext';
import AuthContext from '../../context/AuthContext';
import {
  Leaf, Star, ShoppingCart, Plus, Heart, Flame,
  Truck, ShieldCheck, Clock, ChevronDown,
  ArrowUp, Zap, MapPin, Phone, Mail, Facebook, Instagram, Linkedin,
  Twitter, Youtube, Send, CheckCircle, Search,
  UtensilsCrossed, ChevronLeft, ChevronRight, Drumstick,
  Sparkles, Award, Users, CreditCard, Building2
} from 'lucide-react';

const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/Sandesh.22.02.2006/",
  instagram: "https://www.instagram.com/sndshx_/",
  linkedin: "https://www.linkedin.com/in/sndshx19/",
  youtube: "https://www.youtube.com/@s_and16",
};

const socialIcons = [
  { icon: Facebook, label: "Facebook", href: SOCIAL_LINKS.facebook },
  { icon: Instagram, label: "Instagram", href: SOCIAL_LINKS.instagram },
  { icon: Linkedin, label: "LinkedIn", href: SOCIAL_LINKS.linkedin },
  { icon: Youtube, label: "YouTube", href: SOCIAL_LINKS.youtube },
];

/* ─────────────────────────────────────────────
   UNIQUE PHOTO PER DISH
───────────────────────────────────────────── */
export const PHOTOS = {
  // ── MOMO (dumplings) ──
  'Veg Steamed Momo': 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=600&q=80',    // steamed dumplings plate
  'Buff Steamed Momo': 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600&q=80',    // white steamed dumplings
  'Veg Fried Momo': 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=600&q=80',    // golden fried dumplings
  'Chicken Fried Momo': 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=600&q=80',    // crispy fried dumplings
  'Veg Jhol Momo': 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80',       // dumplings in broth/soup
  'Buff Jhol Momo': 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&q=80',    // soup dumplings with chili
  'Veg C-Momo': 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&q=80',    // spiced dumplings with sauce
  'Buff C-Momo': 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=600&q=80',    // dumplings with chili flakes
  'Veg Open Momo': 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80',    // open-faced dumpling / siu mai style
  'Chicken Open Momo': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80',    // open dumpling with toppings

  // ── DAL BHAT (rice & lentil meal) ──
  'Veg Dal Bhat': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80',       // colorful veg rice plate
  'Chicken Dal Bhat': 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80',    // chicken curry with rice
  'Buff Dal Bhat': 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&q=80',    // meat curry rice platter
  'Fish Dal Bhat': 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=600&q=80',       // fish curry with rice
  'Special Set (extra achar & papad)': 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=600&q=80', // full thali spread

  // ── NEWARI KHAJA (feast platters) ──
  'Basic Samay Baji Set (Veg)': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80',  // vegetable feast
  'Basic Samay Baji Set': 'https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?w=600&q=80',  // mixed appetizer platter
  'Buff Samay Baji': 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80',     // grilled meat platter
  'Chicken Samay Baji': 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600&q=80',  // chicken appetizer spread
  'Special Festival Set': 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',  // grand feast spread

  // ── THAKALI THALI (mountain meal set) ──
  'Veg Thakali': 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=600&q=80',   // veg thali plate
  'Chicken Thakali': 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&q=80',   // chicken curry thali
  'Mutton Thakali': 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=600&q=80',   // lamb/mutton curry plate
  'Special Thakali Set': 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80',   // grand thali spread

  // ── SEL ROTI (ring-shaped fried bread) ──
  'Plain Sel Roti': 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80',  // golden ring bread/doughnut
  'Sel Roti with Aloo Tarkari': 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&q=80',  // bread with potato curry
  'Mini Sel Roti Pack': 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80',     // assorted mini fried breads
  'Sel Roti with Masu': 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80',     // bread with grilled meat

  // ── JUJU DHAU (king curd / yogurt) ──
  'Classic Juju Dhau': 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80',    // traditional clay pot yogurt
  'Sweetened Juju Dhau': 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600&q=80',   // sweet creamy yogurt
  'Fruit Juju Dhau': 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80',      // yogurt with fruit toppings
  'Family Pack': 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&q=80',       // large yogurt/dessert bowl

  // ── CHOILA (spiced grilled meat) ──
  'Mushroom Choila (Veg)': 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=600&q=80',   // spiced grilled mushrooms
  'Buff Choila': 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80',       // charred grilled beef/buff
  'Chicken Choila': 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600&q=80',   // grilled chicken pieces
  'Spicy Special Choila': 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80',      // spicy grilled meat platter

  // ── GUNDRUK (fermented leafy greens) ──
  'Gundruk Soup': 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80',         // green vegetable soup
  'Gundruk Sadeko': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80',      // leafy green salad/pickle
  'Gundruk with Bhatt': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80',         // greens with beans/lentils
  'Gundruk Achar': 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&q=80',      // spicy green pickle

  // ── CHATAMARI (Nepali rice crepe / "pizza") ──
  'Veg Chatamari': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80',   // veggie flatbread/pizza
  'Egg Chatamari': 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=600&q=80',   // egg crepe/pancake
  'Chicken Chatamari': 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80',   // chicken topped flatbread
  'Buff Chatamari': 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80',   // meat topped crepe
  'Mixed Special Chatamari': 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80',   // loaded flatbread/pizza

  // ── YOMARI (sweet rice dumplings) ──
  'Chaku Yomari': 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80',         // sweet filled dumpling/pastry
  'Khuwa Yomari': 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&q=80',         // milk sweet/confection
  'Chocolate Yomari': 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80',      // chocolate filled pastry
  'Mixed Platter': 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80',         // assorted sweet platter
};

export const FALLBACK = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80';

/* ─────────────────────────────────────────────
   MENU DATA
───────────────────────────────────────────── */
export const menuData = [
  {
    id: 'momo', title: 'Momo', emoji: '🥟',
    gradient: 'from-orange-500 to-red-500',
    light: 'from-orange-50 to-red-50',
    priceRange: 'NPR 180 – 320',
    heroImg: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=1400&q=80',
    desc: "Handcrafted dumplings — Nepal's most beloved street food",
    items: [
      { name: 'Veg Steamed Momo', price: 180, rating: 4.8, healthy: 88, isVeg: true, popular: false },
      { name: 'Buff Steamed Momo', price: 220, rating: 4.95, healthy: 82, isVeg: false, popular: true },
      { name: 'Veg Fried Momo', price: 200, rating: 4.7, healthy: 68, isVeg: true, popular: false },
      { name: 'Chicken Fried Momo', price: 260, rating: 4.8, healthy: 70, isVeg: false, popular: false },
      { name: 'Veg Jhol Momo', price: 210, rating: 4.8, healthy: 80, isVeg: true, popular: false },
      { name: 'Buff Jhol Momo', price: 250, rating: 4.9, healthy: 78, isVeg: false, popular: true },
      { name: 'Veg C-Momo', price: 240, rating: 4.9, healthy: 75, isVeg: true, popular: false },
      { name: 'Buff C-Momo', price: 280, rating: 4.95, healthy: 74, isVeg: false, popular: true },
      { name: 'Veg Open Momo', price: 230, rating: 4.8, healthy: 78, isVeg: true, popular: false },
      { name: 'Chicken Open Momo', price: 270, rating: 4.85, healthy: 72, isVeg: false, popular: false },
    ],
  },
  {
    id: 'dal-bhat', title: 'Dal Bhat', emoji: '🍛',
    gradient: 'from-yellow-500 to-amber-600',
    light: 'from-yellow-50 to-amber-50',
    priceRange: 'NPR 250 – 450',
    heroImg: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1400&q=80',
    desc: "Nepal's power meal — lentils, rice, vegetables & love",
    items: [
      { name: 'Veg Dal Bhat', price: 250, rating: 4.8, healthy: 94, isVeg: true, popular: true },
      { name: 'Chicken Dal Bhat', price: 350, rating: 4.7, healthy: 80, isVeg: false, popular: false },
      { name: 'Buff Dal Bhat', price: 320, rating: 4.6, healthy: 76, isVeg: false, popular: false },
      { name: 'Fish Dal Bhat', price: 400, rating: 4.8, healthy: 84, isVeg: false, popular: false },
      { name: 'Special Set (extra achar & papad)', price: 450, rating: 4.9, healthy: 90, isVeg: true, popular: true },
    ],
  },
  {
    id: 'newari-khaja', title: 'Newari Khaja', emoji: '🥘',
    gradient: 'from-red-600 to-rose-500',
    light: 'from-red-50 to-rose-50',
    priceRange: 'NPR 450 – 750',
    heroImg: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1400&q=80',
    desc: 'Sacred feast — Samay Baji & authentic Newar flavors',
    items: [
      { name: 'Basic Samay Baji Set (Veg)', price: 450, rating: 4.9, healthy: 85, isVeg: true, popular: false },
      { name: 'Basic Samay Baji Set', price: 500, rating: 4.9, healthy: 78, isVeg: false, popular: true },
      { name: 'Buff Samay Baji', price: 550, rating: 4.8, healthy: 70, isVeg: false, popular: false },
      { name: 'Chicken Samay Baji', price: 580, rating: 4.7, healthy: 72, isVeg: false, popular: false },
      { name: 'Special Festival Set', price: 750, rating: 5.0, healthy: 80, isVeg: false, popular: true },
    ],
  },
  {
    id: 'thakali-thali', title: 'Thakali Thali', emoji: '🍲',
    gradient: 'from-emerald-600 to-teal-500',
    light: 'from-emerald-50 to-teal-50',
    priceRange: 'NPR 500 – 850',
    heroImg: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=1400&q=80',
    desc: 'Mountain royalty — a hearty spread from Mustang',
    items: [
      { name: 'Veg Thakali', price: 500, rating: 4.9, healthy: 94, isVeg: true, popular: false },
      { name: 'Chicken Thakali', price: 650, rating: 4.8, healthy: 78, isVeg: false, popular: true },
      { name: 'Mutton Thakali', price: 750, rating: 4.7, healthy: 70, isVeg: false, popular: false },
      { name: 'Special Thakali Set', price: 850, rating: 4.9, healthy: 82, isVeg: false, popular: true },
    ],
  },
  {
    id: 'sel-roti', title: 'Sel Roti', emoji: '🍩',
    gradient: 'from-pink-500 to-fuchsia-500',
    light: 'from-pink-50 to-fuchsia-50',
    priceRange: 'NPR 150 – 280',
    heroImg: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1400&q=80',
    desc: 'Crispy festival ring bread — a beloved Nepali tradition',
    items: [
      { name: 'Plain Sel Roti', price: 150, rating: 4.8, healthy: 75, isVeg: true, popular: false },
      { name: 'Sel Roti with Aloo Tarkari', price: 220, rating: 4.7, healthy: 82, isVeg: true, popular: true },
      { name: 'Mini Sel Roti Pack', price: 200, rating: 4.9, healthy: 78, isVeg: true, popular: false },
      { name: 'Sel Roti with Masu', price: 280, rating: 4.6, healthy: 65, isVeg: false, popular: false },
    ],
  },
  {
    id: 'juju-dhau', title: 'Juju Dhau', emoji: '🥛',
    gradient: 'from-sky-500 to-blue-500',
    light: 'from-sky-50 to-blue-50',
    priceRange: 'NPR 180 – 300',
    heroImg: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1400&q=80',
    desc: 'King curd from Bhaktapur — silky, sweet & unforgettable',
    items: [
      { name: 'Classic Juju Dhau', price: 180, rating: 5.0, healthy: 90, isVeg: true, popular: true },
      { name: 'Sweetened Juju Dhau', price: 220, rating: 4.9, healthy: 85, isVeg: true, popular: false },
      { name: 'Fruit Juju Dhau', price: 250, rating: 4.8, healthy: 88, isVeg: true, popular: false },
      { name: 'Family Pack', price: 300, rating: 4.95, healthy: 87, isVeg: true, popular: true },
    ],
  },
  {
    id: 'choila', title: 'Choila', emoji: '🍖',
    gradient: 'from-amber-600 to-orange-500',
    light: 'from-amber-50 to-orange-50',
    priceRange: 'NPR 350 – 550',
    heroImg: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=1400&q=80',
    desc: 'Spiced flame-grilled meat — the pride of Newar cuisine',
    items: [
      { name: 'Mushroom Choila (Veg)', price: 350, rating: 4.9, healthy: 85, isVeg: true, popular: false },
      { name: 'Buff Choila', price: 420, rating: 4.8, healthy: 68, isVeg: false, popular: true },
      { name: 'Chicken Choila', price: 450, rating: 4.7, healthy: 70, isVeg: false, popular: false },
      { name: 'Spicy Special Choila', price: 550, rating: 4.85, healthy: 65, isVeg: false, popular: true },
    ],
  },
  {
    id: 'gundruk', title: 'Gundruk', emoji: '🥬',
    gradient: 'from-lime-600 to-green-500',
    light: 'from-lime-50 to-green-50',
    priceRange: 'NPR 120 – 250',
    heroImg: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1400&q=80',
    desc: "Fermented leaf greens — Nepal's ancient superfood",
    items: [
      { name: 'Gundruk Soup', price: 120, rating: 4.7, healthy: 95, isVeg: true, popular: false },
      { name: 'Gundruk Sadeko', price: 160, rating: 4.8, healthy: 92, isVeg: true, popular: true },
      { name: 'Gundruk with Bhatt', price: 200, rating: 4.6, healthy: 90, isVeg: true, popular: false },
      { name: 'Gundruk Achar', price: 250, rating: 4.9, healthy: 93, isVeg: true, popular: false },
    ],
  },
  {
    id: 'chatamari', title: 'Chatamari', emoji: '🥞',
    gradient: 'from-violet-600 to-purple-500',
    light: 'from-violet-50 to-purple-50',
    priceRange: 'NPR 280 – 480',
    heroImg: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1400&q=80',
    desc: 'Nepali pizza — crispy rice crepe with vibrant toppings',
    items: [
      { name: 'Veg Chatamari', price: 280, rating: 4.8, healthy: 88, isVeg: true, popular: false },
      { name: 'Egg Chatamari', price: 350, rating: 4.7, healthy: 75, isVeg: false, popular: false },
      { name: 'Chicken Chatamari', price: 400, rating: 4.9, healthy: 72, isVeg: false, popular: true },
      { name: 'Buff Chatamari', price: 420, rating: 4.6, healthy: 70, isVeg: false, popular: false },
      { name: 'Mixed Special Chatamari', price: 480, rating: 4.85, healthy: 74, isVeg: false, popular: true },
    ],
  },
  {
    id: 'yomari', title: 'Yomari', emoji: '🥠',
    gradient: 'from-teal-600 to-cyan-500',
    light: 'from-teal-50 to-cyan-50',
    priceRange: 'NPR 200 – 350',
    heroImg: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=1400&q=80',
    desc: 'Sweet rice dumplings — gifted at the harvest festival',
    items: [
      { name: 'Chaku Yomari', price: 200, rating: 4.9, healthy: 82, isVeg: true, popular: true },
      { name: 'Khuwa Yomari', price: 250, rating: 4.8, healthy: 80, isVeg: true, popular: false },
      { name: 'Chocolate Yomari', price: 280, rating: 4.7, healthy: 75, isVeg: true, popular: false },
      { name: 'Mixed Platter', price: 350, rating: 5.0, healthy: 78, isVeg: true, popular: true },
    ],
  },
];

const combos = [
  { name: 'Momo Family Feast', sub: '12 pcs Mixed Momo + 2 Drinks + Achar', was: 650, now: 499, save: '23%', stars: 4.9, img: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=600&q=80' },
  { name: 'Dal Bhat Power Combo', sub: 'Veg Dal Bhat + Sel Roti + Juju Dhau', was: 750, now: 599, save: '20%', stars: 4.8, img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80' },
  { name: 'Newari Party Pack', sub: 'Samay Baji + Choila + Chatamari', was: 1200, now: 999, save: '17%', stars: 5.0, img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80' },
  { name: 'Thakali Full Meal', sub: 'Thakali Thali + Gundruk Soup + Sel Roti', was: 950, now: 799, save: '16%', stars: 4.9, img: 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=600&q=80' },
  { name: 'Sweet & Spicy Duo', sub: 'Choila + Yomari + Juju Dhau', was: 780, now: 649, save: '17%', stars: 4.8, img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80' },
  { name: 'Breakfast Special', sub: 'Sel Roti + Juju Dhau + Masala Tea', was: 480, now: 399, save: '17%', stars: 4.9, img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80' },
];

/* ─────────────────────────────────────────────
   ITEM CARD
───────────────────────────────────────────── */
export function ItemCard({ item, gradient, onAdd, justAdded }) {
  const photo = PHOTOS[item.name] || FALLBACK;
  const added = justAdded === item.name;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      whileHover={{ y: -7, boxShadow: '0 20px 40px rgba(0,0,0,0.14)' }}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      className="bg-white rounded-3xl overflow-hidden flex flex-col group"
      style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1px solid #f0f0f0' }}
    >
      {/* Photo */}
      <div className="relative h-52 overflow-hidden flex-shrink-0">
        <img
          src={photo}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
          onError={e => { e.currentTarget.src = FALLBACK; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {item.popular && (
          <span className={`absolute top-3 right-3 bg-gradient-to-r ${gradient} text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-lg flex items-center gap-1`}>
            <Flame size={10} /> Popular
          </span>
        )}

        <span className={`absolute top-3 left-3 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow flex items-center gap-1 ${item.isVeg ? 'bg-green-500/90' : 'bg-red-500/90'}`}>
          {item.isVeg ? <><Leaf size={10} /> Veg</> : <><Drumstick size={10} /> Non-Veg</>}
        </span>

        <span className="absolute bottom-3 right-3 bg-white/95 text-emerald-700 text-[11px] font-bold px-2.5 py-1 rounded-full shadow">
          🌿 {item.healthy}%
        </span>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-gray-900 text-[15px] leading-snug mb-2 group-hover:text-emerald-700 transition-colors">
          {item.name}
        </h3>

        <div className="flex items-center gap-0.5 mb-3">
          {[1, 2, 3, 4, 5].map(s => (
            <Star key={s} size={12} fill={s <= Math.round(item.rating) ? '#FBBF24' : 'none'} stroke="#FBBF24" strokeWidth={1.5} />
          ))}
          <span className="text-[11px] text-gray-400 ml-1.5">{item.rating}</span>
        </div>

        <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
          <span className="text-xl font-black text-emerald-600">NPR {item.price}</span>
          <motion.button
            whileTap={{ scale: 0.86 }}
            onClick={() => onAdd(item)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold transition-all ${added ? 'bg-green-500 text-white' : 'bg-emerald-600 hover:bg-emerald-700 text-white'
              }`}
          >
            {added ? <><CheckCircle size={13} /> Added!</> : <><Plus size={13} /> Add</>}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   MAIN
───────────────────────────────────────────── */
export default function Menu() {
  const { cart, addToCart: globalAddToCart, setIsCartOpen } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();
  const [activeCat, setActiveCat] = useState('momo');
  const [justAdded, setJustAdded] = useState(null);
  const [vegOnly, setVegOnly] = useState(false);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [openFaq, setOpenFaq] = useState(null);
  const [showTop, setShowTop] = useState(false);
  const [heroIdx, setHeroIdx] = useState(0);

  useEffect(() => {
    const s = searchParams.get('search');
    if (s) setSearch(s);
  }, [searchParams]);

  // Real cart counts from CartContext
  const cartCount = cart.reduce((total, item) => total + (item.quantity || 1), 0);
  const cartTotal = cart.reduce((total, item) => total + (item.price * (item.quantity || 1)), 0);

  const cat = menuData.find(c => c.id === activeCat);

  useEffect(() => {
    const t = setInterval(() => setHeroIdx(p => (p + 1) % menuData.length), 4800);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const fn = () => setShowTop(window.scrollY > 500);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const addToCart = (item) => {
    setJustAdded(item.name);
    // Add to the real global cart context (restaurant_id 1 as default for menu items)
    // Use item.name as ID since no IDs are present in the hardcoded data
    globalAddToCart({ id: item.name, name: item.name, price: item.price, restaurant_id: 1 }, 1);
    setIsCartOpen(true);
    setTimeout(() => setJustAdded(null), 2400);
  };

  const filtered = (() => {
    if (search.trim()) {
      // Search across ALL categories
      const allItems = menuData.flatMap(c => c.items.map(i => ({ ...i, catGradient: c.gradient, catId: c.id })));
      return allItems.filter(item =>
        (!vegOnly || item.isVeg) &&
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    // Normal category-based filtering
    return (cat?.items || []).filter(item =>
      (!vegOnly || item.isVeg) &&
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  })();

  const heroCat = menuData[heroIdx];

  return (
    <div className="min-h-screen bg-[#fafaf8] text-gray-900 overflow-x-hidden" style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <div className="fixed inset-0 bg-[url('https://www.transparenttextures.com/patterns/food.png')] opacity-[0.025] pointer-events-none z-0" />

      {/* ── TOAST ── */}
      <AnimatePresence>
        {justAdded && (
          <motion.div
            initial={{ opacity: 0, x: 90 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 90 }}
            className="fixed bottom-24 right-5 z-[100] bg-emerald-600 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3"
          >
            <CheckCircle size={18} />
            <div>
              <p className="font-bold text-sm leading-tight">{justAdded}</p>
              <p className="text-[11px] text-white/70">Added to cart</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>



      {/* ── HERO ── */}
      <section className="relative h-screen min-h-[640px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={heroIdx}
            initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="absolute inset-0"
          >
            <img src={heroCat.heroImg} alt={heroCat.title} className="w-full h-full object-cover" loading="lazy" onError={e => { e.currentTarget.src = FALLBACK; }} />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/15" />
          </motion.div>
        </AnimatePresence>

        {/* Thumbnail strip */}
        <div className="absolute right-5 top-1/2 -translate-y-1/2 z-20 hidden xl:flex flex-col gap-2">
          {menuData.map((c, i) => (
            <motion.button
              key={c.id} whileHover={{ scale: 1.1 }}
              onClick={() => { setHeroIdx(i); setActiveCat(c.id); }}
              className={`w-14 h-14 rounded-2xl overflow-hidden border-2 transition-all ${heroIdx === i ? 'border-white scale-110 shadow-xl' : 'border-white/30 opacity-55 hover:opacity-90'}`}
            >
              <img src={c.heroImg} alt={c.title} className="w-full h-full object-cover" loading="lazy" onError={e => { e.currentTarget.src = FALLBACK; }} />
            </motion.button>
          ))}
        </div>

        <div className="relative z-10 h-full flex items-center pt-20">
          <div className="max-w-[92%] mx-auto px-4 w-full">
            <div className="max-w-2xl">
              <AnimatePresence mode="wait">
                <motion.span key={`badge-${heroIdx}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className={`inline-flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r ${heroCat.gradient} text-white text-sm font-bold rounded-full mb-4 shadow-lg`}
                >
                  <Flame size={13} /> {heroCat.emoji} {heroCat.title}
                </motion.span>
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.h1 key={`h1-${heroIdx}`} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.75 }}
                  className="text-6xl sm:text-7xl lg:text-8xl font-black text-white leading-[0.92] drop-shadow-2xl mb-4"
                  style={{ fontFamily: 'Georgia,"Times New Roman",serif' }}
                >
                  {heroCat.title}
                </motion.h1>
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.p key={`desc-${heroIdx}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  transition={{ delay: 0.3 }} className="text-white/70 text-xl italic mb-1"
                >
                  {heroCat.desc}
                </motion.p>
              </AnimatePresence>

              <p className="text-white/50 text-sm mb-8">{heroCat.priceRange}</p>

              <div className="flex flex-wrap gap-3">
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                  onClick={() => { setActiveCat(heroCat.id); setTimeout(() => document.getElementById('full-menu')?.scrollIntoView({ behavior: 'smooth' }), 100); }}
                  className="flex items-center gap-2.5 px-7 py-3.5 bg-white text-gray-900 font-black rounded-full shadow-2xl hover:bg-gray-50 transition"
                >
                  <UtensilsCrossed size={18} /> Explore Menu
                </motion.button>
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                  onClick={() => addToCart(heroCat.items[0])}
                  className={`flex items-center gap-2.5 px-7 py-3.5 bg-gradient-to-r ${heroCat.gradient} text-white font-black rounded-full shadow-2xl transition`}
                >
                  <ShoppingCart size={18} /> Order Now
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {menuData.map((_, i) => (
            <button key={i} onClick={() => setHeroIdx(i)}
              className={`rounded-full transition-all ${i === heroIdx ? 'w-8 h-2.5 bg-white' : 'w-2.5 h-2.5 bg-white/35 hover:bg-white/60'}`}
            />
          ))}
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <div className="bg-gradient-to-r from-emerald-600 to-green-500">
        <div className="max-w-[92%] mx-auto px-4 py-3.5 flex flex-wrap items-center justify-center gap-8">
          {[
            { icon: Truck, text: '25 Min Delivery' },
            { icon: ShieldCheck, text: '100% Fresh Daily' },
            { icon: Award, text: '4.9★ Rated' },
            { icon: Users, text: '2M+ Orders Served' },
            { icon: CreditCard, text: 'eSewa · Khalti · COD' },
          ].map(({ icon: I, text }, i) => (
            <div key={i} className="flex items-center gap-2 text-white text-sm font-semibold">
              <I size={15} className="opacity-90" /> {text}
            </div>
          ))}
        </div>
      </div>

      {/* ── CHOOSE CATEGORY ── */}
      <section className="pt-20 pb-10 bg-white overflow-hidden">
        <div className="max-w-[92%] mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-end justify-between mb-8 gap-3">
            <div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                <Sparkles size={11} /> Explore Menu
              </span>
              <h2 className="text-4xl sm:text-5xl font-black text-gray-900" style={{ fontFamily: 'Georgia,serif' }}>Choose Category</h2>
            </div>
            <div className="flex gap-2 mb-2">
              <button aria-label="Scroll left" onClick={() => document.getElementById('cat-scroll').scrollBy({ left: -300, behavior: 'smooth' })} className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-200 shadow-sm transition-all hidden sm:flex">
                <ChevronLeft size={20} />
              </button>
              <button aria-label="Scroll right" onClick={() => document.getElementById('cat-scroll').scrollBy({ left: 300, behavior: 'smooth' })} className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-200 shadow-sm transition-all hidden sm:flex">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div id="cat-scroll" className="flex overflow-x-auto gap-4 sm:gap-8 pb-8 pt-2 scrollbar-hide snap-x snap-mandatory px-2 -mx-2">
            {menuData.map((c) => (
              <motion.button key={c.id}
                whileHover={{ y: -5, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => { setActiveCat(c.id); setTimeout(() => document.getElementById('full-menu')?.scrollIntoView({ behavior: 'smooth' }), 120); }}
                className="group flex flex-col items-center gap-3 min-w-[90px] sm:min-w-[110px] snap-start shrink-0"
              >
                <div className={`w-[85px] h-[85px] sm:w-[110px] sm:h-[110px] rounded-full p-1 bg-gradient-to-br ${activeCat === c.id ? c.gradient : 'from-gray-100 to-gray-200'} transition-all duration-300 shadow-sm group-hover:shadow-lg relative`}>
                  <div className="w-full h-full rounded-full overflow-hidden relative border-[3px] sm:border-4 border-white bg-white">
                    <img src={c.heroImg} alt={c.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" onError={e => { e.currentTarget.src = FALLBACK; }} />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/40 transition-colors duration-300" />
                    <div className="absolute inset-0 flex items-center justify-center text-3xl sm:text-4xl drop-shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:scale-110">
                      {c.emoji}
                    </div>
                  </div>
                  {activeCat === c.id && (
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-white rounded-full p-0.5 shadow-sm">
                      <CheckCircle size={16} className="text-emerald-500" />
                    </div>
                  )}
                </div>
                <div className="text-center px-1">
                  <span className={`block font-bold text-[13px] sm:text-[15px] leading-tight transition-colors ${activeCat === c.id ? 'text-emerald-600' : 'text-gray-800 group-hover:text-emerald-500'}`}>
                    {c.title}
                  </span>
                  <span className="text-[10px] sm:text-[11px] text-gray-400 font-medium tracking-wide">{c.items.length} OPTIONS</span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMBOS ── */}
      <section className="pt-4 pb-20 bg-white">
        <div className="max-w-[92%] mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-3">
            <div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                <Zap size={11} /> Save More
              </span>
              <h2 className="text-4xl sm:text-5xl font-black text-gray-900" style={{ fontFamily: 'Georgia,serif' }}>Popular Combos</h2>
            </div>
            <p className="text-gray-400 text-sm">Bundle deals — limited time only</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {combos.map((c, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                whileHover={{ y: -7 }}
                className="group bg-white rounded-3xl overflow-hidden border border-gray-100 flex flex-col"
                style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.08)' }}
              >
                <div className="relative h-52 overflow-hidden">
                  <img src={c.img} alt={c.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-black px-3 py-1.5 rounded-full shadow">{c.save} OFF</span>
                  <div className="absolute bottom-3 left-3 right-12">
                    <h3 className="text-white font-black text-lg leading-tight drop-shadow">{c.name}</h3>
                    <p className="text-white/70 text-xs mt-0.5 line-clamp-1">{c.sub}</p>
                  </div>
                </div>
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-0.5 mb-1">
                      {[1, 2, 3, 4, 5].map(s => <Star key={s} size={11} fill={s <= Math.round(c.stars) ? '#FBBF24' : 'none'} stroke="#FBBF24" />)}
                      <span className="text-xs text-gray-400 ml-1">{c.stars}</span>
                    </div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-black text-emerald-600">NPR {c.now}</span>
                      <span className="text-sm text-gray-400 line-through">NPR {c.was}</span>
                    </div>
                  </div>
                  <motion.button whileTap={{ scale: 0.9 }}
                    onClick={() => addToCart({ name: c.name, price: c.now })}
                    className="flex items-center gap-1.5 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm shadow-md transition"
                  >
                    <ShoppingCart size={14} /> Add
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FULL MENU ── */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white" id="full-menu">
        <div className="max-w-[92%] mx-auto px-4">

          {/* Category banner */}
          <AnimatePresence mode="wait">
            <motion.div key={activeCat}
              initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className={`relative rounded-3xl overflow-hidden mb-10 bg-gradient-to-r ${cat?.light}`}
            >
              <img src={cat?.heroImg} alt={cat?.title} className="absolute inset-0 w-full h-full object-cover opacity-[0.15]" />
              <div className="relative z-10 p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <span className="text-5xl block mb-2">{cat?.emoji}</span>
                  <h2 className="text-4xl sm:text-5xl font-black text-gray-900" style={{ fontFamily: 'Georgia,serif' }}>{cat?.title}</h2>
                  <p className="text-gray-500 italic mt-1">{cat?.desc}</p>
                  <p className="text-gray-400 text-sm mt-0.5">{cat?.priceRange}</p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <div className="relative">
                    <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text" placeholder="Search..." value={search}
                      onChange={e => setSearch(e.target.value)}
                      className="pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition w-44 shadow-sm"
                    />
                  </div>
                  <button
                    onClick={() => setVegOnly(v => !v)}
                    className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold border transition ${vegOnly ? 'bg-green-500 text-white border-green-500' : 'bg-white text-gray-600 border-gray-200 hover:border-green-400'}`}
                  >
                    <Leaf size={14} /> Veg Only
                  </button>
                  <span className="text-sm text-gray-500 bg-white px-3 py-2.5 rounded-xl border border-gray-200 shadow-sm font-medium">
                    {filtered.length} items
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 ? (
            <div className="text-center py-24 text-gray-300">
              <UtensilsCrossed size={52} className="mx-auto mb-4" />
              <p className="text-xl font-semibold">No items found</p>
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
              <AnimatePresence>
                {filtered.map(item => (
                  <ItemCard key={item.name} item={item} gradient={item.catGradient || cat?.gradient} onAdd={addToCart} justAdded={justAdded} />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>



      {/* ── WHY US ── */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-green-50">
        <div className="max-w-[92%] mx-auto px-4">
          <h2 className="text-4xl sm:text-5xl font-black text-center text-gray-900 mb-12" style={{ fontFamily: 'Georgia,serif' }}>Why Thousands Choose Us</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Truck, title: 'Lightning Delivery', desc: "25–35 min or it's free. Live GPS on every order." },
              { icon: ShieldCheck, title: '100% Fresh', desc: 'Cooked after you order. Hygiene-certified kitchens.' },
              { icon: Heart, title: '10K+ Happy Fans', desc: '4.9★ average across 2 million delivered orders.' },
              { icon: Clock, title: '24×7 Support', desc: 'Round-the-clock help via chat, phone or email.' },
            ].map((f, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl p-7 text-center border border-gray-100"
                style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}
              >
                <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-emerald-100">
                  <f.icon size={28} className="text-emerald-600" />
                </div>
                <h3 className="font-black text-gray-900 text-lg mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl sm:text-5xl font-black text-center text-gray-900 mb-12" style={{ fontFamily: 'Georgia,serif' }}>Got Questions?</h2>
          <div className="space-y-3">
            {[
              { q: 'Are all dishes freshly prepared?', a: 'Yes — every item is cooked only after your order is placed to guarantee maximum freshness and taste.' },
              { q: 'Can I customize my order?', a: 'Absolutely! Adjust spice levels, add extra achar/papad, choose veg/non-veg options at checkout.' },
              { q: 'Which areas do you deliver to?', a: 'All areas within Kathmandu Valley (Lalitpur & Bhaktapur included). Outside valley coming soon.' },
              { q: 'What payment methods are accepted?', a: 'Cash on delivery, eSewa, Khalti, IME Pay, credit/debit cards, and mobile banking.' },
              { q: 'Is there a minimum order amount?', a: 'No minimum! Order as little as one plate — no restrictions at all.' },
              { q: 'How long does delivery take?', a: 'Average 25–35 minutes within the valley, depending on distance and traffic.' },
              { q: 'Is the packaging eco-friendly?', a: 'Yes — all orders come in leak-proof, biodegradable packaging.' },
            ].map((faq, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                className="border border-gray-100 rounded-2xl overflow-hidden bg-white"
                style={{ boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}
              >
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50/80 transition"
                >
                  <span className="font-semibold text-gray-900 text-[15px] pr-4">{faq.q}</span>
                  <motion.span animate={{ rotate: openFaq === i ? 180 : 0 }} transition={{ duration: 0.25 }}>
                    <ChevronDown size={17} className="text-emerald-500 flex-shrink-0" />
                  </motion.span>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28 }} className="overflow-hidden">
                      <p className="px-6 pb-5 text-gray-500 text-sm leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-32 bg-gradient-to-br from-emerald-50 to-green-50 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/food.png')] opacity-[0.04] pointer-events-none" />
        <div className="max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center gap-2 px-5 py-2 bg-emerald-100 border border-emerald-200 rounded-full mb-6">
            <span className="text-emerald-700 text-sm font-bold uppercase tracking-wider">🔥 Limited Offer</span>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="text-5xl sm:text-7xl font-black mb-6" style={{ fontFamily: 'Georgia,serif' }}>
            <span className="bg-gradient-to-r from-emerald-600 to-green-500 bg-clip-text text-transparent">Craving Now?</span>
          </motion.h2>
          <p className="text-xl sm:text-2xl text-gray-600 mb-12 max-w-2xl mx-auto">Hot, authentic, delivered in 25 minutes.</p>
          <motion.button animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }}
            onClick={() => document.getElementById('full-menu')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-14 py-5 bg-gradient-to-r from-emerald-600 to-green-500 text-white text-2xl font-black rounded-2xl shadow-xl hover:shadow-2xl hover:shadow-emerald-200 cursor-pointer transition-shadow"
          >
            Order Today
          </motion.button>
          <p className="mt-8 text-lg text-gray-500">New users: <span className="font-bold text-emerald-600">50% off</span> + <span className="font-bold text-emerald-600">free delivery</span> on first order</p>
        </div>
      </section>
    </div>
  );
}