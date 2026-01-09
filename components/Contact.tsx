
import React, { useState } from 'react';
import { BUSINESS_DETAILS } from '../constants';

const Contact: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => setFormStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-blush-light/50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-rose/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brown/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/2">
            <span className="text-rose font-black uppercase tracking-[0.3em] text-xs block mb-4">Location & Contact</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-10 text-brown leading-tight">Visit Our Sweet <br/><span className="italic text-rose font-normal">Sanctuary</span></h2>
            
            <div className="space-y-10">
              {/* Address */}
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xl border border-brown/10 group-hover:bg-brown transition-all duration-300">
                  <i className="fas fa-map-marker-alt text-xl text-brown group-hover:text-white"></i>
                </div>
                <div>
                  <h4 className="font-black text-xs uppercase tracking-widest mb-2 text-rose">Our Address</h4>
                  <p className="text-brown text-sm md:text-lg leading-relaxed max-w-sm font-black">
                    {BUSINESS_DETAILS.address}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xl border border-brown/10 group-hover:bg-brown transition-all duration-300">
                  <i className="fas fa-phone-alt text-xl text-brown group-hover:text-white"></i>
                </div>
                <div>
                  <h4 className="font-black text-xs uppercase tracking-widest mb-2 text-rose">Call Us</h4>
                  <a href={`tel:${BUSINESS_DETAILS.phone.replace(/\s/g, '')}`} className="text-lg md:text-2xl font-black text-brown hover:text-rose transition-colors block">
                    {BUSINESS_DETAILS.phone}
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xl border border-brown/10 group-hover:bg-brown transition-all duration-300">
                  <i className="fas fa-clock text-xl text-brown group-hover:text-white"></i>
                </div>
                <div>
                  <h4 className="font-black text-xs uppercase tracking-widest mb-2 text-rose">Hours</h4>
                  <p className="text-brown text-sm md:text-lg font-black italic">
                    {BUSINESS_DETAILS.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 w-full">
            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-brown/10 relative overflow-hidden">
              {formStatus === 'success' ? (
                <div className="text-center py-20 animate-in fade-in zoom-in">
                  <div className="w-20 h-20 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto mb-6">
                    <i className="fas fa-check text-3xl"></i>
                  </div>
                  <h4 className="text-2xl font-serif font-bold text-brown mb-2">Message Sent!</h4>
                  <p className="text-brown font-black">We'll get back to you faster than a cake rises.</p>
                </div>
              ) : (
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="text-center mb-8">
                    <h4 className="text-brown text-2xl md:text-3xl font-serif font-bold">Write to Us</h4>
                    <p className="text-brown text-sm mt-2 font-black opacity-70">Have a specific design in mind? Drop us a line.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-brown uppercase tracking-widest ml-1">Your Name</label>
                      <input 
                        required
                        type="text" 
                        className="w-full px-5 py-4 bg-cream border border-brown/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose/20 focus:border-brown text-brown font-black transition-all" 
                        placeholder="John Doe" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-brown uppercase tracking-widest ml-1">Phone Number</label>
                      <input 
                        required
                        type="tel" 
                        className="w-full px-5 py-4 bg-cream border border-brown/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose/20 focus:border-brown text-brown font-black transition-all" 
                        placeholder="081056..." 
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-brown uppercase tracking-widest ml-1">Inquiry Type</label>
                    <select className="w-full px-5 py-4 bg-cream border border-brown/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose/20 focus:border-brown text-brown font-black transition-all appearance-none cursor-pointer">
                      <option>General Inquiry</option>
                      <option>Wedding Cake Design</option>
                      <option>Bulk Order (Corporate)</option>
                      <option>Feedback</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-brown uppercase tracking-widest ml-1">Message</label>
                    <textarea 
                      required
                      rows={3} 
                      className="w-full px-5 py-4 bg-cream border border-brown/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose/20 focus:border-brown text-brown font-black transition-all resize-none" 
                      placeholder="Share your requirements..."
                    ></textarea>
                  </div>

                  <button 
                    disabled={formStatus === 'sending'}
                    type="submit" 
                    className="w-full py-5 bg-blush text-brown font-black rounded-2xl hover:bg-brown hover:text-white transition-all shadow-xl active:scale-[0.98] uppercase tracking-widest text-[11px] disabled:opacity-50 flex items-center justify-center gap-3"
                  >
                    {formStatus === 'sending' ? (
                      <>
                        <i className="fas fa-circle-notch animate-spin"></i>
                        Sending...
                      </>
                    ) : (
                      'Send Your Message'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
