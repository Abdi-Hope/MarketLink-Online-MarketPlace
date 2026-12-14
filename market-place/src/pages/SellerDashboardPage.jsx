import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import productService from '../services/productService';
import orderService from '../services/orderService';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { 
  DollarSign, 
  ShoppingBag, 
  CheckCircle2, 
  Tag, 
  Plus, 
  ArrowUpRight,
  ChevronRight,
  MoreVertical
} from 'lucide-react';

const SellerDashboardPage = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [statsData, productsData, ordersData] = await Promise.all([
          orderService.getSellerStats(),
          productService.getSellerProducts(),
          orderService.getSellerOrders()
        ]);
        setStats(statsData);
        setProducts(productsData.slice(0, 5));
        setOrders(ordersData.slice(0, 5));
      } catch (error) {
        console.error('Error fetching seller dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const getStockBadge = (stock) => {
    if (stock > 10) return <span className="px-2 py-0.5 rounded-md bg-green-50 text-green-600 text-[10px] font-bold border border-green-100">{stock} in stock</span>;
    if (stock > 0) return <span className="px-2 py-0.5 rounded-md bg-yellow-50 text-yellow-600 text-[10px] font-bold border border-yellow-100">{stock} in stock</span>;
    return <span className="px-2 py-0.5 rounded-md bg-red-50 text-red-600 text-[10px] font-bold border border-red-100">Out of stock</span>;
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered': return <span className="px-2.5 py-0.5 rounded-md bg-green-50 text-green-600 text-[10px] font-bold">Delivered</span>;
      case 'Shipped': return <span className="px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-600 text-[10px] font-bold">Shipped</span>;
      case 'Processing': return <span className="px-2.5 py-0.5 rounded-md bg-yellow-50 text-yellow-700 text-[10px] font-bold">Processing</span>;
      default: return <span className="px-2.5 py-0.5 rounded-md bg-gray-50 text-gray-600 text-[10px] font-bold">{status}</span>;
    }
  };

  if (loading) return <div className="min-h-[400px] flex items-center justify-center"><LoadingSpinner /></div>;

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-2">Seller Dashboard</h1>
          <p className="text-gray-500 font-medium">Manage your shop in real-time, track sales, and fulfill orders</p>
        </div>
        <button
          onClick={() => navigate('/seller/products')}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-sm hover:scale-105 transition-all shadow-xl shadow-blue-200 flex items-center gap-3"
        >
          <Plus size={20} strokeWidth={3} />
          List New Item
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Revenue */}
        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm group hover:shadow-md transition-all">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
              <DollarSign size={24} />
            </div>
          </div>
          <p className="text-sm font-bold text-gray-400 mb-1">Total Revenue</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-black text-gray-900">${(stats?.totalRevenue || 0).toLocaleString()}</h3>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="bg-green-50 text-green-600 text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1">
              <ArrowUpRight size={10} /> 14.8%
            </span>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">vs last month</span>
          </div>
        </div>

        {/* Orders */}
        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm group hover:shadow-md transition-all">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600">
              <ShoppingBag size={24} />
            </div>
          </div>
          <p className="text-sm font-bold text-gray-400 mb-1">Orders</p>
          <h3 className="text-3xl font-black text-gray-900">{stats?.totalOrders || 0}</h3>
          <div className="mt-4 flex items-center gap-2">
            <span className="bg-green-50 text-green-600 text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1">
              <ArrowUpRight size={10} /> 8.5%
            </span>
          </div>
        </div>

        {/* Items Sold */}
        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm group hover:shadow-md transition-all">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600">
              <CheckCircle2 size={24} />
            </div>
          </div>
          <p className="text-sm font-bold text-gray-400 mb-1">Items Sold</p>
          <h3 className="text-3xl font-black text-gray-900">{stats?.itemsSold || 0}</h3>
          <div className="mt-4 flex items-center gap-2">
            <span className="bg-green-50 text-green-600 text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1">
              <ArrowUpRight size={10} /> 11.2%
            </span>
          </div>
        </div>

        {/* Listings */}
        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm group hover:shadow-md transition-all">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 bg-yellow-50 rounded-2xl flex items-center justify-center text-yellow-600">
              <Tag size={24} />
            </div>
          </div>
          <p className="text-sm font-bold text-gray-400 mb-1">Listings</p>
          <h3 className="text-3xl font-black text-gray-900">{stats?.activeProducts || 0}</h3>
          <p className="mt-4 text-[10px] font-bold text-gray-400 uppercase tracking-tight">4 active drafts</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* My Items Section */}
        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-gray-50 flex justify-between items-center">
            <div>
              <h2 className="text-xl font-black text-gray-900 tracking-tight">My Items</h2>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Manage inventory & pricing</p>
            </div>
            <Link to="/seller/products" className="text-blue-600 font-black text-xs hover:underline flex items-center gap-1">
              View All <ChevronRight size={14} />
            </Link>
          </div>
          <div className="p-4 divide-y divide-gray-50">
            {products.length > 0 ? products.map(product => (
              <div key={product.id} className="p-4 flex items-center justify-between group hover:bg-gray-50/50 rounded-2xl transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gray-50 overflow-hidden border border-gray-100">
                    <img src={product.image_url} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-0.5">{product.name}</h3>
                    <p className="text-sm font-bold text-gray-400 tracking-tight">${Number(product.price).toFixed(2)}</p>
                  </div>
                </div>
                {getStockBadge(product.stock)}
              </div>
            )) : (
              <div className="py-20 text-center">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
                  <Package size={24} />
                </div>
                <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">No items listed yet</p>
              </div>
            )}
          </div>
        </div>

        {/* Recent Orders Section */}
        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-gray-50 flex justify-between items-center">
            <div>
              <h2 className="text-xl font-black text-gray-900 tracking-tight">Customer Orders</h2>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Recent purchases and fulfillment status</p>
            </div>
            <Link to="/seller/orders" className="text-blue-600 font-black text-xs hover:underline flex items-center gap-1">
              View All <ChevronRight size={14} />
            </Link>
          </div>
          <div className="p-4">
            <div className="space-y-2">
              {orders.length > 0 ? orders.map(order => (
                <div key={order.id} className="p-4 grid grid-cols-5 items-center hover:bg-gray-50/50 rounded-2xl transition-all group">
                  <div className="col-span-1">
                    <p className="text-xs font-bold text-gray-400 tracking-tight">#ORD-{order.id}</p>
                  </div>
                  <div className="col-span-1">
                    <p className="text-sm font-black text-gray-900 truncate pr-2">{order.customerName}</p>
                  </div>
                  <div className="col-span-1">
                    {getStatusBadge(order.status)}
                  </div>
                  <div className="col-span-1 text-center">
                    <p className="text-xs font-bold text-gray-400">{new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</p>
                  </div>
                  <div className="col-span-1 text-right">
                    <p className="text-sm font-black text-gray-900">${Number(order.sellerTotal).toFixed(2)}</p>
                  </div>
                </div>
              )) : (
                <div className="py-20 text-center">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
                    <ShoppingBag size={24} />
                  </div>
                  <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">No orders received yet</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDashboardPage;