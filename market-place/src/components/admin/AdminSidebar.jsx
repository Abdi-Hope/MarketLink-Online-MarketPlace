// src/components/admin/AdminSidebar.jsx
import React from 'react';
import {
  LayoutDashboard,
  Users,
  Package,
  ArrowLeftRight,
  BarChart3,
  Settings,
  Shield,
  LayoutGrid,
  LogOut
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';

const AdminSidebar = ({ activeTab, setActiveTab }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'users', label: 'Users', icon: <Users size={20} /> },
    { id: 'products', label: 'Products', icon: <Package size={20} /> },
    { id: 'transactions', label: 'Transactions', icon: <ArrowLeftRight size={20} /> },
    { id: 'reports', label: 'Reports', icon: <BarChart3 size={20} /> },
    { id: 'categories', label: 'Categories', icon: <LayoutGrid size={20} /> },
  ];

  return (
    <aside className="w-[260px] bg-white border-r border-gray-100 min-h-screen flex flex-col">
      {/* Header */}
      <div className="p-8 pb-4">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-100 transition-transform group-hover:scale-105">
            <Shield size={22} fill="currentColor" fillOpacity={0.2} />
          </div>
          <span className="text-xl font-bold text-gray-900 tracking-tight">MarketLink</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-8">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all font-medium ${activeTab === item.id
                  ? 'bg-blue-50 text-blue-600 shadow-sm'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                  }`}
              >
                <span className={`${activeTab === item.id ? 'text-blue-600' : 'text-gray-400'}`}>
                  {item.icon}
                </span>
                <span className="text-[15px]">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom Actions */}
      <div className="px-4 py-4 space-y-1">
        <button
          onClick={() => setActiveTab('settings')}
          className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all font-medium ${activeTab === 'settings'
            ? 'bg-blue-50 text-blue-600 shadow-sm'
            : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
            }`}
        >
          <Settings size={20} className={activeTab === 'settings' ? 'text-blue-600' : 'text-gray-400'} />
          <span className="text-[15px]">Settings</span>
        </button>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all font-medium text-red-500 hover:bg-red-50"
        >
          <LogOut size={20} className="text-red-400" />
          <span className="text-[15px]">Logout</span>
        </button>
      </div>

      {/* User Profile */}
      <div className="p-4 m-4 bg-gray-50 rounded-2xl flex items-center gap-3 group cursor-pointer hover:bg-gray-100 transition-colors">
        <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 border-2 border-white shadow-sm">
          <img
            src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || 'Admin'}&background=random`}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-gray-900 truncate">{user?.name || 'Alex Mercer'}</p>
          <p className="text-xs text-gray-500 font-medium truncate capitalize">{user?.role === 'admin' ? 'Super Admin' : user?.role}</p>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;