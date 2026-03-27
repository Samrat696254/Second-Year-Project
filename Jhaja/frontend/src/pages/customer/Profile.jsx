import { useState, useContext } from 'react';
import AuthContext from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { 
  User, Mail, Phone, MapPin, Shield, Bell, 
  CreditCard, LogOut, Camera, ChevronRight, Save, 
  Lock, Smartphone
} from 'lucide-react';

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: 'Kathmandu, Nepal'
  });

  const handleSave = (e) => {
    e.preventDefault();
    setIsEditing(false);
    // Add real API call later
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-5xl mx-auto">
      
      {/* ─── PROFILE HEADER ─── */}
      <div className="relative group">
        <div className="h-48 rounded-[2.5rem] bg-gradient-to-r from-emerald-600 to-green-500 overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/food.png')] opacity-10" />
        </div>
        <div className="absolute -bottom-12 left-8 sm:left-12 flex flex-col sm:flex-row items-end sm:items-center gap-6">
          <div className="relative">
            <div className="w-32 h-32 rounded-[2.5rem] bg-white p-2 shadow-2xl">
              <div className="w-full h-full rounded-[2rem] bg-emerald-100 flex items-center justify-center text-4xl font-black text-emerald-600 overflow-hidden">
                {user?.name?.[0].toUpperCase() || 'U'}
              </div>
            </div>
            <button className="absolute bottom-1 right-1 p-2.5 bg-emerald-600 text-white rounded-2xl shadow-lg hover:scale-110 transition group">
              <Camera size={18} />
            </button>
          </div>
          <div className="mb-4 text-center sm:text-left">
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">{user?.name}</h1>
            <p className="text-gray-500 font-bold uppercase text-[10px] tracking-[0.2em]">{user?.role} • Member since 2024</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-12">
        
        {/* ─── LEFT COLUMN: NAVIGATION ─── */}
        <div className="space-y-4">
          {[
            { label: 'Personal Info', icon: User, active: true },
            { label: 'Saved Addresses', icon: MapPin },
            { label: 'Payments', icon: CreditCard },
            { label: 'Notifications', icon: Bell },
            { label: 'Security', icon: Shield },
          ].map((item, i) => (
            <button 
              key={i}
              className={`w-full flex items-center justify-between p-4 rounded-3xl transition-all ${
                item.active 
                  ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-500/20' 
                  : 'bg-white text-gray-600 hover:bg-emerald-50 hover:text-emerald-700 border border-gray-100'
              }`}
            >
              <div className="flex items-center gap-4">
                <item.icon size={20} />
                <span className="text-sm font-black uppercase tracking-widest">{item.label}</span>
              </div>
              <ChevronRight size={16} />
            </button>
          ))}

          <button 
            onClick={logout}
            className="w-full flex items-center gap-4 p-4 rounded-3xl bg-red-50 text-red-500 hover:bg-red-100 transition-all font-black uppercase tracking-widest text-sm"
          >
            <LogOut size={20} /> Sign Out
          </button>
        </div>

        {/* ─── RIGHT COLUMN: FORMS ─── */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-gray-200/50 border border-gray-100"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                <div className="w-1 h-6 bg-emerald-500 rounded-full" />
                Account Settings
              </h2>
              <button 
                onClick={() => setIsEditing(!isEditing)}
                className="text-xs font-black text-emerald-600 uppercase tracking-widest hover:underline"
              >
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Full Name</label>
                  <div className="relative">
                    <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                      type="text" 
                      disabled={!isEditing}
                      value={form.name}
                      onChange={e => setForm({...form, name: e.target.value})}
                      className="w-full pl-12 pr-4 py-3.5 bg-gray-50/50 border border-gray-100 rounded-2xl text-sm font-bold focus:outline-none focus:border-emerald-500 focus:bg-white transition-all disabled:opacity-60"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Email Address</label>
                  <div className="relative">
                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                      type="email" 
                      disabled={true}
                      value={form.email}
                      className="w-full pl-12 pr-4 py-3.5 bg-gray-50/50 border border-gray-100 rounded-2xl text-sm font-bold opacity-60 cursor-not-allowed"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Phone Number</label>
                  <div className="relative">
                    <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                      type="tel" 
                      disabled={!isEditing}
                      placeholder="+977 98XXXXXXXX"
                      value={form.phone}
                      onChange={e => setForm({...form, phone: e.target.value})}
                      className="w-full pl-12 pr-4 py-3.5 bg-gray-50/50 border border-gray-100 rounded-2xl text-sm font-bold focus:outline-none focus:border-emerald-500 focus:bg-white transition-all disabled:opacity-60"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Address</label>
                  <div className="relative">
                    <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                      type="text" 
                      disabled={!isEditing}
                      value={form.address}
                      onChange={e => setForm({...form, address: e.target.value})}
                      className="w-full pl-12 pr-4 py-3.5 bg-gray-50/50 border border-gray-100 rounded-2xl text-sm font-bold focus:outline-none focus:border-emerald-500 focus:bg-white transition-all disabled:opacity-60"
                    />
                  </div>
                </div>
              </div>

              {isEditing && (
                <div className="pt-4">
                  <button 
                    type="submit"
                    className="w-full py-4 bg-emerald-600 text-white font-black rounded-2xl shadow-xl shadow-emerald-500/20 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
                  >
                    <Save size={18} /> SAVE CHANGES
                  </button>
                </div>
              )}
            </form>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-emerald-50 border border-emerald-100 rounded-[2rem] p-6 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                <Lock size={24} />
              </div>
              <h3 className="text-lg font-black text-emerald-900 tracking-tight uppercase text-xs">Security</h3>
              <p className="text-xs text-emerald-700/70 font-medium">Keep your account safe by updating your password regularly.</p>
              <button className="text-[10px] font-black text-emerald-600 uppercase tracking-widest hover:underline">Change Password →</button>
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-[2rem] p-6 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600">
                <Smartphone size={24} />
              </div>
              <h3 className="text-lg font-black text-blue-900 tracking-tight uppercase text-xs">Two-Factor Auth</h3>
              <p className="text-xs text-blue-700/70 font-medium">Add an extra layer of security to your Online Khaja account.</p>
              <button className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline">Enable Now →</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;
