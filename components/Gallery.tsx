
import React from 'react';
import { GALLERY } from '../constants';

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-cream">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-rose font-serif italic text-2xl mb-2">Our Portfolio</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-brown">Moments Made Sweet</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {GALLERY.map((img, idx) => (
            <div 
              key={img.id} 
              className={`relative group overflow-hidden rounded-xl bg-gray-200 ${
                idx === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <img 
                src={img.url} 
                alt={img.alt} 
                className="w-full h-full object-cover aspect-square md:aspect-auto group-hover:scale-110 transition-transform duration-700 cursor-pointer"
              />
              <div className="absolute inset-0 bg-brown/90 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 pointer-events-none">
                <span className="text-cream text-[10px] font-black uppercase tracking-widest mb-1 drop-shadow-lg">{img.tag}</span>
                <h4 className="text-cream font-serif text-lg leading-tight drop-shadow-lg">{img.alt}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
