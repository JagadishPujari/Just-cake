
import React, { useState } from 'react';
import { Product } from '../types';

interface MenuProps {
  onAddToCart: (product: Product, quantity: number) => void;
  products: Product[];
}

type Category = 'All' | 'Cakes' | 'Pastries' | 'Desserts';

const Menu: React.FC<MenuProps> = ({ onAddToCart, products }) => {
  const [activeTab, setActiveTab] = useState<Category>('All');
  const [isFading, setIsFading] = useState(false);
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const filteredProducts = activeTab === 'All' 
    ? products 
    : products.filter(p => p.category === activeTab);

  const tabs: Category[] = ['All', 'Cakes', 'Pastries', 'Desserts'];

  const getQty = (id: string) => quantities[id] || 1;
  
  const updateQty = (id: string, delta: number) => {
    setQuantities(prev => ({
      ...prev,
      [id]: Math.max(1, (prev[id] || 1) + delta)
    }));
  };

  const handleTabChange = (newTab: Category) => {
    if (newTab === activeTab) return;
    
    setIsFading(true);
    setTimeout(() => {
      setActiveTab(newTab);
      setIsFading(false);
    }, 300);
  };

  return (
    <section id="menu" className="py-32 bg-cream">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-20">
          <span className="text-rose font-bold uppercase tracking-[0.3em] text-xs block mb-4">Our Creations</span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-brown mb-6">Signature Collection</h2>
          <div className="w-24 h-1 bg-rose/20 mx-auto rounded-full"></div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className={`px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 ${
                activeTab === tab 
                  ? 'bg-brown text-cream shadow-xl shadow-brown/20' 
                  : 'bg-white text-brown border border-brown/20 hover:border-rose hover:text-rose'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grid Container with animation */}
        <div className={`transition-opacity duration-300 ${isFading ? 'opacity-0' : 'opacity-100'}`}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
            {filteredProducts.map(product => {
              const currentQty = getQty(product.id);
              return (
                <div key={product.id} className="group flex flex-col h-full bg-white rounded-3xl overflow-hidden premium-shadow border border-brown/[0.05] transition-all duration-500 hover:-translate-y-2">
                  <div className="relative h-72 overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    {product.isBestseller && (
                      <div className="absolute top-5 left-5 bg-brown text-cream text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
                        Best Seller
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-brown/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <button 
                        onClick={() => onAddToCart(product, currentQty)}
                        className="w-full py-3 bg-blush text-brown font-black text-xs uppercase tracking-widest rounded-xl shadow-xl hover:bg-brown hover:text-cream transition-all"
                      >
                        Quick Add
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-8 flex flex-col flex-1">
                    <div className="flex justify-between items-start mb-4">
                      <h4 className="text-xl font-serif font-bold text-brown leading-tight flex-1 pr-4">{product.name}</h4>
                      <span className="text-lg font-bold text-rose">₹{product.price}</span>
                    </div>
                    
                    <p className="text-sm text-brown mb-8 line-clamp-2 leading-relaxed font-semibold">
                      {product.description}
                    </p>
                    
                    <div className="mt-auto space-y-4">
                      <div className="flex items-center justify-between gap-4 bg-cream rounded-2xl p-2 border border-brown/10">
                        <button 
                          onClick={() => updateQty(product.id, -1)}
                          className="w-10 h-10 rounded-xl bg-white text-brown shadow-sm border border-brown/10 flex items-center justify-center hover:bg-brown hover:text-cream transition-all"
                        >
                          <i className="fas fa-minus text-[10px]"></i>
                        </button>
                        <span className="font-black text-brown text-sm">{currentQty}</span>
                        <button 
                          onClick={() => updateQty(product.id, 1)}
                          className="w-10 h-10 rounded-xl bg-white text-brown shadow-sm border border-brown/10 flex items-center justify-center hover:bg-brown hover:text-cream transition-all"
                        >
                          <i className="fas fa-plus text-[10px]"></i>
                        </button>
                      </div>

                      <button 
                        onClick={() => onAddToCart(product, currentQty)}
                        className="w-full py-4 bg-blush text-brown font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-brown hover:text-cream transition-all shadow-lg active:scale-95 flex items-center justify-center gap-3"
                      >
                        <i className="fas fa-shopping-cart text-[10px]"></i>
                        Add to Basket
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-24 text-center">
          <p className="text-brown mb-6 italic font-bold">Have a specific design in mind? Let's bring your dream cake to life.</p>
          <a href="#contact" className="inline-flex items-center gap-2 text-rose font-black uppercase tracking-widest text-xs group">
            <span>Custom Order Inquiry</span>
            <i className="fas fa-arrow-right group-hover:translate-x-2 transition-transform"></i>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Menu;
