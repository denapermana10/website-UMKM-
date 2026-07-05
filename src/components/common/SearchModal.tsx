import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../../context/StoreContext';
import { Search, X, Tag, ArrowRight, TrendingUp, Sparkles } from 'lucide-react';

export const SearchModal: React.FC = () => {
  const { 
    isSearchModalOpen, setIsSearchModalOpen, 
    products, categories, 
    setSelectedProductId, setView, setSelectedCategorySlug 
  } = useStore();
  
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchModalOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isSearchModalOpen]);

  if (!isSearchModalOpen) return null;

  const filteredProducts = products.filter(p => 
    p.status === 'active' && (
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase()) ||
      p.sku.toLowerCase().includes(query.toLowerCase())
    )
  ).slice(0, 5);

  const filteredCategories = categories.filter(c => 
    c.name.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3);

  const handleSelectProduct = (id: string) => {
    setSelectedProductId(id);
    setView('product-detail');
    setIsSearchModalOpen(false);
  };

  const handleSelectCategory = (slug: string) => {
    setSelectedCategorySlug(slug);
    setView('catalog');
    setIsSearchModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-slate-900/40 backdrop-blur-xs transition-opacity">
      <div 
        className="w-full max-w-2xl bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >
        {/* Search Bar */}
        <div className="relative flex items-center px-6 py-4 border-b border-slate-100">
          <Search className="w-5 h-5 text-slate-400 mr-3" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Cari produk UMKM (contoh: Kopi, Batik, Rotan, Sepatu)..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="w-full text-slate-900 placeholder-slate-400 text-base font-light focus:outline-none bg-transparent font-sans"
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="p-1 text-slate-400 hover:text-slate-600 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          <button
            onClick={() => setIsSearchModalOpen(false)}
            className="ml-4 px-3 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-100 rounded-lg transition-colors border border-slate-200"
          >
            ESC / Tutup
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {query === '' ? (
            <div className="space-y-6">
              <div>
                <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-3">
                  <TrendingUp className="w-4 h-4 text-slate-900" />
                  Pencarian Terpopuler
                </h4>
                <div className="flex flex-wrap gap-2">
                  {['Kopi Gayo', 'Batik Cap Pekalongan', 'Tas Rotan Bali', 'Sepatu Kulit Garut', 'Keripik Pisang', 'Lulur Jawa'].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setQuery(tag)}
                      className="px-3.5 py-2 bg-slate-100 text-slate-800 hover:bg-slate-200/80 rounded-xl text-xs font-medium transition-colors flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-slate-600" />
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">
                  Kategori UMKM Pilihan
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => handleSelectCategory(cat.slug)}
                      className="p-3.5 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 hover:border-slate-300 rounded-xl text-left transition-all flex items-center justify-between group"
                    >
                      <span className="font-medium text-xs text-slate-900">{cat.name}</span>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-slate-900 group-hover:translate-x-1 transition-transform" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Autocomplete Category Matches */}
              {filteredCategories.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Kategori Cocok</h4>
                  <div className="flex gap-2">
                    {filteredCategories.map(c => (
                      <button
                        key={c.id}
                        onClick={() => handleSelectCategory(c.slug)}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 rounded-lg text-xs font-medium flex items-center gap-1"
                      >
                        <Tag className="w-3 h-3" />
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Autocomplete Product Matches */}
              <div>
                <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">
                  Produk ({filteredProducts.length})
                </h4>
                {filteredProducts.length === 0 ? (
                  <div className="text-center py-8 text-slate-500 bg-slate-50 rounded-xl text-xs">
                    Tidak ada produk dengan kata kunci "<span className="font-semibold text-slate-900">{query}</span>"
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredProducts.map(p => (
                      <div
                        key={p.id}
                        onClick={() => handleSelectProduct(p.id)}
                        className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-xl cursor-pointer border border-transparent hover:border-slate-200 transition-all group"
                      >
                        <img 
                          src={p.images[0]} 
                          alt={p.name} 
                          className="w-14 h-14 object-cover rounded-lg shrink-0 border border-slate-100"
                        />
                        <div className="flex-1 min-w-0">
                          <h5 className="font-medium text-slate-900 group-hover:text-slate-900 truncate text-xs sm:text-sm">
                            {p.name}
                          </h5>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="font-semibold text-slate-900 text-xs font-sans">
                              Rp {(p.discount_price || p.price).toLocaleString('id-ID')}
                            </span>
                            {p.discount_price && (
                              <span className="text-[11px] text-slate-400 line-through">
                                Rp {p.price.toLocaleString('id-ID')}
                              </span>
                            )}
                            <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-600">
                              Stok: {p.stock}
                            </span>
                          </div>
                        </div>
                        <div className="p-2 text-slate-400 group-hover:text-slate-900 group-hover:translate-x-1 transition-all">
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
        
        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
          <span>💡 Tips: Ketik nama produk, daerah pengrajin, atau kategori.</span>
          <span className="font-mono">UMKM Store v1.0</span>
        </div>
      </div>
    </div>
  );
};
