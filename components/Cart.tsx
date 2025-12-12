import React from 'react';
import { CartItem } from '../types';
import { CURRENCY_SYMBOL } from '../constants';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';

interface CartProps {
  items: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
}

const Cart: React.FC<CartProps> = ({ items, isOpen, onClose, onUpdateQuantity, onRemoveItem }) => {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white shadow-2xl flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-[#ff5722] text-white">
          <div className="flex items-center gap-2">
            <ShoppingBag size={24} />
            <h2 className="text-xl font-bold">Your Order</h2>
          </div>
          <button onClick={onClose} className="hover:bg-white/20 p-2 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-4">
              <ShoppingBag size={64} className="opacity-20" />
              <p className="text-lg font-medium">Your cart is empty</p>
              <button 
                onClick={onClose}
                className="mt-4 px-6 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-full text-sm font-medium transition-colors"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4">
                {/* Quantity Controls */}
                <div className="flex flex-col items-center justify-center gap-1 bg-gray-50 rounded-lg p-1 border border-gray-200 h-fit">
                  <button 
                    onClick={() => onUpdateQuantity(item.id, 1)}
                    className="p-1 hover:text-[#ff5722] transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                  <span className="text-sm font-bold w-6 text-center">{item.quantity}</span>
                  <button 
                    onClick={() => onUpdateQuantity(item.id, -1)}
                    className="p-1 hover:text-[#ff5722] transition-colors disabled:opacity-30"
                    disabled={item.quantity <= 1}
                  >
                    <Minus size={16} />
                  </button>
                </div>

                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-semibold text-gray-800">{item.name}</h4>
                    <span className="font-bold text-[#e91e63]">{CURRENCY_SYMBOL}{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{CURRENCY_SYMBOL}{item.price.toFixed(2)} each</p>
                  
                  <button 
                    onClick={() => onRemoveItem(item.id)}
                    className="mt-2 text-xs text-red-500 flex items-center gap-1 hover:underline"
                  >
                    <Trash2 size={12} /> Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer / Checkout */}
        {items.length > 0 && (
          <div className="p-6 bg-gray-50 border-t border-gray-200 space-y-4">
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{CURRENCY_SYMBOL}{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (10%)</span>
                <span>{CURRENCY_SYMBOL}{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-gray-900 pt-2 border-t border-gray-200">
                <span>Total</span>
                <span>{CURRENCY_SYMBOL}{total.toFixed(2)}</span>
              </div>
            </div>

            <button 
              className="w-full bg-[#e91e63] hover:bg-[#d81b60] text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-pink-200 transition-all active:scale-95 flex items-center justify-center gap-2"
              onClick={() => alert('Order placed successfully! The kitchen will start preparing your meal shortly.')}
            >
              Place Order
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;