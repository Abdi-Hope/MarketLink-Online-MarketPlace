import React, { useState, useEffect } from 'react';
import AdminSidebar from '../components/admin/AdminSidebar';
import AdminStats from '../components/admin/AdminStats';
import UserManagement from '../components/admin/UserManagement';
import ProductApproval from '../components/admin/ProductApproval';
import TransactionLog from '../components/admin/TransactionLog';
import ReportGenerator from '../components/admin/ReportGenerator';
import SellerCategories from '../components/seller/SellerCategories';
import orderService from '../services/orderService';
import {
  Users,
  Package,
  Activity,
  Shield,
  LayoutGrid,
  ChevronRight,
  Settings,
  RefreshCw,
  BarChart3,
  Server,
  Database,
  Search
} from 'lucide-react';

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [statsData, setStatsData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        setLoading(true);
        const data = await orderService.getAdminStats();
        setStatsData(data);
      } catch (error) {
        console.error('Error fetching admin data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAdminData();
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header Section */}
            <div className="bg-white/50 backdrop-blur-sm p-8 rounded-[32px] border border-blue-50/50 shadow-sm shadow-blue-500/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
              <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold mb-4 border border-blue-100/50">
                    <Shield size={14} fill="currentColor" fillOpacity={0.2} />
                    Admin Control Center
                  </div>
                  <h2 className="text-4xl font-bold text-gray-900 tracking-tight mb-2">Platform Overview</h2>
                  <p className="text-gray-500 text-lg font-medium">Real-time performance and operational health across all shops</p>
                </div>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => window.location.reload()}
                    className="flex items-center gap-2 px-5 py-3 bg-white border border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition shadow-sm"
                  >
                    <RefreshCw size={18} />
                    Refresh
                  </button>
                  <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-500/20">
                    <BarChart3 size={18} />
                    Generate Audit
                  </button>
                </div>
              </div>
            </div>

            {/* Stats Section */}
            <AdminStats statsData={statsData} loading={loading} />

            {/* System and Security Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* System Status */}
              <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 p-8 hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">System Status</h3>
                    <p className="text-sm text-gray-500 font-medium">Live core infrastructure health</p>
                  </div>
                  <div className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-[10px] font-bold border border-green-100/50 flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                    All Systems Operational
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-5 bg-gray-50/50 rounded-2xl border border-gray-100">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-gray-500">
                        <Server size={22} />
                      </div>
                      <div>
                        <span className="block font-bold text-gray-900">API Gateway</span>
                        <span className="text-xs text-gray-500 font-medium">REST & Auth endpoints • 99.98% uptime</span>
                      </div>
                    </div>
                    <div className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-[10px] font-bold flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                      Operational
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-5 bg-gray-50/50 rounded-2xl border border-gray-100">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-gray-500">
                        <Database size={22} />
                      </div>
                      <div>
                        <span className="block font-bold text-gray-900">Database Engine</span>
                        <span className="text-xs text-gray-500 font-medium">Primary cluster & automated backups</span>
                      </div>
                    </div>
                    <div className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-[10px] font-bold flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                      Operational
                    </div>
                  </div>
                </div>
              </div>

              {/* Platform Security */}
              <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 p-8 hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">Platform Security</h3>
                    <p className="text-sm text-gray-500 font-medium">Priority moderation and verification tasks</p>
                  </div>
                  <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center border border-blue-100/50 shadow-sm shadow-blue-500/5">
                    <Shield size={20} />
                  </div>
                </div>

                <div className="space-y-2">
                  <button onClick={() => setActiveTab('users')} className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-2xl transition-all group group relative">
                    <div className="flex items-center gap-4 text-left">
                      <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Users size={18} />
                      </div>
                      <div>
                        <span className="block font-bold text-gray-900">Verify New Sellers</span>
                        <span className="text-[11px] text-gray-500 font-medium">Review identity & store onboarding requests</span>
                      </div>
                    </div>
                    <ChevronRight className="text-gray-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" size={20} />
                  </button>

                  <div className="h-px bg-gray-50 mx-4"></div>

                  <button onClick={() => setActiveTab('products')} className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-2xl transition-all group">
                    <div className="flex items-center gap-4 text-left">
                      <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Package size={18} />
                      </div>
                      <div>
                        <span className="block font-bold text-gray-900">Moderation Queue</span>
                        <span className="text-[11px] text-gray-500 font-medium">Approve or reject newly submitted products</span>
                      </div>
                    </div>
                    <ChevronRight className="text-gray-300 group-hover:text-amber-600 group-hover:translate-x-1 transition-all" size={20} />
                  </button>

                  <div className="h-px bg-gray-50 mx-4"></div>

                  <button onClick={() => setActiveTab('categories')} className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-2xl transition-all group">
                    <div className="flex items-center gap-4 text-left">
                      <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <LayoutGrid size={18} />
                      </div>
                      <div>
                        <span className="block font-bold text-gray-900">Manage Categories</span>
                        <span className="text-[11px] text-gray-500 font-medium">Update marketplace catalog taxonomy</span>
                      </div>
                    </div>
                    <ChevronRight className="text-gray-300 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'users': return <UserManagement />;
      case 'products': return <ProductApproval />;
      case 'transactions': return <TransactionLog />;
      case 'reports': return <ReportGenerator />;
      case 'categories': return <SellerCategories />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex font-sans selection:bg-blue-100 selection:text-blue-700">
      <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 max-h-screen overflow-y-auto p-8 lg:p-10 scrollbar-hide">
        <div className="max-w-[1600px] mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default AdminPage;