import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutGrid,
  ShoppingBag,
  Heart,
  Settings,
  User,
  BarChart3,
  LogOut,
  Bell
} from 'lucide-react';
import PropTypes from 'prop-types';
import { useAuth } from '../../context/useAuth';

const DashboardLayout = ({ children }) => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const isActive = (path) => {
    return location.pathname === path;
  };

  const handleLogout = () => {
    try {
      logout();
      localStorage.clear();
      window.location.href = '/login';
    } catch (error) {
      console.error('Logout error:', error);
      window.location.href = '/login';
    }
  };

  const menuItems = [
    { name: 'Overview', path: '/dashboard', icon: <LayoutGrid size={20} /> },
    { name: 'My Orders', path: '/dashboard/orders', icon: <ShoppingBag size={20} /> },
    { name: 'Wishlist', path: '/dashboard/wishlist', icon: <Heart size={20} /> },
    { name: 'Analytics', path: '/dashboard/analytics', icon: <BarChart3 size={20} /> },
    { name: 'Profile', path: '/dashboard/profile', icon: <User size={20} /> },
    { name: 'Settings', path: '/dashboard/settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex font-sans">
      {/* Modern Sidebar */}
      <aside className="hidden lg:flex w-72 bg-white border-r border-gray-100 flex-col sticky top-0 h-screen z-40">
        <div className="p-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
              <LayoutGrid className="text-white" size={22} />
            </div>
            <div>
              <span className="font-black text-lg text-gray-900 leading-none block">MarketLink</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Buyer Portal</span>
            </div>
          </Link>
        </div>

        <nav className="flex-1 px-6 py-4 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 font-bold text-sm ${
                isActive(item.path)
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
              }`}
            >
              <span className={isActive(item.path) ? 'text-blue-600' : 'text-gray-400'}>
                {item.icon}
              </span>
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Sidebar Profile & Logout */}
        <div className="p-8 mt-auto border-t border-gray-50">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-gray-100 shadow-sm">
              <img
                src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || 'U'}&background=6366f1&color=fff`}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-black text-gray-900 leading-tight truncate">{user?.name || 'Elena Rostova'}</p>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Verified Buyer</p>
            </div>
            <button 
              onClick={handleLogout}
              className="p-2 text-gray-300 hover:text-red-500 transition-colors"
              title="Sign Out"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header */}
        <header className="lg:hidden h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <LayoutGrid className="text-white" size={18} />
            </div>
            <span className="font-black text-gray-900">MarketLink</span>
          </Link>
          <div className="flex items-center gap-3">
            <button className="p-2 text-gray-400">
              <Bell size={20} />
            </button>
            <img 
              src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || 'U'}&background=6366f1&color=fff`} 
              alt="Profile" 
              className="w-8 h-8 rounded-full border border-gray-100"
            />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

DashboardLayout.propTypes = {
  children: PropTypes.node.isRequired
};

export default DashboardLayout;