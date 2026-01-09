
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 overflow-hidden bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-brown/10">
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=85&w=1000" 
                alt="Master Baker at Just Cakes" 
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-80 h-80 bg-blush-light rounded-full -z-10 blur-3xl opacity-60"></div>
            <div className="absolute -top-10 -left-10 w-48 h-48 border-[12px] border-rose/10 rounded-full -z-10"></div>
          </div>

          <div className="lg:w-1/2">
            <span className="text-rose font-bold uppercase tracking-[0.3em] text-xs block mb-4 text-center lg:text-left">Our Heritage</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-brown mb-8 text-center lg:text-left leading-tight">Artisan Baking With A Soul</h2>
            
            <div className="space-y-6 text-brown/80 leading-relaxed text-lg font-medium text-center lg:text-left mb-10">
              <p>
                Just Cakes began as a small passion project in Chandra Layout. Today, it stands as a testament to the belief that real ingredients and time-honored techniques create something truly magical.
              </p>
              <p>
                Every sponge is whipped to perfection, every ganache is tempered by hand, and every fruit is selected for its peak ripeness. We don't just bake cakes; we create centerpieces for your most cherished memories.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-10">
              <div className="p-8 bg-cream rounded-3xl border border-brown/5 text-center lg:text-left group hover:border-rose/30 transition-colors">
                <h4 className="text-4xl font-serif font-bold text-brown mb-2 group-hover:text-rose transition-colors">100%</h4>
                <p className="text-xs font-bold uppercase tracking-widest text-brown/60">Organic Dairy</p>
              </div>
              <div className="p-8 bg-cream rounded-3xl border border-brown/5 text-center lg:text-left group hover:border-rose/30 transition-colors">
                <h4 className="text-4xl font-serif font-bold text-brown mb-2 group-hover:text-rose transition-colors">24h</h4>
                <p className="text-xs font-bold uppercase tracking-widest text-brown/60">Freshly Baked</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
