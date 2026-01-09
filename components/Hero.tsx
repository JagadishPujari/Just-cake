
import React from 'react';
import { BUSINESS_DETAILS } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[90vh] md:h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=85&w=1920" 
          alt="Premium Chocolate Cake" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-white/90 backdrop-blur-md border border-brown/5 rounded-full mb-8 shadow-sm">
            <div className="flex text-gold text-xs">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
            </div>
            <span className="text-[10px] font-black text-brown uppercase tracking-widest border-l border-brown/10 pl-3">
              {BUSINESS_DETAILS.rating} | 274 Google Reviews
            </span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-serif font-bold text-brown leading-[1.05] mb-8">
            Handcrafted <br />
            <span className="text-rose italic font-normal">Happiness</span>
          </h1>
          
          <p className="text-lg md:text-xl text-brown mb-12 max-w-lg leading-relaxed font-medium">
            Bengaluru's premier destination for bespoke celebration cakes and artisan pastries. 
            Experience the art of pure indulgence.
          </p>

          <div className="flex flex-col sm:flex-row gap-5">
            <a 
              href="#menu" 
              className="px-12 py-5 bg-blush text-brown font-black rounded-2xl hover:bg-brown hover:text-cream hover:scale-105 transition-all text-center shadow-xl uppercase tracking-widest text-[11px] group"
            >
              Order Online 
              <i className="fas fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
            </a>
            <a 
              href={`tel:${BUSINESS_DETAILS.phone.replace(/\s/g, '')}`} 
              className="px-12 py-5 bg-white border-2 border-brown text-brown font-black rounded-2xl hover:bg-brown hover:text-cream transition-all text-center uppercase tracking-widest text-[11px]"
            >
              Call to Order
            </a>
          </div>
          
          <div className="mt-20 flex flex-wrap items-center gap-x-12 gap-y-6">
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-2xl bg-cream shadow-md flex items-center justify-center border border-brown/5 group-hover:scale-110 transition-transform">
                <i className="fas fa-truck text-rose text-lg"></i>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-brown/40 uppercase tracking-tighter">Delivery</span>
                <span className="text-xs font-bold text-brown uppercase tracking-widest">Doorstep Service</span>
              </div>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-2xl bg-cream shadow-md flex items-center justify-center border border-brown/5 group-hover:scale-110 transition-transform">
                <i className="fas fa-leaf text-rose text-lg"></i>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-brown/40 uppercase tracking-tighter">Quality</span>
                <span className="text-xs font-bold text-brown uppercase tracking-widest">Natural Ingredients</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
