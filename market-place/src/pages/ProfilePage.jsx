import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/useAuth';
import { useCart } from '../context/useCart';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Edit2, 
  Save, 
  X,
  Camera,
  Calendar,
  CheckCircle2,
  Shield,
  ShoppingBag,
  Heart,
  TrendingUp,
  Star,
  Award,
  ChevronRight,
  LogOut
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import LoadingSpinner from '../components/common/LoadingSpinner';

const ProfilePage = () => {
  const { user, updateProfile, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    bio: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || 'Elena Rostova',
        email: user.email || 'elena@marketlink.com',
        phone: user.phone || '+1 (555) 123-4567',
        address: user.address || '123 Market Street, New York, NY 10001',
        bio: user.bio || 'Digital enthusiast and frequent shopper. Love finding new tech gadgets!'
      });
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile(formData);
      toast.success('Profile updated successfully!');
      setIsEditing(false);
    } catch (err) {
      toast.error('Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#F9FAFB] min-h-screen font-sans">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-8 py-6 flex items-center justify-between sticky top-0 z-30">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Profile</h1>
          <p className="text-xs text-gray-400 font-bold">Manage your personal identity and public presence</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-black transition-all ${
              isEditing ? 'bg-gray-100 text-gray-600' : 'bg-blue-600 text-white shadow-lg shadow-blue-100'
            }`}
          >
            {isEditing ? <X size={16} /> : <Edit2 size={16} />}
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>
      </div>

      <main className="max-w-[1400px] mx-auto p-8 space-y-8 animate-in fade-in duration-700">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Info Column */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-10 rounded-[3rem] border border-gray-50 shadow-sm relative overflow-hidden">
              <div className="flex flex-col md:flex-row items-center gap-10">
                <div className="relative group">
                  <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-blue-500 to-indigo-600 p-1 shadow-xl">
                    <div className="w-full h-full rounded-[2.2rem] bg-white overflow-hidden flex items-center justify-center text-blue-600">
                      <User size={64} />
                    </div>
                  </div>
                  <button className="absolute -bottom-2 -right-2 p-3 bg-white text-gray-400 hover:text-blue-600 rounded-2xl shadow-xl border border-gray-50 transition-all">
                    <Camera size={20} />
                  </button>
                </div>

                <div className="text-center md:text-left flex-1">
                  <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                    <h2 className="text-3xl font-black text-gray-900">{formData.name}</h2>
                    <span className="px-3 py-1 rounded-full bg-green-50 text-green-600 text-[10px] font-black uppercase tracking-widest border border-green-100 flex items-center gap-1.5">
                      <CheckCircle2 size={12} /> Verified
                    </span>
                  </div>
                  <p className="text-gray-400 font-bold mb-6 flex items-center justify-center md:justify-start gap-2">
                    <Mail size={14} /> {formData.email}
                  </p>
                  <p className="text-gray-500 font-medium leading-relaxed max-w-xl">
                    {formData.bio}
                  </p>
                </div>
              </div>

              {isEditing && (
                <form onSubmit={handleSubmit} className="mt-12 space-y-6 pt-12 border-t border-gray-50 animate-in slide-in-from-top-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-6 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full px-6 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-sm"
                      />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Bio</label>
                      <textarea
                        name="bio"
                        value={formData.bio}
                        onChange={(e) => setFormData({...formData, bio: e.target.value})}
                        rows="3"
                        className="w-full px-6 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-sm resize-none"
                      />
                    </div>
                  </div>
                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-blue-600 text-white rounded-[2rem] font-black shadow-xl shadow-blue-100 hover:scale-105 transition-all flex items-center justify-center gap-2"
                  >
                    {loading ? <LoadingSpinner size="small" /> : <><Save size={18} /> Save Changes</>}
                  </button>
                </form>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm">
                <h3 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-3">
                  <MapPin size={20} className="text-blue-500" /> Primary Address
                </h3>
                <div className="bg-blue-50/30 p-6 rounded-[2rem] border border-blue-100/30">
                  <p className="text-sm text-gray-600 leading-relaxed font-bold">
                    {formData.address}
                  </p>
                  <button className="mt-4 text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline">Change Address</button>
                </div>
              </div>

              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm">
                <h3 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-3">
                  <Shield size={20} className="text-green-500" /> Account Security
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-400">Two-Factor Auth</span>
                    <span className="px-2 py-0.5 rounded-lg bg-green-50 text-green-600 text-[10px] font-black">Active</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-400">Last Password Change</span>
                    <span className="text-xs font-black text-gray-900">3 months ago</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Stats & Info */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm">
              <h3 className="text-xl font-black text-gray-900 mb-8">Activity Summary</h3>
              <div className="space-y-6">
                {[
                  { label: 'Total Orders', value: '24', icon: <ShoppingBag />, color: 'blue' },
                  { label: 'Items Wishlisted', value: '12', icon: <Heart />, color: 'rose' },
                  { label: 'Total Spent', value: '$1,240', icon: <TrendingUp />, color: 'emerald' },
                  { label: 'Member Since', value: '2023', icon: <Calendar />, color: 'indigo' },
                ].map((stat, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className={`w-12 h-12 bg-${stat.color}-50 text-${stat.color}-500 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform`}>
                      {stat.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{stat.label}</p>
                      <h4 className="text-lg font-black text-gray-900 leading-none mt-1">{stat.value}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-8 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden group">
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                  <Award size={24} className="text-yellow-400" />
                </div>
                <h4 className="text-lg font-black mb-2">Gold Member Status</h4>
                <p className="text-blue-100 text-xs font-medium leading-relaxed mb-6">
                  You're just $260 away from unlocking Platinum tier benefits!
                </p>
                <div className="w-full bg-white/20 rounded-full h-1.5 mb-6">
                  <div className="bg-white h-full rounded-full w-3/4"></div>
                </div>
                <button className="w-full py-3 bg-white text-blue-600 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">
                  View Benefits
                </button>
              </div>
            </div>

            <button 
              onClick={logout}
              className="w-full p-8 rounded-[2.5rem] border border-rose-50 text-rose-500 hover:bg-rose-50 font-black flex items-center justify-center gap-3 transition-all"
            >
              <LogOut size={20} /> Sign Out Account
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProfilePage;
