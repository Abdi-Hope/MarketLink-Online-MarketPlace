import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  ArrowUpRight, 
  ArrowDownRight, 
  Calendar, 
  Download,
  Filter,
  ArrowRight
} from 'lucide-react';
import { toast } from 'react-hot-toast';

const AnalyticsPage = () => {
    const stats = [
        { label: 'Total Spending', value: '$4,250.00', change: '+12.5%', icon: <ShoppingBag />, color: 'blue', trend: 'up' },
        { label: 'Orders Placed', value: '24', change: '+18.2%', icon: <BarChart3 />, color: 'indigo', trend: 'up' },
        { label: 'Unique Sellers', value: '12', change: '-2.4%', icon: <Users />, color: 'emerald', trend: 'down' },
        { label: 'Category Diversity', value: '8', change: '0%', icon: <TrendingUp />, color: 'amber', trend: 'neutral' },
    ];

    const handleExport = () => {
        toast.loading('Generating analytics report...');
        setTimeout(() => {
            toast.dismiss();
            toast.success('Report downloaded successfully!');
        }, 2000);
    };

    return (
        <div className="bg-[#F9FAFB] min-h-screen font-sans">
            {/* Header */}
            <div className="bg-white border-b border-gray-100 px-8 py-6 flex items-center justify-between sticky top-0 z-30">
                <div>
                    <h1 className="text-2xl font-black text-gray-900">Analytics</h1>
                    <p className="text-xs text-gray-400 font-bold">Deep dive into your shopping habits and spending</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-100 text-gray-700 rounded-xl text-sm font-bold hover:bg-gray-50 transition shadow-sm">
                        <Calendar size={16} /> Last 30 Days
                    </button>
                    <button
                        onClick={handleExport}
                        className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-black hover:scale-105 transition-all shadow-lg shadow-blue-100"
                    >
                        <Download size={16} /> Export Data
                    </button>
                </div>
            </div>

            <main className="max-w-[1400px] mx-auto p-8 space-y-8 animate-in fade-in duration-700">
                
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-[2rem] border border-gray-50 shadow-sm flex items-center gap-5 group hover:shadow-md transition-all">
                            <div className={`w-14 h-14 bg-${stat.color}-50 text-${stat.color}-500 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform`}>
                                {stat.icon}
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
                                <h3 className="text-2xl font-black text-gray-900 mt-0.5">{stat.value}</h3>
                                <div className="flex items-center gap-1.5 mt-1">
                                    <span className={`text-[10px] font-black flex items-center gap-0.5 ${stat.trend === 'up' ? 'text-green-500' : stat.trend === 'down' ? 'text-rose-500' : 'text-gray-400'}`}>
                                        {stat.trend === 'up' ? <ArrowUpRight size={10} /> : stat.trend === 'down' ? <ArrowDownRight size={10} /> : null}
                                        {stat.change}
                                    </span>
                                    <span className="text-[10px] text-gray-300 font-bold uppercase tracking-tighter">vs last month</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Spending Chart */}
                    <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm">
                        <div className="flex items-center justify-between mb-10">
                            <div>
                                <h3 className="text-xl font-black text-gray-900">Spending Overview</h3>
                                <p className="text-xs text-gray-400 font-bold">Monthly cash flow and purchase activity</p>
                            </div>
                            <div className="flex bg-gray-50 p-1 rounded-xl">
                                {['Weekly', 'Monthly', 'Yearly'].map(t => (
                                    <button key={t} className={`px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${t === 'Monthly' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>
                                        {t}
                                    </button>
                                ))}
                            </div>
                        </div>
                        
                        <div className="h-72 relative mt-10">
                            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                                <defs>
                                    <linearGradient id="spendGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                <path 
                                    d="M0,200 C100,180 200,240 300,150 C400,60 500,120 600,80 C700,40 800,100 900,50 L900,280 L0,280 Z" 
                                    fill="url(#spendGradient)"
                                />
                                <path 
                                    d="M0,200 C100,180 200,240 300,150 C400,60 500,120 600,80 C700,40 800,100 900,50" 
                                    fill="none" 
                                    stroke="#3b82f6" 
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                />
                                <circle cx="300" cy="150" r="5" fill="#3b82f6" stroke="white" strokeWidth="2" />
                            </svg>

                            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                                {[5000, 4000, 3000, 2000, 1000, 0].map(val => (
                                    <div key={val} className="w-full flex items-center gap-4">
                                        <span className="text-[10px] font-bold text-gray-200 w-8">${val}</span>
                                        <div className="h-px bg-gray-50 flex-1"></div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="flex justify-between px-10 mt-6 text-[10px] font-black text-gray-300 uppercase tracking-[0.2em]">
                            <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span>
                        </div>
                    </div>

                    {/* Category Breakdown */}
                    <div className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm">
                        <h3 className="text-xl font-black text-gray-900 mb-8">Top Categories</h3>
                        <div className="space-y-8">
                            {[
                                { name: 'Electronics', percent: 45, color: 'blue' },
                                { name: 'Fashion', percent: 25, color: 'indigo' },
                                { name: 'Home & Living', percent: 15, color: 'emerald' },
                                { name: 'Others', percent: 15, color: 'amber' },
                            ].map((cat, i) => (
                                <div key={i} className="group">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-xs font-black text-gray-700 uppercase tracking-widest">{cat.name}</span>
                                        <span className="text-xs font-black text-blue-600">{cat.percent}%</span>
                                    </div>
                                    <div className="w-full h-2 bg-gray-50 rounded-full overflow-hidden">
                                        <div 
                                            className={`h-full bg-${cat.color}-500 rounded-full transition-all duration-1000`} 
                                            style={{ width: `${cat.percent}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-12 pt-8 border-t border-gray-50">
                            <button className="w-full py-4 bg-gray-50 text-gray-400 hover:text-gray-900 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">
                                View Full Breakdown
                            </button>
                        </div>
                    </div>
                </div>

                {/* Insights Table */}
                <div className="bg-white rounded-[2.5rem] border border-gray-50 shadow-sm overflow-hidden">
                    <div className="p-8 border-b border-gray-50">
                        <h3 className="text-xl font-black text-gray-900">Recent Insights</h3>
                        <p className="text-xs text-gray-400 font-bold mt-1">Smart suggestions based on your purchase history</p>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gray-50/50">
                                    <th className="text-left px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Recommendation</th>
                                    <th className="text-left px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Potential Impact</th>
                                    <th className="text-left px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Priority</th>
                                    <th className="text-right px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {[
                                    { tip: 'Unused subscription detected in Electronics', impact: 'Save $15.00 / mo', status: 'High', color: 'rose' },
                                    { tip: '3 items in your wishlist have a significant price drop', impact: 'Save $45.00 total', status: 'Medium', color: 'blue' },
                                    { tip: 'Bulk purchase available for your recurring orders', impact: 'Save 12% on average', status: 'Low', color: 'emerald' },
                                ].map((item, i) => (
                                    <tr key={i} className="hover:bg-gray-50/30 transition-colors">
                                        <td className="px-8 py-6 text-sm font-bold text-gray-700">{item.tip}</td>
                                        <td className="px-8 py-6 text-sm font-black text-gray-900">{item.impact}</td>
                                        <td className="px-8 py-6">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-${item.color}-50 text-${item.color}-600 border border-${item.color}-100`}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <button className="p-2 text-gray-300 hover:text-blue-600 transition-colors">
                                                <ArrowRight size={20} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AnalyticsPage;
