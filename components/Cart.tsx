
import React from 'react';
import { CartItem } from '../types';
import { BUSINESS_DETAILS } from '../constants';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQty: (id: string, qty: number) => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, onRemove, onUpdateQty }) => {
  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  
  const handleCheckout = () => {
    const message = `Hi Just Cakes! I'd like to order:\n\n${items.map(item => `- ${item.name} x${item.quantity} (₹${item.price * item.quantity})`).join('\n')}\n\nTotal: ₹${subtotal}\n\nPlease confirm my order.`;
    window.open(`https://wa.me/${BUSINESS_DETAILS.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-brown/60 z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      ></div>
      <div 
        className={`fixed right-0 top-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl transition-transform duration-500 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-brown/10 flex justify-between items-center">
            <h3 className="text-xl font-serif font-bold text-brown">Your Basket</h3>
            <button onClick={onClose} className="p-2 text-brown/40 hover:text-brown transition-colors">
              <i className="fas fa-times text-xl"></i>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-brown/40">
                <i className="fas fa-shopping-basket text-6xl mb-4"></i>
                <p className="font-bold">Your basket is empty</p>
                <button 
                  onClick={onClose}
                  className="mt-6 text-rose font-black hover:underline uppercase tracking-widest text-xs"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {items.map(item => (
                  <div key={item.id} className="flex gap-4 border-b border-brown/5 pb-4">
                    <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 shadow-sm">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-black text-brown text-sm">{item.name}</h4>
                        <button onClick={() => onRemove(item.id)} className="text-[10px] font-black uppercase text-red-600 hover:text-red-800 tracking-widest">Remove</button>
                      </div>
                      <p className="text-xs font-bold text-brown/60 mb-2">₹{item.price}</p>
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-lg border border-brown/20 flex items-center justify-center text-brown text-xs hover:bg-brown hover:text-white transition-all"
                        >
                          <i className="fas fa-minus"></i>
                        </button>
                        <span className="text-sm font-black text-brown">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-lg border border-brown/20 flex items-center justify-center text-brown text-xs hover:bg-brown hover:text-white transition-all"
                        >
                          <i className="fas fa-plus"></i>
                        </button>
                        <span className="ml-auto text-sm font-black text-brown">₹{item.price * item.quantity}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="p-6 bg-cream border-t border-brown/10 space-y-4">
              <div className="flex justify-between items-center text-lg font-black text-brown">
                <span>Total</span>
                <span>₹{subtotal}</span>
              </div>
              <button 
                onClick={handleCheckout}
                className="w-full py-5 bg-blush text-brown font-black rounded-2xl hover:bg-brown hover:text-white transition-all shadow-xl flex items-center justify-center gap-3 uppercase tracking-widest text-[11px]"
              >
                <i className="fab fa-whatsapp text-xl"></i>
                Checkout via WhatsApp
              </button>
              <p className="text-[10px] text-center text-brown/60 font-bold uppercase tracking-widest">
                Delivery confirmed via WhatsApp
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Cart;
