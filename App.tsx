
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Cart from './components/Cart';
import AIAssistant from './components/AIAssistant';
import MerchantLogin from './components/Admin/MerchantLogin';
import MerchantDashboard from './components/Admin/MerchantDashboard';
import { Product, CartItem, MerchantUser } from './types';
import { BUSINESS_DETAILS, PRODUCTS as INITIAL_PRODUCTS } from './constants';

const App: React.FC = () => {
  // Products state - resets to INITIAL_PRODUCTS on refresh
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);

  // Merchant session state - resets to null on refresh
  const [merchantUser, setMerchantUser] = useState<MerchantUser | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMerchantLoginOpen, setIsMerchantLoginOpen] = useState(false);

  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity: quantity }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQty = (id: string, qty: number) => {
    if (qty <= 0) {
      setCartItems(prev => prev.filter(item => item.id !== id));
      return;
    }
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: qty } : item
    ));
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleMerchantLogin = (username: string) => {
    setMerchantUser({ username, role: 'admin' });
    setIsMerchantLoginOpen(false);
  };

  const handleLogout = () => {
    setMerchantUser(null);
  };

  const handleAddProduct = (newProduct: Product) => {
    setProducts(prev => [newProduct, ...prev]);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-cream selection:bg-blush selection:text-brown flex flex-col relative">
      <Navbar onCartClick={() => setIsCartOpen(true)} cartCount={totalCartCount} isMerchant={!!merchantUser} />
      
      <main className="flex-grow w-full">
        {merchantUser ? (
          <MerchantDashboard 
            products={products} 
            onAddProduct={handleAddProduct}
            onDeleteProduct={handleDeleteProduct}
            onLogout={handleLogout}
          />
        ) : (
          <>
            <Hero />
            <About />
            <Menu onAddToCart={handleAddToCart} products={products} />
            <Gallery />
            <Reviews />
            <Contact />
          </>
        )}
      </main>

      <footer className="bg-brown py-20 text-cream/90 text-sm w-full">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-12 mb-16">
            <div className="text-center md:text-left max-w-sm">
              <span className="text-3xl font-serif font-bold text-cream mb-6 block">
                JUST <span className="text-blush">CAKES</span>
              </span>
              <p className="leading-relaxed font-medium">Premium cake shop serving handcrafted happiness across Bengaluru since 2015. We believe in quality ingredients and timeless flavors.</p>
            </div>
            
            <div className="flex flex-col items-center md:items-start gap-4">
              <h4 className="text-blush font-black uppercase tracking-widest text-[10px] mb-2">Quick Links</h4>
              <div className="flex flex-col items-center md:items-start gap-3">
                <a href="#" className="hover:text-blush transition-colors font-bold text-cream">Home</a>
                {!merchantUser && (
                  <>
                    <a href="#menu" className="hover:text-blush transition-colors font-bold text-cream">Menu</a>
                    <a href="#about" className="hover:text-blush transition-colors font-bold text-cream">About</a>
                    <a href="#contact" className="hover:text-blush transition-colors font-bold text-cream">Contact</a>
                  </>
                )}
                {!merchantUser && (
                  <button 
                    onClick={() => setIsMerchantLoginOpen(true)}
                    className="hover:text-blush transition-colors font-black text-[10px] uppercase tracking-widest mt-4 flex items-center gap-2 text-cream"
                  >
                    <i className="fas fa-lock text-[8px]"></i> Merchant Login
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-col items-center md:items-start gap-4">
              <h4 className="text-blush font-black uppercase tracking-widest text-[10px] mb-2">Social Presence</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-blush hover:text-brown transition-all text-cream"><i className="fab fa-instagram"></i></a>
                <a href="#" className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-blush hover:text-brown transition-all text-cream"><i className="fab fa-facebook-f"></i></a>
                <a href={`https://wa.me/${BUSINESS_DETAILS.whatsapp}`} className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-blush hover:text-brown transition-all text-cream"><i className="fab fa-whatsapp"></i></a>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-cream/10 text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-cream/50">&copy; {new Date().getFullYear()} Just Cakes Bengaluru. Handcrafted with passion.</p>
          </div>
        </div>
      </footer>

      {/* Overlays */}
      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onRemove={handleRemoveFromCart}
        onUpdateQty={handleUpdateQty}
      />

      {isMerchantLoginOpen && (
        <MerchantLogin 
          onLogin={handleMerchantLogin} 
          onCancel={() => setIsMerchantLoginOpen(false)} 
        />
      )}

      {!merchantUser && <AIAssistant />}
    </div>
  );
};

export default App;
