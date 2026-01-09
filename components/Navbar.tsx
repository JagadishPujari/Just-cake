
import React, { useState, useEffect } from 'react';
import { BUSINESS_DETAILS } from '../constants';

interface NavbarProps {
  onCartClick: () => void;
  cartCount: number;
  isMerchant: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ onCartClick, cartCount, isMerchant }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = isMerchant ? [] : [
    { label: 'Home', href: '#' },
    { label: 'Menu', href: '#menu' },
    { label: 'About', href: '#about' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled || isMobileMenuOpen ? 'bg-cream/95 backdrop-blur-nav shadow-lg py-4' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        <a href="/" className="flex items-center gap-2 group relative z-10">
          <span className="text-xl md:text-2xl font-serif font-black tracking-tight text-brown">
            JUST <span className="text-rose group-hover:text-rose/80 transition-colors">CAKES</span>
            {isMerchant && <span className="ml-2 text-[10px] bg-brown text-cream px-2 py-0.5 rounded-full uppercase tracking-widest align-middle">Merchant</span>}
          </span>
        </a>

        {/* Desktop Nav */}
        {!isMerchant && (
          <div className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <a 
                key={item.label} 
                href={item.href} 
                className={`text-[11px] uppercase tracking-widest font-black transition-colors ${isScrolled ? 'text-brown/70 hover:text-rose' : 'text-brown/80 hover:text-rose'}`}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}

        <div className="flex items-center gap-3 md:gap-6 relative z-10">
          {!isMerchant && (
            <a 
              href={`tel:${BUSINESS_DETAILS.phone.replace(/\s/g, '')}`} 
              className="hidden lg:flex items-center gap-2 text-xs font-black text-brown hover:text-rose transition-colors"
            >
              <i className="fas fa-phone-alt text-rose"></i>
              <span>{BUSINESS_DETAILS.phone}</span>
            </a>
          )}
          
          {!isMerchant && (
            <button 
              onClick={onCartClick}
              className={`relative p-3 rounded-full transition-all shadow-sm ${isScrolled ? 'bg-brown text-cream hover:bg-rose hover:text-brown' : 'bg-white/80 text-brown hover:bg-white hover:text-rose'}`}
            >
              <i className="fas fa-shopping-basket text-lg"></i>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose text-brown text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-cream shadow-md">
                  {cartCount}
                </span>
              )}
            </button>
          )}

          {/* Mobile Menu Toggle */}
          {!isMerchant && (
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-3 text-brown hover:text-rose transition-colors"
            >
              <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {!isMerchant && (
        <div className={`md:hidden absolute top-full left-0 w-full bg-cream shadow-2xl transition-all duration-300 border-t border-brown/5 ${isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}>
          <div className="p-8 flex flex-col gap-6">
            {navItems.map((item) => (
              <a 
                key={item.label} 
                href={item.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-serif font-bold text-brown hover:text-rose transition-colors border-b border-brown/5 pb-4"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 flex items-center gap-4 text-brown">
              <i className="fas fa-phone-alt text-rose"></i>
              <span className="font-bold">{BUSINESS_DETAILS.phone}</span>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
