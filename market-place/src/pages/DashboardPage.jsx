import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/useAuth';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { 
  User, 
  Settings, 
  ShoppingBag, 
  Heart, 
  Search,
  Bell,
  Filter,
  Download,
  ChevronRight,
  Plus,
  ArrowUpRight
} from 'lucide-react';
import orderService from '../services/orderService';
import productService from '../services/productService';
import LoadingSpinner from '../components/common/LoadingSpinner';

const DashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        // Mocking some data for the UI as per the image
        setStats({
          totalOrders: 12,
          ordersTrend: 8,
          wishlistCount: 24,
          wishlistTrend: 12,
          profileProgress: 100,
          settingsProgress: 75
        });
        
        // Fetch actual orders if possible
        try {
          const ordersData = await orderService.getMyOrders();
          setOrders(ordersData.slice(0, 5));
        } catch (err) {
          console.error('Error fetching orders:', err);
        }

        // Mock wishlist items for "Saved Top Products"
        setWishlist([
          { id: 1, name: 'Premium Wireless Headphones', price: 199.99, rating: 4.8, status: 'Active', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100' },
          { id: 2, name: 'Smart Watch Series X', price: 199.50, rating: 4.5, status: 'Active', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100' },
          { id: 3, name: 'Organic Cotton T-Shirt', price: 19.99, rating: 4.2, status: 'In Stock', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100' },
          { id: 4, name: 'Leather Crossbody Bag', price: 59.00, rating: 4.7, status: 'Limited', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=100' },
        ]);

      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-white"><LoadingSpinner /></div>;

  return (
    <div className="bg-[#F9FAFB] min-h-screen font-sans">
      {/* Top Navigation / Overview Header */}
      <div className="bg-white border-b border-gray-100 px-8 py-4 flex items-center justify-between sticky top-0 z-30">
        <div>
          <h1 className="text-xl font-black text-gray-900">Overview</h1>
          <p className="text-xs text-gray-400 font-bold">Welcome back to your marketplace</p>
        </div>

        <div className="flex items-center gap-8">
          {/* Search Bar */}
          <div className="relative group hidden md:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={16} />
            <input 
              type="text" 
              placeholder="Search anything..."
              className="pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none w-80 text-sm font-medium transition-all"
            />
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center bg-gray-50 p-1 rounded-xl">
            {['Overview', 'Orders', 'Wishlist', 'Settings'].map((tab) => (
              <button 
                key={tab}
                className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${tab === 'Overview' ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-gray-500 hover:text-gray-900'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* User Section */}
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-400 hover:text-blue-600 transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3">
              <img 
                src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || 'U'}&background=6366f1&color=fff`} 
                alt="Profile" 
                className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
              />
              <span className="text-sm font-black text-gray-900 hidden lg:block">{user?.name || 'Elena Rostova'}</span>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-[1600px] mx-auto p-8 space-y-8 animate-in fade-in duration-700">
        
        {/* Welcome Card */}
        <div className="bg-gradient-to-r from-blue-50/50 via-white to-blue-50/50 p-8 rounded-[2.5rem] border border-blue-100/30 shadow-sm flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-black text-gray-900 mb-1 flex items-center gap-3">
              <span role="img" aria-label="wave">👋</span> Welcome back, {user?.name?.split(' ')[0] || 'Elena'}!
            </h2>
            <p className="text-gray-500 font-medium">Here is what's happening with your account today.</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-100 text-gray-700 rounded-xl text-sm font-bold hover:bg-gray-50 transition shadow-sm">
              <Filter size={16} /> Filter
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-100 text-gray-700 rounded-xl text-sm font-bold hover:bg-gray-50 transition shadow-sm">
              <Download size={16} /> Export Data
            </button>
          </div>
        </div>

        {/* Top Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Profile Card */}
          <div className="bg-white p-6 rounded-[2rem] border border-gray-50 shadow-sm group hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Profile</p>
                <h3 className="text-2xl font-black text-gray-900">Active</h3>
                <p className="text-[10px] text-gray-400 font-bold mt-1">View and edit your profile</p>
              </div>
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                <User size={22} />
              </div>
            </div>
            <div className="w-full bg-gray-50 h-1.5 rounded-full overflow-hidden">
              <div className="bg-blue-600 h-full rounded-full w-full"></div>
            </div>
            <p className="text-[10px] text-right font-black text-gray-400 mt-2">100%</p>
          </div>

          {/* Settings Card */}
          <div className="bg-white p-6 rounded-[2rem] border border-gray-50 shadow-sm group hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Settings</p>
                <h3 className="text-2xl font-black text-gray-900">Updated</h3>
                <p className="text-[10px] text-gray-400 font-bold mt-1">Account settings</p>
              </div>
              <div className="w-12 h-12 bg-gray-50 text-gray-400 rounded-2xl flex items-center justify-center">
                <Settings size={22} />
              </div>
            </div>
            <div className="w-full bg-gray-50 h-1.5 rounded-full overflow-hidden">
              <div className="bg-blue-400 h-full rounded-full" style={{width: '75%'}}></div>
            </div>
            <p className="text-[10px] text-right font-black text-gray-400 mt-2">75%</p>
          </div>

          {/* My Orders Card */}
          <div className="bg-white p-6 rounded-[2rem] border border-gray-50 shadow-sm group hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">My Orders</p>
                <div className="flex items-center gap-2">
                  <h3 className="text-2xl font-black text-gray-900">{stats?.totalOrders || 0}</h3>
                  <span className="text-[10px] text-green-500 font-black">+8% this month</span>
                </div>
                <p className="text-[10px] text-gray-400 font-bold mt-1">Track your orders</p>
              </div>
              <div className="w-12 h-12 bg-green-50 text-green-500 rounded-2xl flex items-center justify-center">
                <ShoppingBag size={22} />
              </div>
            </div>
            <div className="w-full bg-gray-50 h-1.5 rounded-full overflow-hidden">
              <div className="bg-green-400 h-full rounded-full" style={{width: '65%'}}></div>
            </div>
            <p className="text-[10px] text-right font-black text-gray-400 mt-2">65%</p>
          </div>

          {/* Wishlist Card */}
          <div className="bg-white p-6 rounded-[2rem] border border-gray-50 shadow-sm group hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Wishlist</p>
                <div className="flex items-center gap-2">
                  <h3 className="text-2xl font-black text-gray-900">{stats?.wishlistCount || 0}</h3>
                  <span className="text-[10px] text-blue-500 font-black">+12% added</span>
                </div>
                <p className="text-[10px] text-gray-400 font-bold mt-1">View saved items</p>
              </div>
              <div className="w-12 h-12 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center">
                <Heart size={22} />
              </div>
            </div>
            <div className="w-full bg-gray-50 h-1.5 rounded-full overflow-hidden">
              <div className="bg-blue-600 h-full rounded-full" style={{width: '80%'}}></div>
            </div>
            <p className="text-[10px] text-right font-black text-gray-400 mt-2">80%</p>
          </div>
        </div>

        {/* Analytics & Top Products */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Spend Analytics */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm relative overflow-hidden">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-xl font-black text-gray-900">Spend & Activity Analytics</h3>
                <p className="text-xs text-gray-400 font-bold">Monthly overview</p>
              </div>
              <select className="bg-gray-50 border border-gray-100 rounded-xl px-3 py-1.5 text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500">
                <option>Last 30 Days</option>
                <option>Last 6 Months</option>
              </select>
            </div>
            
            {/* Smooth Line Chart Visualization */}
            <div className="h-64 relative mt-10">
              <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* The Area */}
                <path 
                  d="M0,200 C50,180 150,220 250,150 C350,80 450,120 550,160 C650,200 750,100 800,50 L800,250 L0,250 Z" 
                  fill="url(#chartGradient)"
                  className="transition-all duration-1000"
                />
                {/* The Line */}
                <path 
                  d="M0,200 C50,180 150,220 250,150 C350,80 450,120 550,160 C650,200 750,100 800,50" 
                  fill="none" 
                  stroke="#3b82f6" 
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {/* Interaction Point */}
                <g className="cursor-pointer">
                  <circle cx="250" cy="150" r="6" fill="#3b82f6" stroke="white" strokeWidth="2" />
                  <foreignObject x="210" y="100" width="80" height="40">
                    <div className="bg-white px-3 py-1 rounded-lg shadow-xl border border-gray-100 text-[10px] font-black text-center">
                      $1,240.50
                    </div>
                  </foreignObject>
                </g>
              </svg>

              {/* Grid Lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                {[2000, 1500, 1000, 500, 0].map(val => (
                  <div key={val} className="w-full flex items-center gap-4">
                    <span className="text-[10px] font-bold text-gray-300 w-8">${val}</span>
                    <div className="h-px bg-gray-50 flex-1"></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-between px-10 mt-4">
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'].map(m => (
                <span key={m} className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{m}</span>
              ))}
            </div>
          </div>

          {/* Saved Top Products */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-xl font-black text-gray-900">Saved Top Products</h3>
                <p className="text-xs text-gray-400 font-bold">Your most viewed and saved items</p>
              </div>
              <Link to="/dashboard/wishlist" className="text-xs font-black text-blue-600 hover:underline">View All</Link>
            </div>
            <div className="space-y-4">
              {wishlist.map(item => (
                <div key={item.id} className="flex items-center justify-between group p-3 hover:bg-gray-50 rounded-2xl transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gray-100 overflow-hidden border border-gray-50">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-gray-900">{item.name}</h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs font-bold text-gray-400">${item.price}</span>
                        <span className="text-[10px] text-amber-500 font-black flex items-center gap-0.5">⭐ {item.rating}</span>
                        <span className="text-[10px] text-gray-300 font-bold">• {item.status}</span>
                      </div>
                    </div>
                  </div>
                  <button className="p-2 text-gray-300 hover:text-rose-500 transition-colors">
                    <Heart size={18} fill={item.id === 1 ? 'currentColor' : 'none'} className={item.id === 1 ? 'text-rose-500' : ''} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Orders Table */}
        <div className="bg-white rounded-[2.5rem] border border-gray-50 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-black text-gray-900">Recent Orders</h3>
              <p className="text-xs text-gray-400 font-bold">Track and manage your recent marketplace orders</p>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => navigate('/products')}
                className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-black hover:scale-105 transition-all shadow-lg shadow-blue-100"
              >
                <Plus size={18} /> New Order
              </button>
              <button className="flex items-center gap-2 px-6 py-2.5 bg-gray-50 text-gray-700 border border-gray-100 rounded-xl text-sm font-black hover:bg-gray-100 transition shadow-sm">
                <Download size={18} /> Export
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50/50">
                  <th className="text-left px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Order ID</th>
                  <th className="text-left px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Product</th>
                  <th className="text-left px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Date</th>
                  <th className="text-left px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                  <th className="text-left px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Amount</th>
                  <th className="text-right px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {orders.length > 0 ? orders.map(order => (
                  <tr key={order.id} className="hover:bg-gray-50/30 transition-colors">
                    <td className="px-8 py-6 text-sm font-bold text-gray-400">#ORD-{order.id}</td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gray-100"></div>
                        <span className="text-sm font-black text-gray-900">{order.items?.[0]?.product_name || 'Product Item'}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-sm font-bold text-gray-400">
                      {new Date(order.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                        order.status === 'Delivered' ? 'bg-green-50 text-green-600' : 
                        order.status === 'Shipped' ? 'bg-blue-50 text-blue-600' : 
                        'bg-yellow-50 text-yellow-600'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-sm font-black text-gray-900">${Number(order.total_amount).toFixed(2)}</td>
                    <td className="px-8 py-6 text-right">
                      <button className="text-[10px] font-black text-blue-600 hover:underline uppercase tracking-widest">View Details</button>
                    </td>
                  </tr>
                )) : (
                  [3042, 3041, 3040, 3039].map(id => (
                    <tr key={id} className="hover:bg-gray-50/30 transition-colors">
                      <td className="px-8 py-6 text-sm font-bold text-gray-400">#ORD-{id}</td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-gray-100"></div>
                          <span className="text-sm font-black text-gray-900">
                            {id === 3042 ? 'Wireless Headphones' : id === 3041 ? 'Smart Watch Series X' : id === 3040 ? 'Organic Cotton T-Shirt' : 'Leather Crossbody Bag'}
                          </span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-sm font-bold text-gray-400">Oct 14, 2026</td>
                      <td className="px-8 py-6">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                          id === 3042 || id === 3039 ? 'bg-green-50 text-green-600' : 
                          id === 3041 ? 'bg-blue-50 text-blue-600' : 
                          'bg-yellow-50 text-yellow-600'
                        }`}>
                          {id === 3042 || id === 3039 ? 'Delivered' : id === 3041 ? 'Shipped' : 'Processing'}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-sm font-black text-gray-900">${id === 3042 ? '199.99' : id === 3041 ? '199.50' : id === 3040 ? '19.99' : '59.00'}</td>
                      <td className="px-8 py-6 text-right">
                        <button className="text-[10px] font-black text-blue-600 hover:underline uppercase tracking-widest">View Details</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;