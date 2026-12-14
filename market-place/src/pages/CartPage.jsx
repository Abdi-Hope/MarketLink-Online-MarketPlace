import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, 
  Trash2, 
  ChevronRight, 
  ArrowLeft, 
  CreditCard, 
  ShieldCheck, 
  Truck,
  Plus,
  Minus,
  X
} from 'lucide-react';
import { useCart } from '../context/useCart';
import { useAuth } from '../context/useAuth';
import { toast } from 'react-hot-toast';
import LoadingSpinner from '../components/common/LoadingSpinner';

const CartPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    cartItems,
    loading,
    updateQuantity,
    removeItem,
    clearCart,
    getCartTotals
  } = useCart();

  const [localLoading, setLocalLoading] = useState(false);

  const totals = getCartTotals();
  const { subtotal, shipping, tax, total, totalItems } = totals;

  const handleQuantityChange = async (id, currentQty, delta) => {
    const newQty = currentQty + delta;
    if (newQty < 1) {
      handleRemoveItem(id);
      return;
    }
    setLocalLoading(true);
    try {
      await updateQuantity(id, newQty);
    } catch (err) {
      toast.error('Failed to update quantity');
    } finally {
      setLocalLoading(false);
    }
  };

  const handleRemoveItem = async (id) => {
    if (globalThis.confirm('Remove this item from cart?')) {
      setLocalLoading(true);
      try {
        await removeItem(id);
        toast.success('Item removed');
      } catch (err) {
        toast.error('Failed to remove item');
      } finally {
        setLocalLoading(false);
      }
    }
  };

  const handleClearCart = async () => {
    if (globalThis.confirm('Clear entire cart?')) {
      setLocalLoading(true);
      try {
        await clearCart();
        toast.success('Cart cleared');
      } catch (err) {
        toast.error('Failed to clear cart');
      } finally {
        setLocalLoading(false);
      }
    }
  };

  if (loading || localLoading) return <div className="min-h-screen flex items-center justify-center bg-white"><LoadingSpinner /></div>;

  return (
    <div className="bg-[#F9FAFB] min-h-screen font-sans">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-8 py-6 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-6">
          <button onClick={() => navigate(-1)} className="p-2.5 hover:bg-gray-50 rounded-xl transition-colors text-gray-400">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-black text-gray-900">Your Cart</h1>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{totalItems} Items Selected</p>
          </div>
        </div>
        <button 
          onClick={handleClearCart}
          disabled={!cartItems?.length}
          className="text-xs font-black text-rose-400 hover:text-rose-600 transition-colors uppercase tracking-widest disabled:opacity-30"
        >
          Clear Cart
        </button>
      </div>

      <main className="max-w-[1400px] mx-auto p-8 animate-in fade-in duration-700">
        {!cartItems || cartItems.length === 0 ? (
          <div className="py-32 bg-white rounded-[3rem] border border-gray-100 text-center shadow-sm max-w-2xl mx-auto">
            <div className="w-24 h-24 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner shadow-blue-100">
              <ShoppingBag size={40} />
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-3">Your cart is empty</h2>
            <p className="text-gray-400 font-medium mb-10 text-lg px-8">
              Looks like you haven't added anything yet. Explore our latest deals!
            </p>
            <button
              onClick={() => navigate('/products')}
              className="px-12 py-4 bg-blue-600 text-white rounded-[2rem] font-black shadow-xl shadow-blue-100 hover:scale-105 transition-all flex items-center gap-3 mx-auto"
            >
              Start Shopping <ChevronRight size={20} />
            </button>
          </div>
        ) : (
          <div className="flex flex-col xl:flex-row gap-10">
            {/* Items List */}
            <div className="xl:flex-1 space-y-6">
              {cartItems.map((item) => (
                <div key={item.id || item.productId} className="bg-white p-6 rounded-[2.5rem] border border-gray-50 shadow-sm flex items-center gap-8 group">
                  <div className="w-32 h-32 rounded-[2rem] overflow-hidden bg-gray-50 border border-gray-100 relative">
                    <img 
                      src={item.image || item.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200'} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-lg font-black text-gray-900 truncate pr-4">{item.name || item.title}</h3>
                        <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest mt-1">
                          Category: {item.category || 'General'}
                        </p>
                      </div>
                      <p className="text-xl font-black text-gray-900">${(item.price * (item.quantity || 1)).toFixed(2)}</p>
                    </div>

                    <div className="flex items-center justify-between mt-6">
                      <div className="flex items-center bg-gray-50 p-1 rounded-xl border border-gray-100">
                        <button 
                          onClick={() => handleQuantityChange(item.id || item.productId, item.quantity || 1, -1)}
                          className="p-2 hover:bg-white hover:text-blue-600 rounded-lg transition-all"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-12 text-center text-sm font-black text-gray-900">{item.quantity || 1}</span>
                        <button 
                          onClick={() => handleQuantityChange(item.id || item.productId, item.quantity || 1, 1)}
                          className="p-2 hover:bg-white hover:text-blue-600 rounded-lg transition-all"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <div className="flex items-center gap-4">
                        <button className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline">Save for later</button>
                        <button 
                          onClick={() => handleRemoveItem(item.id || item.productId)}
                          className="p-2.5 text-gray-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Checkout Sidebar */}
            <div className="xl:w-96 space-y-6">
              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm sticky top-28">
                <h3 className="text-xl font-black text-gray-900 mb-8">Order Summary</h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Subtotal</span>
                    <span className="text-sm font-black text-gray-900">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Estimated Shipping</span>
                    <span className="text-sm font-black text-green-600">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Tax (8%)</span>
                    <span className="text-sm font-black text-gray-900">${tax.toFixed(2)}</span>
                  </div>
                  <div className="h-px bg-gray-50 my-2"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-black text-gray-900 uppercase tracking-widest">Total Amount</span>
                    <span className="text-2xl font-black text-blue-600">${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="mt-10 space-y-4">
                  <button
                    onClick={() => navigate('/checkout')}
                    className="w-full py-4 bg-blue-600 text-white rounded-[2rem] font-black shadow-xl shadow-blue-100 hover:scale-105 transition-all flex items-center justify-center gap-3"
                  >
                    Checkout Now <CreditCard size={18} />
                  </button>
                  <button
                    onClick={() => navigate('/products')}
                    className="w-full py-4 bg-gray-50 text-gray-600 rounded-[2rem] font-black hover:bg-gray-100 transition-all flex items-center justify-center gap-2"
                  >
                    Continue Shopping
                  </button>
                </div>

                <div className="mt-10 grid grid-cols-2 gap-4">
                  <div className="bg-gray-50/50 p-4 rounded-2xl flex flex-col items-center text-center gap-2 border border-gray-50">
                    <ShieldCheck size={20} className="text-blue-500" />
                    <span className="text-[10px] font-black text-gray-400 uppercase leading-tight">Secure Payment</span>
                  </div>
                  <div className="bg-gray-50/50 p-4 rounded-2xl flex flex-col items-center text-center gap-2 border border-gray-50">
                    <Truck size={20} className="text-emerald-500" />
                    <span className="text-[10px] font-black text-gray-400 uppercase leading-tight">Fast Delivery</span>
                  </div>
                </div>
              </div>

              {/* Promo Code Box */}
              <div className="bg-white p-6 rounded-[2.5rem] border border-gray-50 shadow-sm">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 ml-2">Have a promo code?</p>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="MARKET20" 
                    className="flex-1 px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-xs font-bold uppercase"
                  />
                  <button className="px-5 py-3 bg-gray-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all">Apply</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

// Helper function to extract price from item
const extractPrice = (item) => {
  if (!item) return 0;

  let price = 0;
  const itemPrice = item.price;

  if (itemPrice) {
    if (typeof itemPrice === 'object') {
      price = itemPrice.value || itemPrice.amount || itemPrice.current ||
        itemPrice.regular || itemPrice.price || itemPrice.base || 0;
    } else if (typeof itemPrice === 'number') {
      price = itemPrice;
    } else if (typeof itemPrice === 'string') {
      price = Number.parseFloat(itemPrice) || 0;
    }
  }

  // Check for sale price (if available)
  if (item.salePrice || item.discountedPrice) {
    const salePrice = item.salePrice || item.discountedPrice;
    if (typeof salePrice === 'object') {
      price = salePrice.value || salePrice.amount || price;
    } else if (typeof salePrice === 'number') {
      price = salePrice;
    } else if (typeof salePrice === 'string') {
      const parsed = Number.parseFloat(salePrice);
      if (!Number.isNaN(parsed)) price = parsed;
    }
  }

  return price;
};

export default CartPage;