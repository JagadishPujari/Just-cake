
import React, { useState, useRef } from 'react';
import { Product, SalesReport } from '../../types';

interface MerchantDashboardProps {
  products: Product[];
  onAddProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  onLogout: () => void;
}

const MerchantDashboard: React.FC<MerchantDashboardProps> = ({ products, onAddProduct, onDeleteProduct, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'inventory' | 'reports'>('inventory');
  const [isAdding, setIsAdding] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const report: SalesReport = {
    totalRevenue: 48250,
    totalOrders: 312,
    popularItem: 'Vanilla Celebration Cake',
    monthlyGrowth: 14.5
  };

  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    category: 'Cakes',
    price: 0,
    description: '',
    image: ''
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProduct(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.image) {
        alert("Please upload a product image.");
        return;
    }
    const id = Math.random().toString(36).substr(2, 9);
    onAddProduct({ ...newProduct, id } as Product);
    setIsAdding(false);
    setNewProduct({ name: '', category: 'Cakes', price: 0, description: '', image: '' });
  };

  return (
    <div className="bg-cream flex flex-col pt-24 min-h-screen">
      <div className="container mx-auto px-4 md:px-8 flex-1 pb-20">
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 md:mb-12 gap-6 bg-white p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] shadow-xl border border-brown/5">
          <div className="flex items-center gap-4 md:gap-6 w-full md:w-auto">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-brown text-cream rounded-2xl flex items-center justify-center text-xl md:text-2xl shadow-lg">
              <i className="fas fa-chart-line"></i>
            </div>
            <div>
              <h1 className="text-xl md:text-3xl font-serif font-bold text-brown">Command Center</h1>
              <p className="text-brown/50 text-[10px] font-black uppercase tracking-widest mt-0.5">Live Storefront Access</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 md:gap-4 w-full md:w-auto justify-center md:justify-end">
            <button 
              onClick={() => setActiveTab('inventory')}
              className={`flex-1 md:flex-none px-4 md:px-8 py-3 rounded-xl text-[9px] md:text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'inventory' ? 'bg-brown text-cream shadow-lg' : 'bg-cream text-brown hover:bg-blush'}`}
            >
              Inventory
            </button>
            <button 
              onClick={() => setActiveTab('reports')}
              className={`flex-1 md:flex-none px-4 md:px-8 py-3 rounded-xl text-[9px] md:text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'reports' ? 'bg-brown text-cream shadow-lg' : 'bg-cream text-brown hover:bg-blush'}`}
            >
              Reports
            </button>
            <button 
              onClick={onLogout}
              className="flex-1 md:flex-none px-4 md:px-6 py-3 bg-red-50 text-red-600 rounded-xl text-[9px] md:text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-cream transition-all"
            >
              Logout
            </button>
          </div>
        </div>

        {activeTab === 'inventory' ? (
          <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <h2 className="text-xl md:text-2xl font-serif font-bold text-brown">Products ({products.length})</h2>
              <button 
                onClick={() => setIsAdding(true)}
                className="w-full sm:w-auto px-6 md:px-8 py-4 bg-blush text-brown font-black rounded-2xl hover:bg-brown hover:text-cream transition-all shadow-lg uppercase tracking-widest text-[10px] flex items-center justify-center gap-3"
              >
                <i className="fas fa-plus"></i> Add New Item
              </button>
            </div>

            {/* Desktop Table View */}
            <div className="hidden lg:block bg-white rounded-[2.5rem] shadow-xl border border-brown/5 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-cream/50 border-b border-brown/5">
                  <tr>
                    <th className="p-6 text-[10px] font-black uppercase tracking-widest text-brown/40">Product</th>
                    <th className="p-6 text-[10px] font-black uppercase tracking-widest text-brown/40">Category</th>
                    <th className="p-6 text-[10px] font-black uppercase tracking-widest text-brown/40">Price</th>
                    <th className="p-6 text-[10px] font-black uppercase tracking-widest text-brown/40">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brown/5">
                  {products.map(product => (
                    <tr key={product.id} className="hover:bg-cream/20 transition-colors">
                      <td className="p-6">
                        <div className="flex items-center gap-4">
                          <img src={product.image} className="w-12 h-12 rounded-xl object-cover shadow-sm" alt="" />
                          <div>
                            <p className="font-bold text-brown">{product.name}</p>
                            <p className="text-[10px] text-brown/40 font-medium truncate max-w-[200px]">{product.description}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-6">
                        <span className="px-3 py-1 bg-blush-light text-rose text-[10px] font-black uppercase tracking-widest rounded-full">{product.category}</span>
                      </td>
                      <td className="p-6">
                        <p className="font-black text-brown">₹{product.price}</p>
                      </td>
                      <td className="p-6 text-right">
                        <button 
                          onClick={() => onDeleteProduct(product.id)}
                          className="p-3 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                        >
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile/Tablet Card View */}
            <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
              {products.map(product => (
                <div key={product.id} className="bg-white p-4 rounded-2xl shadow-md border border-brown/5 flex gap-4">
                  <img src={product.image} className="w-20 h-20 rounded-xl object-cover flex-shrink-0" alt="" />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-brown truncate">{product.name}</p>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-[9px] font-black uppercase tracking-wider text-rose">{product.category}</span>
                      <span className="text-sm font-black text-brown">₹{product.price}</span>
                    </div>
                    <button 
                      onClick={() => onDeleteProduct(product.id)}
                      className="mt-3 w-full py-2 bg-red-50 text-red-600 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-cream transition-all"
                    >
                      Delete Item
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Revenue Card */}
            <div className="bg-white p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-xl border border-brown/5 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6">
                  <i className="fas fa-hand-holding-usd text-xl"></i>
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest text-brown/40 mb-2">Monthly Revenue</p>
                <h3 className="text-3xl md:text-4xl font-serif font-bold text-brown mb-4">₹{report.totalRevenue.toLocaleString()}</h3>
              </div>
              <div className="flex items-center gap-2 text-green-600 text-[10px] md:text-[11px] font-black bg-green-50 self-start px-3 py-1.5 rounded-full">
                <i className="fas fa-arrow-up"></i>
                <span>+{report.monthlyGrowth}% UP</span>
              </div>
            </div>

            {/* Orders Card */}
            <div className="bg-white p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-xl border border-brown/5 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                  <i className="fas fa-box-open text-xl"></i>
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest text-brown/40 mb-2">Total Orders</p>
                <h3 className="text-3xl md:text-4xl font-serif font-bold text-brown mb-4">{report.totalOrders}</h3>
              </div>
              <p className="text-[10px] font-black text-rose uppercase tracking-widest flex items-center gap-2">
                <span className="w-2 h-2 bg-rose rounded-full animate-pulse"></span>
                12 Pending
              </p>
            </div>

            {/* Popular Item Card */}
            <div className="bg-white p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-xl border border-brown/5 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-rose/10 text-rose rounded-2xl flex items-center justify-center mb-6">
                  <i className="fas fa-award text-xl"></i>
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest text-brown/40 mb-2">Bestseller</p>
                <h3 className="text-xl md:text-2xl font-serif font-bold text-brown mb-4 leading-tight truncate">{report.popularItem}</h3>
              </div>
              <div className="space-y-2">
                <div className="w-full bg-cream h-2.5 rounded-full overflow-hidden border border-brown/5">
                  <div className="bg-rose h-full w-[85%] rounded-full shadow-sm"></div>
                </div>
                <p className="text-[9px] md:text-[10px] font-black text-brown/60 uppercase tracking-widest">85% of Category Sales</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add Product Modal */}
      {isAdding && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-brown/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-2xl rounded-[2rem] md:rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300 my-4">
            <div className="p-6 md:p-8 border-b border-brown/5 bg-cream flex justify-between items-center">
              <h3 className="text-xl font-serif font-bold text-brown">Add New Item</h3>
              <button onClick={() => setIsAdding(false)} className="w-10 h-10 flex items-center justify-center text-brown/40 hover:text-brown transition-colors">
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <form onSubmit={handleAddSubmit} className="p-6 md:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8">
                {/* Image Upload Area */}
                <div className="space-y-4">
                    <label className="text-[10px] font-black text-brown/40 uppercase tracking-widest ml-1">Product Photo</label>
                    <div 
                        onClick={() => fileInputRef.current?.click()}
                        className="aspect-square w-full rounded-2xl md:rounded-3xl bg-cream border-2 border-dashed border-brown/10 hover:border-rose transition-all cursor-pointer flex flex-col items-center justify-center relative overflow-hidden group"
                    >
                        {newProduct.image ? (
                            <>
                                <img src={newProduct.image} className="w-full h-full object-cover" alt="Preview" />
                                <div className="absolute inset-0 bg-brown/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center flex-col gap-2">
                                    <i className="fas fa-camera text-cream text-2xl"></i>
                                    <span className="text-cream text-[10px] font-black uppercase tracking-widest">Change Photo</span>
                                </div>
                            </>
                        ) : (
                            <div className="text-center p-4">
                                <i className="fas fa-cloud-upload-alt text-3xl text-brown/20 mb-3"></i>
                                <p className="text-[10px] font-bold text-brown/40 uppercase tracking-widest">Upload Image</p>
                            </div>
                        )}
                        <input 
                            ref={fileInputRef}
                            type="file" 
                            accept="image/*" 
                            onChange={handleImageChange}
                            className="hidden"
                        />
                    </div>
                </div>

                <div className="space-y-4 md:space-y-6">
                    <div className="space-y-1">
                        <label className="text-[10px] font-black text-brown/40 uppercase tracking-widest ml-1">Item Name</label>
                        <input 
                            required
                            type="text" 
                            value={newProduct.name}
                            onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                            className="w-full px-5 py-3 bg-cream border border-brown/10 rounded-xl focus:outline-none focus:border-rose text-brown font-bold text-sm"
                            placeholder="e.g. Belgian Truffle"
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] font-black text-brown/40 uppercase tracking-widest ml-1">Category</label>
                        <select 
                            value={newProduct.category}
                            onChange={(e) => setNewProduct({...newProduct, category: e.target.value as any})}
                            className="w-full px-5 py-3 bg-cream border border-brown/10 rounded-xl focus:outline-none focus:border-rose text-brown font-bold cursor-pointer text-sm"
                        >
                            <option>Cakes</option>
                            <option>Pastries</option>
                            <option>Desserts</option>
                        </select>
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] font-black text-brown/40 uppercase tracking-widest ml-1">Price (₹)</label>
                        <input 
                            required
                            type="number" 
                            value={newProduct.price || ''}
                            onChange={(e) => setNewProduct({...newProduct, price: parseInt(e.target.value) || 0})}
                            className="w-full px-5 py-3 bg-cream border border-brown/10 rounded-xl focus:outline-none focus:border-rose text-brown font-bold text-sm"
                            placeholder="400"
                        />
                    </div>
                </div>
              </div>

              <div className="space-y-1 mb-6 md:mb-8">
                <label className="text-[10px] font-black text-brown/40 uppercase tracking-widest ml-1">Short Description</label>
                <textarea 
                  required
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                  className="w-full px-5 py-3 bg-cream border border-brown/10 rounded-xl focus:outline-none focus:border-rose text-brown font-bold resize-none h-20 md:h-24 text-sm"
                  placeholder="The flavor profile..."
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full py-4 md:py-5 bg-brown text-cream font-black rounded-2xl hover:bg-rose hover:text-brown transition-all shadow-xl uppercase tracking-widest text-[10px]"
              >
                Add to Storefront
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MerchantDashboard;
