import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  BarChart3,
  UserCircle,
  Settings,
  LogOut,
  Store,
  Bell,
  Users,
  Wallet,
  LayoutGrid
} from 'lucide-react';
import { useAuth } from '../../context/useAuth';
import { toast } from 'react-hot-toast';

const SellerLayout = ({ children }) => {
  const location = useLocation();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    try {
      logout();
      localStorage.clear();
      window.location.href = '/login';
      toast.success('Logged out successfully');
    } catch (error) {
      console.error('Logout error:', error);
      window.location.href = '/login';
    }
  };

  const menuItems = [
    { name: 'Dashboard', path: '/seller', icon: <LayoutDashboard size={20} /> },
    { name: 'My Items', path: '/seller/products', icon: <Package size={20} /> },
    { name: 'Orders', path: '/seller/orders', icon: <ShoppingCart size={20} /> },
    { name: 'Customers', path: '/seller/customers', icon: <Users size={20} /> },
    { name: 'Analytics', path: '/seller/analytics', icon: <BarChart3 size={20} /> },
    { name: 'Payouts & Balance', path: '/seller/payouts', icon: <Wallet size={20} /> },
    { name: 'Shop Settings', path: '/seller/settings', icon: <Settings size={20} /> },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-[#F0F4F8] p-4 md:p-8 font-sans">
      <div className="max-w-[1600px] mx-auto bg-white rounded-[2.5rem] shadow-2xl shadow-blue-900/5 overflow-hidden flex min-h-[calc(100vh-4rem)] border border-white">
        {/* Sidebar */}
        <aside className="w-72 bg-white border-r border-gray-100 flex flex-col">
          <div className="p-8">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                <LayoutGrid className="text-white" size={24} />
              </div>
              <div>
                <span className="font-black text-lg text-gray-900 leading-none block">MarketLink</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Seller Hub</span>
              </div>
            </Link>
          </div>

          <nav className="flex-1 px-6 space-y-2 py-4">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 font-bold text-sm ${isActive(item.path)
                  ? 'bg-blue-50 text-blue-600 shadow-sm'
                  : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
                  }`}
              >
                <span className={`${isActive(item.path) ? 'text-blue-600' : 'text-gray-400'}`}>
                  {item.icon}
                </span>
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="p-8 mt-auto border-t border-gray-50">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-gray-100 shadow-sm">
                <img
                  src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || 'S'}&background=6366f1&color=fff`}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="text-sm font-black text-gray-900 leading-tight">{user?.name || 'Elena Rostova'}</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Store Owner</p>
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
        <div className="flex-1 flex flex-col min-w-0 bg-[#F8FAFC]">
          <header className="h-20 px-10 flex items-center justify-between border-b border-gray-100 bg-white/50 backdrop-blur-sm">
            <div className="flex items-center gap-4">
              <div className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                <div className="w-1 h-1 bg-blue-600 rounded-full animate-pulse"></div>
                Seller Hub
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <button className="relative p-2 text-gray-400 hover:text-blue-600 transition-colors">
                <Bell size={20} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              <div className="h-8 w-[1px] bg-gray-100"></div>
              <Link
                to={`/store/${user?.name?.toLowerCase() || 'seller'}`}
                target="_blank"
                className="text-xs font-black text-blue-600 hover:underline"
              >
                View Live Store
              </Link>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto custom-scrollbar">
            <div className="p-10">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

SellerLayout.propTypes = {
  children: PropTypes.node.isRequired
};

export default SellerLayout;