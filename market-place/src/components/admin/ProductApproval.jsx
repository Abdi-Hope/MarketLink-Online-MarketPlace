import React, { useState } from 'react';
import { CheckCircle2, XCircle, Eye, Shield, Package, Clock, DollarSign } from 'lucide-react';

const ProductApproval = () => {
  const [pendingProducts, setPendingProducts] = useState([
    { id: 1, name: 'Wireless Earbuds Pro', seller: 'TechGadgets', price: 89.99, submitted: '2 hours ago' },
    { id: 2, name: 'Organic Cotton T-Shirt', seller: 'EcoWear', price: 24.99, submitted: '5 hours ago' },
    { id: 3, name: 'Smart Home Camera', seller: 'SecureHome', price: 129.99, submitted: '1 day ago' },
    { id: 4, name: 'Yoga Mat Premium', seller: 'FitLife', price: 34.99, submitted: '2 days ago' },
  ]);

  const handleApprove = (id) => {
    setPendingProducts(products => products.filter(p => p.id !== id));
  };

  const handleReject = (id) => {
    setPendingProducts(products => products.filter(p => p.id !== id));
  };

  return (
    <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 overflow-hidden animate-in fade-in duration-500">
      <div className="p-8 border-b border-gray-50 bg-[#F8FAFC]/50">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 tracking-tight">Moderation Queue</h3>
            <p className="text-sm text-gray-500 font-medium mt-1">Review and approve new marketplace listings</p>
          </div>
          <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center border border-amber-100/50 shadow-sm shadow-amber-500/5">
            <Package size={22} />
          </div>
        </div>
      </div>
      
      <div className="overflow-x-auto scrollbar-hide">
        <table className="w-full">
          <thead>
            <tr className="bg-[#F8FAFC]/30 border-b border-gray-50">
              <th className="text-left py-5 px-8 text-xs font-bold text-gray-400 uppercase tracking-widest">Product Details</th>
              <th className="text-left py-5 px-8 text-xs font-bold text-gray-400 uppercase tracking-widest">Seller</th>
              <th className="text-left py-5 px-8 text-xs font-bold text-gray-400 uppercase tracking-widest">Price</th>
              <th className="text-left py-5 px-8 text-xs font-bold text-gray-400 uppercase tracking-widest">Submission</th>
              <th className="text-right py-5 px-8 text-xs font-bold text-gray-400 uppercase tracking-widest">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {pendingProducts.map((product) => (
              <tr key={product.id} className="hover:bg-[#F8FAFC]/50 transition-colors group">
                <td className="py-6 px-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 border border-gray-100 group-hover:scale-110 transition-transform">
                      <Package size={20} />
                    </div>
                    <div className="font-bold text-gray-900">{product.name}</div>
                  </div>
                </td>
                <td className="py-6 px-8 text-sm text-gray-600 font-medium">{product.seller}</td>
                <td className="py-6 px-8">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-bold border border-green-100/50">
                    <DollarSign size={12} />
                    {product.price.toFixed(2)}
                  </div>
                </td>
                <td className="py-6 px-8">
                  <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                    <Clock size={14} className="text-gray-400" />
                    {product.submitted}
                  </div>
                </td>
                <td className="py-6 px-8">
                  <div className="flex items-center justify-end gap-3">
                    <button
                      onClick={() => handleApprove(product.id)}
                      className="p-2.5 bg-green-50 text-green-600 rounded-xl hover:bg-green-600 hover:text-white transition-all shadow-sm border border-green-100/50"
                      title="Approve Listing"
                    >
                      <CheckCircle2 size={18} />
                    </button>
                    <button
                      onClick={() => handleReject(product.id)}
                      className="p-2.5 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm border border-red-100/50"
                      title="Reject Listing"
                    >
                      <XCircle size={18} />
                    </button>
                    <button 
                      className="p-2.5 bg-gray-50 text-gray-400 rounded-xl hover:bg-gray-200 hover:text-gray-700 transition-all border border-gray-100"
                      title="View Details"
                    >
                      <Eye size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {pendingProducts.length === 0 && (
        <div className="text-center py-20">
          <Shield className="mx-auto mb-4 opacity-10 text-gray-400" size={64} />
          <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">No pending approvals</p>
        </div>
      )}
    </div>
  );
};

export default ProductApproval;