import React from 'react';
import { DollarSign, Users, Shield, Package } from 'lucide-react';

const AdminStats = ({ statsData, loading }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 animate-pulse h-40" />
        ))}
      </div>
    );
  }

  const stats = [
    { 
      label: 'Total Revenue', 
      value: `$${parseFloat(statsData?.totalRevenue || 148250).toLocaleString('en-US', { minimumFractionDigits: 2 })}`, 
      change: '+12.4% vs last week', 
      icon: <DollarSign size={20} className="text-blue-600" />, 
      color: 'bg-blue-50' 
    },
    { 
      label: 'Active Users', 
      value: (statsData?.totalUsers || 12840).toLocaleString(), 
      change: '+8.2% growth', 
      icon: <Users size={20} className="text-purple-600" />, 
      color: 'bg-purple-50' 
    },
    { 
      label: 'Pending Approvals', 
      value: '42 items', 
      change: '24 sellers, 18 products', 
      icon: <Shield size={20} className="text-amber-600" />, 
      color: 'bg-amber-50' 
    },
    { 
      label: 'Total Orders', 
      value: (statsData?.totalOrders || 3920).toLocaleString(), 
      change: '+14.1% increased', 
      icon: <Package size={20} className="text-green-600" />, 
      color: 'bg-green-50' 
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
          <div className="flex items-center justify-between mb-6">
            <p className="text-[15px] font-medium text-gray-500">{stat.label}</p>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
              {stat.icon}
            </div>
          </div>
          <div>
            <p className="text-3xl font-bold text-gray-900 tracking-tight">{stat.value}</p>
            <p className="text-[13px] font-semibold text-green-500 mt-2 flex items-center gap-1">
              <span className={stat.label === 'Pending Approvals' ? 'text-amber-500' : 'text-green-500'}>
                {stat.change}
              </span>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminStats;