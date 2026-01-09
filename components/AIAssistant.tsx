
import React, { useState, useRef, useEffect } from 'react';
import { getCakeRecommendation } from '../services/geminiService';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: 'Bonjour! I\'m your Just Cakes concierge. Looking for a specific flavor or celebrating something special?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    const botResponse = await getCakeRecommendation(userMsg);
    
    setIsTyping(false);
    setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
  };

  return (
    <div className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[60]">
      {/* Trigger Button - Using Blush with dark Brown text for perfect clarity */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 bg-blush text-brown rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 border-[3px] border-brown/10 relative ${!isOpen ? 'bot-glow' : ''}`}
        aria-label="Toggle AI Assistant"
      >
        <i className={`fas ${isOpen ? 'fa-times' : 'fa-magic-wand-sparkles'} text-xl`}></i>
        {/* Status indicator */}
        {!isOpen && (
          <span className="absolute top-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></span>
        )}
      </button>

      {/* Chat Window */}
      <div className={`absolute bottom-20 right-0 w-[88vw] sm:w-[400px] bg-white rounded-[2.5rem] shadow-2xl border border-brown/10 flex flex-col transition-all duration-500 origin-bottom-right ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-10 pointer-events-none'}`}>
        {/* Header */}
        <div className="p-6 bg-cream rounded-t-[2.5rem] border-b border-brown/10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blush flex items-center justify-center text-brown shadow-lg border border-brown/5">
            <i className="fas fa-cookie-bite text-xl"></i>
          </div>
          <div>
            <h4 className="font-serif font-bold text-brown text-lg leading-tight">Cake Concierge</h4>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-[10px] text-brown/60 uppercase font-black tracking-widest">Always Online</span>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="ml-auto p-2 text-brown/40 hover:text-brown transition-colors">
            <i className="fas fa-chevron-down"></i>
          </button>
        </div>

        {/* Messages area */}
        <div ref={scrollRef} className="h-96 overflow-y-auto p-6 space-y-4 bg-cream/30">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] px-5 py-3 rounded-2xl text-[13px] leading-relaxed font-bold ${
                msg.role === 'user' 
                  ? 'bg-blush text-brown rounded-tr-none shadow-lg border border-brown/5' 
                  : 'bg-white text-brown shadow-sm border border-brown/10 rounded-tl-none'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white px-5 py-3 rounded-2xl shadow-sm border border-brown/10 rounded-tl-none">
                <div className="flex gap-1.5 items-center h-4">
                  <span className="w-1.5 h-1.5 bg-brown/40 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-brown/60 rounded-full animate-bounce delay-150"></span>
                  <span className="w-1.5 h-1.5 bg-brown/80 rounded-full animate-bounce delay-300"></span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input area */}
        <div className="p-6 border-t border-brown/10 bg-white rounded-b-[2.5rem]">
          <div className="flex gap-3 bg-cream p-1.5 rounded-2xl border border-brown/10">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Suggest a vanilla cake..."
              className="flex-1 bg-transparent px-4 py-3 text-sm focus:outline-none placeholder:text-brown/40 font-black text-brown"
            />
            <button 
              onClick={handleSend}
              className="w-12 h-12 bg-blush text-brown rounded-xl flex items-center justify-center hover:bg-brown hover:text-white transition-all shadow-md active:scale-95 border border-brown/10"
            >
              <i className="fas fa-paper-plane text-xs"></i>
            </button>
          </div>
          <p className="text-center text-[9px] text-brown/40 mt-4 uppercase tracking-[0.2em] font-black">Just Cakes Bakery AI</p>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
