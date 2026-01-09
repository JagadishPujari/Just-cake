
import React, { useState } from 'react';

interface MerchantLoginProps {
  onLogin: (username: string) => void;
  onCancel: () => void;
}

const MerchantLogin: React.FC<MerchantLoginProps> = ({ onLogin, onCancel }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo credentials
    if (username === 'admin' && password === 'justcakes2024') {
      onLogin(username);
    } else {
      setError('Invalid credentials. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-brown/80 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="bg-cream p-10 text-center border-b border-brown/5">
          <div className="w-20 h-20 bg-blush rounded-3xl flex items-center justify-center text-brown mx-auto mb-6 shadow-lg">
            <i className="fas fa-user-tie text-3xl"></i>
          </div>
          <h2 className="text-3xl font-serif font-bold text-brown">Merchant Portal</h2>
          <p className="text-brown/60 text-sm mt-2 font-bold uppercase tracking-widest">Management Login</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-10 space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl text-xs font-bold border border-red-100 flex items-center gap-3">
              <i className="fas fa-exclamation-circle"></i>
              {error}
            </div>
          )}
          
          <div className="space-y-2">
            <label className="text-[10px] font-black text-brown/60 uppercase tracking-widest ml-1">Username</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-5 py-4 bg-cream border border-brown/10 rounded-2xl focus:outline-none focus:border-rose text-brown font-black"
              placeholder="Merchant ID"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-brown/60 uppercase tracking-widest ml-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-4 bg-cream border border-brown/10 rounded-2xl focus:outline-none focus:border-rose text-brown font-black"
              placeholder="••••••••"
              required
            />
          </div>

          <div className="pt-4 flex flex-col gap-4">
            <button 
              type="submit"
              className="w-full py-5 bg-brown text-cream font-black rounded-2xl hover:bg-rose hover:text-brown transition-all shadow-xl uppercase tracking-widest text-[11px]"
            >
              Access Dashboard
            </button>
            <button 
              type="button"
              onClick={onCancel}
              className="w-full py-5 bg-cream text-brown/60 font-black rounded-2xl hover:bg-brown/5 transition-all uppercase tracking-widest text-[11px]"
            >
              Return to Storefront
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MerchantLogin;
