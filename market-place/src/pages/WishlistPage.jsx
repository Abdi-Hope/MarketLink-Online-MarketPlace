import React, { useState } from 'react';
import { 
  ShoppingCart, 
  Trash2, 
  Share2, 
  Heart, 
  ArrowRight, 
  PackageX, 
  CheckCircle, 
  ExternalLink,
  Plus,
  ArrowUpRight,
  Bell
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const WishlistPage = () => {
  const navigate = useNavigate();
  const [wishlistItems, setWishlistItems] = useState([
    { id: 1, name: 'Premium Wireless Headphones', price: 199.99, rating: 4.8, status: 'Active', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200', inStock: true },
    { id: 2, name: 'Smart Watch Series X', price: 199.50, rating: 4.5, status: 'Active', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200', inStock: true },
    { id: 3, name: 'Organic Cotton T-Shirt', price: 19.99, rating: 4.2, status: 'In Stock', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200', inStock: true },
    { id: 4, name: 'Leather Crossbody Bag', price: 59.00, rating: 4.7, status: 'Limited', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=200', inStock: false },
    { id: 5, name: 'Gourmet Coffee Beans', price: 12.50, rating: 4.9, status: 'Out of stock', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=200', inStock: false },
  ]);

  const removeFromWishlist = (id, name) => {
    setWishlistItems(items => items.filter(item => item.id !== id));
    toast.success(`${name} removed from wishlist`);
  };

  const moveToCart = (item) => {
    if (item.inStock) {
      toast.success(`Added ${item.name} to cart!`);
      removeFromWishlist(item.id, item.name);
    }
  };

  const totalValue = wishlistItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="bg-[#F9FAFB] min-h-screen font-sans">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-8 py-6 flex items-center justify-between sticky top-0 z-30">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Wishlist</h1>
          <p className="text-xs text-gray-400 font-bold">Items you've saved for later</p>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => toast.success("Link copied to clipboard!")}
            className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-100 text-gray-700 rounded-xl text-sm font-bold hover:bg-gray-50 transition shadow-sm"
          >
            <Share2 size={16} /> Share List
          </button>
        </div>
      </div>

      <main className="max-w-[1400px] mx-auto p-8 space-y-8 animate-in fade-in duration-700">
        
        {wishlistItems.length > 0 ? (
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="xl:col-span-3 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {wishlistItems.map(item => (
                  <div key={item.id} className="bg-white rounded-[2.5rem] border border-gray-50 shadow-sm p-6 group hover:shadow-md transition-all">
                    <div className="relative aspect-square rounded-[2rem] overflow-hidden bg-gray-100 mb-6">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                      />
                      <button 
                        onClick={() => removeFromWishlist(item.id, item.name)}
                        className="absolute top-4 right-4 p-3 bg-white/80 backdrop-blur-md text-gray-400 hover:text-rose-500 rounded-2xl transition-colors shadow-sm"
                      >
                        <Trash2 size={18} />
                      </button>
                      {!item.inStock && (
                        <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px] flex items-center justify-center">
                          <span className="px-6 py-2 bg-white text-gray-900 text-xs font-black uppercase tracking-widest rounded-full shadow-xl">Out of Stock</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-black text-gray-900 leading-tight">{item.name}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] text-amber-500 font-black flex items-center gap-0.5">⭐ {item.rating}</span>
                            <span className="text-[10px] text-gray-300 font-bold tracking-widest uppercase tracking-tighter">• {item.status}</span>
                          </div>
                        </div>
                        <p className="text-xl font-black text-blue-600">${item.price.toFixed(2)}</p>
                      </div>

                      <div className="flex gap-2">
                        <button
                          disabled={!item.inStock}
                          onClick={() => moveToCart(item)}
                          className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-xs font-black transition-all ${
                            item.inStock 
                              ? 'bg-blue-600 text-white hover:scale-[1.02] shadow-lg shadow-blue-100' 
                              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          <ShoppingCart size={16} /> Add to Cart
                        </button>
                        <button
                          onClick={() => navigate(`/product/${item.id}`)}
                          className="p-3 bg-gray-50 text-gray-400 hover:text-gray-900 rounded-2xl transition-colors"
                        >
                          <ArrowUpRight size={20} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between p-8 bg-white rounded-[2.5rem] border border-gray-50 shadow-sm">
                <div>
                  <h4 className="text-lg font-black text-gray-900">Manage Wishlist</h4>
                  <p className="text-xs text-gray-400 font-bold">Bulk actions for your saved items</p>
                </div>
                <div className="flex gap-3">
                  <button 
                    onClick={() => {
                      const available = wishlistItems.filter(i => i.inStock);
                      if (available.length > 0) {
                        toast.success(`Moved ${available.length} items to cart!`);
                        setWishlistItems(items => items.filter(i => !i.inStock));
                      }
                    }}
                    className="px-6 py-3 bg-gray-900 text-white rounded-2xl text-xs font-black hover:bg-black transition-all"
                  >
                    Move All to Cart
                  </button>
                  <button 
                    onClick={() => {
                      if (window.confirm("Clear all items?")) {
                        setWishlistItems([]);
                        toast.success("Wishlist cleared");
                      }
                    }}
                    className="px-6 py-3 bg-rose-50 text-rose-500 rounded-2xl text-xs font-black hover:bg-rose-100 transition-all"
                  >
                    Clear All
                  </button>
                </div>
              </div>
            </div>

            {/* Sidebar Summary */}
            <div className="space-y-6">
              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm">
                <h3 className="text-xl font-black text-gray-900 mb-6">Summary</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total Items</span>
                    <span className="text-sm font-black text-gray-900">{wishlistItems.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Available</span>
                    <span className="text-sm font-black text-green-600">{wishlistItems.filter(i => i.inStock).length}</span>
                  </div>
                  <div className="h-px bg-gray-50 my-2"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-black text-gray-900 uppercase tracking-widest">Total Value</span>
                    <span className="text-2xl font-black text-blue-600">${totalValue.toFixed(2)}</span>
                  </div>
                </div>
                <button
                  onClick={() => navigate('/checkout')}
                  className="w-full mt-8 py-4 bg-blue-600 text-white rounded-[2rem] font-black shadow-xl shadow-blue-100 hover:scale-105 transition-all flex items-center justify-center gap-2"
                >
                  Buy Now <ArrowRight size={18} />
                </button>
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden group">
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                    <Bell size={24} className="text-white" />
                  </div>
                  <h4 className="text-lg font-black mb-2">Price Drop Alerts</h4>
                  <p className="text-blue-100 text-xs font-medium leading-relaxed mb-6">
                    Get notified immediately when any item in your wishlist goes on sale.
                  </p>
                  <button
                    onClick={() => toast.success('Price drop alerts enabled')}
                    className="w-full py-3 bg-white/20 hover:bg-white/30 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all backdrop-blur-md"
                  >
                    Enable Alerts
                  </button>
                </div>
                {/* Decorative element */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-1000"></div>
              </div>
            </div>
          </div>
        ) : (
          <div className="py-32 bg-white rounded-[3rem] border border-gray-100 text-center shadow-sm max-w-2xl mx-auto">
            <div className="w-24 h-24 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse shadow-inner shadow-rose-100">
              <Heart size={40} fill="currentColor" />
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-3">Your wishlist is empty</h2>
            <p className="text-gray-400 font-medium mb-10 text-lg px-8">
              Save your favorite items to keep track of them and buy them later.
            </p>
            <button
              onClick={() => navigate('/products')}
              className="px-12 py-4 bg-blue-600 text-white rounded-[2rem] font-black shadow-xl shadow-blue-100 hover:scale-105 transition-all flex items-center gap-3 mx-auto"
            >
              Explore Products <ArrowRight size={20} />
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default WishlistPage;
