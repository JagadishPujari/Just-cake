
import React from 'react';
import { REVIEWS, BUSINESS_DETAILS } from '../constants';

const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-rose font-serif italic text-2xl mb-2">Testimonials</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-brown">What Our Lovers Say</h3>
          </div>
          <div className="flex flex-col items-center md:items-end">
            <div className="flex text-gold text-2xl mb-2">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star-half-alt"></i>
            </div>
            <p className="text-brown font-bold">{BUSINESS_DETAILS.rating} Average Rating ({BUSINESS_DETAILS.reviewsCount} Reviews)</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map(review => (
            <div key={review.id} className="bg-cream p-8 rounded-2xl border border-brown/5 shadow-sm hover:shadow-md transition-all">
              <div className="flex text-gold mb-4">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className={`fas fa-star text-sm ${i < review.rating ? 'text-gold' : 'text-gray-200'}`}></i>
                ))}
              </div>
              <p className="text-brown/80 mb-6 italic leading-relaxed font-medium">"{review.comment}"</p>
              <div className="flex items-center gap-4 pt-4 border-t border-brown/5">
                <div className="w-10 h-10 rounded-full bg-rose flex items-center justify-center text-brown font-bold">
                  {review.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-brown text-sm">{review.author}</h4>
                  <p className="text-xs text-brown/40">{review.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
