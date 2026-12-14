import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { 
  ShoppingBag, 
  Search, 
  ChevronRight, 
  Package, 
  Clock, 
  CheckCircle2, 
  Truck, 
  XCircle,
  FileText,
  RotateCcw,
  MapPin,
  Download,
  Filter
} from 'lucide-react';
import orderService from '../services/orderService';
import LoadingSpinner from '../components/common/LoadingSpinner';

const OrdersPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all');
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const data = await orderService.getMyOrders();
        setOrders(data);
      } catch (err) {
        console.error('Error fetching orders:', err);
        setError('Failed to load your orders.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered': return <span className="px-3 py-1 rounded-full bg-green-50 text-green-600 text-[10px] font-black uppercase tracking-widest border border-green-100 flex items-center gap-1.5"><CheckCircle2 size={12} /> Delivered</span>;
      case 'Shipped': return <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest border border-blue-100 flex items-center gap-1.5"><Truck size={12} /> Shipped</span>;
      case 'Processing': return <span className="px-3 py-1 rounded-full bg-yellow-50 text-yellow-600 text-[10px] font-black uppercase tracking-widest border border-yellow-100 flex items-center gap-1.5"><Clock size={12} /> Processing</span>;
      case 'Pending': return <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-[10px] font-black uppercase tracking-widest border border-orange-100 flex items-center gap-1.5"><Clock size={12} /> Pending</span>;
      case 'Cancelled': return <span className="px-3 py-1 rounded-full bg-red-50 text-red-600 text-[10px] font-black uppercase tracking-widest border border-red-100 flex items-center gap-1.5"><XCircle size={12} /> Cancelled</span>;
      default: return <span className="px-3 py-1 rounded-full bg-gray-50 text-gray-600 text-[10px] font-black uppercase tracking-widest border border-gray-100">{status}</span>;
    }
  };

  const normalizeImageUrl = (url) => {
    if (!url) return 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=100';
    return url;
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-white"><LoadingSpinner /></div>;

  const filteredOrders = orders.filter(order => {
    const matchesTab = activeTab === 'all' || order.status.toLowerCase() === activeTab.toLowerCase();
    const matchesSearch = order.id.toString().includes(searchQuery) || order.status.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="bg-[#F9FAFB] min-h-screen font-sans">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-8 py-6 flex items-center justify-between sticky top-0 z-30">
        <div>
          <h1 className="text-2xl font-black text-gray-900">My Orders</h1>
          <p className="text-xs text-gray-400 font-bold">Track and manage your marketplace purchases</p>
        </div>

        <div className="flex items-center gap-6">
          <div className="relative group hidden md:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={16} />
            <input 
              type="text" 
              placeholder="Search orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none w-64 text-sm font-medium transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-100 text-gray-700 rounded-xl text-sm font-bold hover:bg-gray-50 transition shadow-sm">
            <Download size={16} /> Export
          </button>
        </div>
      </div>

      <main className="max-w-[1400px] mx-auto p-8 space-y-8 animate-in fade-in duration-700">
        
        {/* Order Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'Total Orders', value: orders.length, icon: <ShoppingBag />, color: 'blue' },
            { label: 'Total Spent', value: `$${orders.reduce((sum, o) => sum + Number(o.total_amount), 0).toFixed(0)}`, icon: <Package />, color: 'emerald' },
            { label: 'In Transit', value: orders.filter(o => o.status === 'Shipped').length, icon: <Truck />, color: 'amber' },
            { label: 'Completed', value: orders.filter(o => o.status === 'Delivered').length, icon: <CheckCircle2 />, color: 'indigo' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-[2rem] border border-gray-50 shadow-sm flex items-center gap-4">
              <div className={`w-12 h-12 bg-${stat.color}-50 text-${stat.color}-600 rounded-2xl flex items-center justify-center`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
                <h3 className="text-xl font-black text-gray-900">{stat.value}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-xl text-xs font-black capitalize transition-all border ${
                activeTab === tab 
                  ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100' 
                  : 'bg-white text-gray-400 border-gray-100 hover:text-gray-600 hover:bg-gray-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {filteredOrders.length > 0 ? filteredOrders.map(order => (
            <div key={order.id} className="bg-white rounded-[2.5rem] border border-gray-50 shadow-sm overflow-hidden group">
              {/* Order Card Header */}
              <div className="p-8 border-b border-gray-50 bg-[#F9FAFB]/50 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-blue-600 shadow-sm border border-gray-100">
                    <ShoppingBag size={24} />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-lg font-black text-gray-900">Order #ORD-{order.id}</h3>
                      {getStatusBadge(order.status)}
                    </div>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-tight">
                      Placed on {new Date(order.created_at).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right mr-4 hidden md:block">
                    <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Total Amount</p>
                    <p className="text-xl font-black text-gray-900">${Number(order.total_amount).toFixed(2)}</p>
                  </div>
                  <button 
                    onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                    className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-100 text-blue-600 rounded-2xl text-xs font-black hover:bg-blue-50 transition-all shadow-sm"
                  >
                    {expandedOrder === order.id ? 'Hide Details' : 'View Details'}
                  </button>
                </div>
              </div>

              {/* Collapsible Details Area */}
              {expandedOrder === order.id && (
                <div className="p-8 animate-in slide-in-from-top-4 duration-500">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Items List */}
                    <div className="space-y-6">
                      <h4 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Order Items ({order.products?.length || 0})</h4>
                      <div className="space-y-4">
                        {order.products?.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between p-4 bg-gray-50/50 rounded-[2rem] border border-gray-100">
                            <div className="flex items-center gap-4">
                              <div className="w-16 h-16 rounded-2xl bg-white overflow-hidden border border-gray-100">
                                <img src={normalizeImageUrl(item.image_url)} alt={item.name} className="w-full h-full object-cover" />
                              </div>
                              <div>
                                <h5 className="font-bold text-gray-900">{item.name}</h5>
                                <p className="text-xs text-gray-400 font-bold">Qty: {item.quantity} × ${Number(item.price).toFixed(2)}</p>
                              </div>
                            </div>
                            <p className="font-black text-gray-900">${(item.quantity * item.price).toFixed(2)}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Delivery Info */}
                    <div className="space-y-8">
                      <div>
                        <h4 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Shipping Destination</h4>
                        <div className="bg-blue-50/30 p-6 rounded-[2rem] border border-blue-100/30 space-y-3">
                          <div className="flex items-start gap-4">
                            <MapPin className="text-blue-500 mt-1" size={18} />
                            <div>
                              <p className="text-sm font-bold text-gray-900 mb-1">Mailing Address</p>
                              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                                {order.shipping_address}<br />
                                {order.city}, {order.state} {order.zip_code}<br />
                                {order.country}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gray-50/50 p-6 rounded-[2rem] border border-gray-100">
                          <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest mb-1">Payment Method</p>
                          <p className="text-xs font-black text-gray-900 capitalize">{order.payment_method}</p>
                        </div>
                        <div className="bg-gray-50/50 p-6 rounded-[2rem] border border-gray-100">
                          <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest mb-1">Estimated Delivery</p>
                          <p className="text-xs font-black text-green-600">3-5 Business Days</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Action Bar */}
              <div className="p-4 px-8 border-t border-gray-50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-2 px-5 py-2 text-xs font-bold text-gray-400 hover:text-blue-600 transition-colors">
                    <FileText size={14} /> Download Invoice
                  </button>
                  <button className="flex items-center gap-2 px-5 py-2 text-xs font-bold text-gray-400 hover:text-blue-600 transition-colors">
                    <RotateCcw size={14} /> Buy Again
                  </button>
                </div>
                {order.status === 'Pending' && (
                  <button className="text-xs font-black text-red-400 hover:text-red-600 transition-colors uppercase tracking-widest">
                    Cancel Order
                  </button>
                )}
              </div>
            </div>
          )) : (
            <div className="py-32 bg-white rounded-[3rem] border border-gray-100 text-center shadow-sm">
              <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-200">
                <ShoppingBag size={40} />
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-2">No orders found</h3>
              <p className="text-gray-400 font-medium mb-8">Start exploring the marketplace to find great deals!</p>
              <button 
                onClick={() => navigate('/products')}
                className="px-10 py-4 bg-blue-600 text-white rounded-[2rem] font-black shadow-xl shadow-blue-100 hover:scale-105 transition-all"
              >
                Start Shopping
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default OrdersPage;