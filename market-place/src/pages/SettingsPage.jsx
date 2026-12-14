import React, { useState } from 'react';
import { 
  User, 
  Lock, 
  Bell, 
  Eye, 
  CreditCard, 
  Settings as SettingsIcon,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Shield,
  Trash2,
  Save,
  RotateCcw
} from 'lucide-react';
import { toast } from 'react-hot-toast';

const SettingsPage = () => {
  const [activeSection, setActiveSection] = useState('profile');
  const [userData, setUserData] = useState({
    name: 'Elena Rostova',
    email: 'elena@marketlink.com',
    phone: '+1 (555) 123-4567',
    address: '123 Market Street, Suite 400, New York, NY 10001',
    notifications: {
      email: true,
      push: true,
      sms: false
    },
    privacy: {
      profileVisibility: 'public',
      showEmail: false,
      showPhone: false
    }
  });

  const sections = [
    { id: 'profile', label: 'Profile Settings', icon: <User size={20} /> },
    { id: 'security', label: 'Security', icon: <Lock size={20} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={20} /> },
    { id: 'privacy', label: 'Privacy', icon: <Eye size={20} /> },
    { id: 'payment', label: 'Payment', icon: <CreditCard size={20} /> },
    { id: 'preferences', label: 'Preferences', icon: <SettingsIcon size={20} /> }
  ];

  const handleInputChange = (field, value) => {
    setUserData(prev => ({ ...prev, [field]: value }));
  };

  const handleNotificationChange = (type, checked) => {
    setUserData(prev => ({
      ...prev,
      notifications: { ...prev.notifications, [type]: checked }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Settings saved successfully!');
  };

  return (
    <div className="bg-[#F9FAFB] min-h-screen font-sans">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-8 py-6 flex items-center justify-between sticky top-0 z-30">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Account Settings</h1>
          <p className="text-xs text-gray-400 font-bold">Manage your account preferences and security</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handleSubmit}
            className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-black hover:scale-105 transition-all shadow-lg shadow-blue-100"
          >
            <Save size={16} /> Save Changes
          </button>
        </div>
      </div>

      <main className="max-w-[1400px] mx-auto p-8 animate-in fade-in duration-700">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Navigation Sidebar */}
          <div className="lg:w-80 space-y-6">
            <div className="bg-white p-6 rounded-[2.5rem] border border-gray-50 shadow-sm">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-100">
                  <User size={28} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-gray-900 leading-tight">{userData.name}</h3>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-0.5 truncate w-32">Verified Account</p>
                </div>
              </div>

              <nav className="space-y-1">
                {sections.map(section => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-300 font-bold text-sm ${
                      activeSection === section.id
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className={activeSection === section.id ? 'text-blue-600' : 'text-gray-400'}>
                        {section.icon}
                      </span>
                      {section.label}
                    </div>
                    {activeSection === section.id && <ChevronRight size={16} />}
                  </button>
                ))}
              </nav>
            </div>

            <div className="bg-rose-50 p-6 rounded-[2.5rem] border border-rose-100">
              <h4 className="text-sm font-black text-rose-600 mb-2 flex items-center gap-2">
                <Shield size={16} /> Danger Zone
              </h4>
              <p className="text-[10px] text-rose-400 font-bold mb-4 leading-relaxed">Once you delete your account, there is no going back. Please be certain.</p>
              <button className="w-full py-3 bg-white border border-rose-200 text-rose-500 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-all">
                Delete Account
              </button>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1">
            <div className="bg-white p-8 md:p-12 rounded-[3rem] border border-gray-50 shadow-sm">
              
              {activeSection === 'profile' && (
                <div className="space-y-8 max-w-2xl">
                  <div>
                    <h2 className="text-2xl font-black text-gray-900 mb-2">Profile Information</h2>
                    <p className="text-sm text-gray-400 font-medium">Update your photo and personal details here.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="flex items-center gap-8 mb-8 p-6 bg-gray-50/50 rounded-[2.5rem] border border-gray-100">
                      <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center text-blue-600 shadow-sm border border-gray-100 relative group overflow-hidden">
                        <User size={40} />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white cursor-pointer">
                          <p className="text-[10px] font-black uppercase tracking-widest">Change</p>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">Profile Photo</h4>
                        <p className="text-xs text-gray-400 font-medium mt-1">PNG, JPG or GIF. Max 5MB.</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Full Name</label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                          <input
                            type="text"
                            value={userData.name}
                            onChange={(e) => handleInputChange('name', e.target.value)}
                            className="w-full pl-12 pr-4 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-sm transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                          <input
                            type="email"
                            value={userData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            className="w-full pl-12 pr-4 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-sm transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Phone Number</label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                          <input
                            type="tel"
                            value={userData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
                            className="w-full pl-12 pr-4 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-sm transition-all"
                          />
                        </div>
                      </div>

                      <div className="md:col-span-2 space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Location / Address</label>
                        <div className="relative">
                          <MapPin className="absolute left-4 top-4 text-gray-300" size={18} />
                          <textarea
                            value={userData.address}
                            onChange={(e) => handleInputChange('address', e.target.value)}
                            rows="3"
                            className="w-full pl-12 pr-4 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-sm transition-all resize-none"
                          />
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              )}

              {activeSection === 'notifications' && (
                <div className="space-y-8 max-w-2xl">
                  <div>
                    <h2 className="text-2xl font-black text-gray-900 mb-2">Notifications</h2>
                    <p className="text-sm text-gray-400 font-medium">We'll only notify you about the things you care about.</p>
                  </div>

                  <div className="space-y-4">
                    {[
                      { id: 'email', title: 'Email Notifications', desc: 'Updates about your orders, sales, and account activity.', icon: <Mail /> },
                      { id: 'push', title: 'Push Notifications', desc: 'Real-time updates directly on your desktop or mobile.', icon: <Bell /> },
                      { id: 'sms', title: 'SMS Updates', desc: 'Critical alerts and verification codes via text message.', icon: <Phone /> },
                    ].map(item => (
                      <div key={item.id} className="flex items-center justify-between p-6 bg-gray-50/50 rounded-[2.5rem] border border-gray-100 group hover:border-blue-100 transition-all">
                        <div className="flex items-center gap-6">
                          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-gray-400 group-hover:text-blue-500 shadow-sm transition-colors">
                            {item.icon}
                          </div>
                          <div>
                            <h4 className="font-black text-gray-900">{item.title}</h4>
                            <p className="text-xs text-gray-400 font-bold mt-0.5">{item.desc}</p>
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            className="sr-only peer"
                            checked={userData.notifications[item.id]}
                            onChange={(e) => handleNotificationChange(item.id, e.target.checked)}
                          />
                          <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600 transition-all"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === 'security' && (
                <div className="space-y-8 max-w-2xl">
                  <div>
                    <h2 className="text-2xl font-black text-gray-900 mb-2">Security Settings</h2>
                    <p className="text-sm text-gray-400 font-medium">Manage your password and security preferences.</p>
                  </div>

                  <div className="space-y-6">
                    <div className="p-8 bg-blue-50/30 rounded-[2.5rem] border border-blue-100/30 flex items-center justify-between">
                      <div className="flex items-center gap-6">
                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-500 shadow-sm">
                          <Lock size={20} />
                        </div>
                        <div>
                          <h4 className="font-black text-gray-900">Change Password</h4>
                          <p className="text-xs text-gray-400 font-bold mt-0.5">Last changed 3 months ago</p>
                        </div>
                      </div>
                      <button className="px-6 py-2 bg-white text-blue-600 border border-blue-100 rounded-xl text-xs font-black hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                        Update
                      </button>
                    </div>

                    <div className="p-8 bg-gray-50/50 rounded-[2.5rem] border border-gray-100 flex items-center justify-between">
                      <div className="flex items-center gap-6">
                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-gray-400 shadow-sm">
                          <Shield size={20} />
                        </div>
                        <div>
                          <h4 className="font-black text-gray-900">Two-Factor Auth</h4>
                          <p className="text-xs text-gray-400 font-bold mt-0.5">Add an extra layer of security</p>
                        </div>
                      </div>
                      <button className="px-6 py-2 bg-gray-900 text-white rounded-xl text-xs font-black hover:scale-105 transition-all shadow-lg shadow-gray-200">
                        Enable
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons Container (Hidden if no sections match) */}
              {['profile', 'notifications', 'security'].includes(activeSection) && (
                <div className="mt-16 pt-8 border-t border-gray-50 flex items-center gap-4">
                  <button 
                    onClick={handleSubmit}
                    className="px-10 py-4 bg-blue-600 text-white rounded-[2rem] font-black shadow-xl shadow-blue-100 hover:scale-105 transition-all"
                  >
                    Save Changes
                  </button>
                  <button className="px-10 py-4 bg-gray-50 text-gray-400 hover:text-gray-900 rounded-[2rem] font-black transition-all">
                    Discard
                  </button>
                </div>
              )}

              {/* Placeholder for other sections */}
              {!['profile', 'notifications', 'security'].includes(activeSection) && (
                <div className="py-20 text-center">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-200">
                    <SettingsIcon size={32} />
                  </div>
                  <h3 className="text-xl font-black text-gray-900 mb-2">{sections.find(s => s.id === activeSection)?.label}</h3>
                  <p className="text-gray-400 font-medium">This module is currently being optimized for your account.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SettingsPage;