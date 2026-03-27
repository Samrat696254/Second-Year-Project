import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Youtube,
  Send, ArrowUp, Heart
} from 'lucide-react';
import Logo from './Logo';

// ✅ REPLACE these with your actual social media URLs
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

const Footer = ({ hideIntro = false }) => (
  <footer className="bg-gray-950 text-gray-300">

    {/* ═══════ ABOUT US ═══════ */}
    {!hideIntro && (
      <div className="bg-gradient-to-r from-emerald-900/40 to-gray-950 border-b border-gray-800">
        <div className="max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-6">
                <span className="text-emerald-400 text-sm font-semibold uppercase tracking-wide">About Us</span>
              </div>
              <h3 className="text-4xl font-black text-white mb-6 leading-snug">
                Bringing Nepal's Culinary Heritage <span className="text-emerald-400">to Your Doorstep</span>
              </h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                Founded in 2023 in the heart of Kathmandu, Online Khaja was born from a simple belief — that authentic Nepali food should be accessible to everyone, delivered fresh, and celebrated daily. From the spicy alleys of Thamel to the cultural heart of Bhaktapur, we source flavors that tell stories.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                We partner with over 120+ local restaurants and home kitchens to bring you momos, thalis, Newari delicacies, and more — all within 25 minutes.
              </p>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { num: "120+", label: "Restaurant Partners" },
                  { num: "2M+", label: "Orders Delivered" },
                  { num: "4.9★", label: "Average Rating" },
                ].map((stat, i) => (
                  <div key={i} className="bg-white/5 rounded-2xl p-4 text-center border border-white/5">
                    <div className="text-3xl font-black text-emerald-400">{stat.num}</div>
                    <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="grid grid-cols-2 gap-4">
              {[
                { src: "https://images.unsplash.com/photo-1626645730803-7e7e8f49e9c5?w=400&q=80", span: true },
                { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80", span: false },
                { src: "https://images.unsplash.com/photo-1596797033310-3f9d15d5c4a3?w=400&q=80", span: false },
                { src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80", span: false },
              ].map((img, i) => (
                <motion.div key={i} whileHover={{ scale: 1.04 }} className={`rounded-2xl overflow-hidden ${img.span ? 'row-span-2' : ''}`} style={{ height: img.span ? 320 : 148 }}>
                  <img src={img.src} alt="About Online Khaja" className="w-full h-full object-cover" loading="lazy"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80'; }} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    )}

    {/* ═══════ CONTACT US ═══════ */}
    {!hideIntro && (
      <div className="border-b border-gray-800">
        <div className="max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-6">
                <span className="text-emerald-400 text-sm font-semibold uppercase tracking-wide">Contact Us</span>
              </div>
              <h3 className="text-4xl font-black text-white mb-6">We'd Love to <span className="text-emerald-400">Hear From You</span></h3>
              <p className="text-gray-400 text-lg mb-10">Have a question, feedback, or partnership inquiry? Our team is always ready to help — 7 days a week.</p>

              <div className="space-y-6">
                {[
                  { icon: Phone, label: "Call Us", value: "+977 9844407773", sub: "Mon–Sun, 7 AM – 11 PM" },
                  { icon: Mail, label: "Email", value: "sandeshkhadka2006@gmail.com", sub: "Replies within 2 hours" },
                  { icon: MapPin, label: "Head Office", value: "Itahari-5, Sunsari", sub: "Nepal" },
                ].map(({ icon: Icon, label, value, sub }, i) => (
                  <div key={i} className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-500/20 transition">
                      <Icon size={20} className="text-emerald-400" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide mb-0.5">{label}</div>
                      <div className="text-white font-semibold">{value}</div>
                      <div className="text-gray-500 text-sm">{sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* ── Social icons (Contact section) ── */}
              <div className="flex gap-4 mt-10">
                {socialIcons.map(({ icon: Icon, label, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.15, y: -2 }}
                    title={label}
                    aria-label={label}
                    className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-emerald-500/20 hover:border-emerald-500/30 transition"
                  >
                    <Icon size={18} className="text-gray-400 hover:text-emerald-400" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}>
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                <h4 className="text-2xl font-bold text-white mb-6">Send a Message</h4>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-gray-400 uppercase tracking-wide mb-1.5 block">First Name</label>
                      <input type="text" placeholder="Rama" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-emerald-500 transition" />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 uppercase tracking-wide mb-1.5 block">Last Name</label>
                      <input type="text" placeholder="Shrestha" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-emerald-500 transition" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 uppercase tracking-wide mb-1.5 block">Email</label>
                    <input type="email" placeholder="rama@email.com" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-emerald-500 transition" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 uppercase tracking-wide mb-1.5 block">Subject</label>
                    <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-gray-400 text-sm focus:outline-none focus:border-emerald-500 transition" style={{ background: 'rgba(255,255,255,0.05)' }}>
                      <option value="">Select a topic…</option>
                      <option>Order Issue</option>
                      <option>Feedback</option>
                      <option>Partnership</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 uppercase tracking-wide mb-1.5 block">Message</label>
                    <textarea rows={4} placeholder="Tell us how we can help…" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-emerald-500 transition resize-none" />
                  </div>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-green-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:shadow-lg transition-shadow">
                    <Send size={16} /> Send Message
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    )}

    {/* ═══════ LINKS + NEWSLETTER ═══════ */}
    <div className="max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-5 gap-12">
      {/* Brand */}
      <div className="md:col-span-2">
        <div className="space-y-6">
          <Logo size="lg" variant="light" />
          <p className="text-gray-400 max-w-sm text-lg leading-relaxed font-medium">
Delivering Nepal's culinary heritage to your doorstep since 2023. Fresh, fast, and authentic.</p>
        </div>

        {/* ── Social icons (Brand section) ── */}
        <div className="flex gap-3">
          {socialIcons.map(({ icon: Icon, label, href }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15 }}
              title={label}
              aria-label={label}
              className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-emerald-500/20 hover:border-emerald-500/30 transition"
            >
              <Icon size={16} className="text-gray-400" />
            </motion.a>
          ))}
        </div>
      </div>

      {/* Company Links */}
      <div>
        <h4 className="text-white text-lg font-bold mb-5">Company</h4>
        <ul className="space-y-3 text-base">
          {!hideIntro ? (
            ['About Us', 'Careers', 'Blog', 'Press', 'Partners'].map(item => (
              <li key={item}><a href="#" className="text-gray-400 hover:text-emerald-400 transition">{item}</a></li>
            ))
          ) : (
            ['Careers', 'Blog', 'Press', 'Partners'].map(item => (
              <li key={item}><a href="#" className="text-gray-400 hover:text-emerald-400 transition">{item}</a></li>
            ))
          )}
        </ul>
      </div>

      {/* Help & Legal Links */}
      <div>
        <h4 className="text-white text-lg font-bold mb-5">Help & Legal</h4>
        <ul className="space-y-3 text-base">
          {!hideIntro ? (
            ['FAQ', 'Contact Us', 'Support Chat', 'Delivery Info', 'Privacy Policy', 'Terms'].map(item => (
              <li key={item}><a href="#" className="text-gray-400 hover:text-emerald-400 transition">{item}</a></li>
            ))
          ) : (
            ['FAQ', 'Support Chat', 'Delivery Info', 'Privacy Policy', 'Terms'].map(item => (
              <li key={item}><a href="#" className="text-gray-400 hover:text-emerald-400 transition">{item}</a></li>
            ))
          )}
        </ul>
      </div>

      {/* Newsletter */}
      <div>
        <h4 className="text-white text-lg font-bold mb-5">Stay Updated</h4>
        <p className="text-gray-400 text-sm mb-4">Get exclusive deals and new restaurant alerts in your inbox.</p>
        <div className="flex flex-col gap-3">
          <input type="email" placeholder="your@email.com" className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition" />
          <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-xl font-semibold text-sm transition flex items-center justify-center gap-2">
            <Send size={14} /> Subscribe
          </button>
        </div>
        <p className="mt-3 text-xs text-gray-500">No spam. Unsubscribe anytime.</p>
      </div>
    </div>

    {/* ═══════ BOTTOM BAR ═══════ */}
    <div className="border-t border-gray-800 px-4 py-10">
      <div className="max-w-[90%] mx-auto flex flex-col items-center justify-center gap-6 text-sm text-gray-500 text-center">
        <p className="flex items-center gap-1 text-base"> © 2024 𝖮𝗇𝗅𝗂𝗇𝖾 𝖪𝗁𝖺𝗃𝖺 sᴀɴᴅᴇsʜ x sᴀᴍʀᴀᴛ 𝖠𝗅𝗅 𝗋𝗂𝗀𝗁𝗍𝗌 𝗋𝖾𝗌𝖾𝗋𝗏𝖾𝖽 ꔪ</p>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
          {['Privacy', 'Terms', 'Cookies', 'Sitemap'].map(item => (
            <a key={item} href="#" className="hover:text-emerald-400 transition">{item}</a>
          ))}
        </div>
      </div>
    </div>

    {/* Scroll to top */}
    <motion.button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 bg-emerald-600 text-white p-4 rounded-full shadow-lg z-50"
      whileHover={{ scale: 1.1 }}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 1.5, repeat: Infinity }}
    >
      <ArrowUp size={24} />
    </motion.button>
  </footer>
);

export default Footer;