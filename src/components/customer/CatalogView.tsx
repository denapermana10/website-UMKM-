import React, { useState, useMemo } from 'react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from './ProductCard';
import { 
  Filter, Grid, List as ListIcon, SlidersHorizontal, 
  X, Check, RotateCcw, Search, Sparkles, Tag 
} from 'lucide-react';

export const CatalogView: React.FC = () => {
  const { 
    products, categories, brands, 
    selectedCategorySlug, setSelectedCategorySlug 
  } = useStore();

  // View state
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Filter states
  const [search, setSearch] = useState('');
  const [selectedBrandId, setSelectedBrandId] = useState<string | null>(null);
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [minRating, setMinRating] = useState<number>(0);
  const [onlyPromo, setOnlyPromo] = useState(false);
  const [onlyInStock, setOnlyInStock] = useState(true);

  // Sorting state
  const [sortBy, setSortBy] = useState<'terbaru' | 'terlaris' | 'termurah' | 'tertinggi' | 'rating'>('terbaru');

  const handleResetFilters = () => {
    setSelectedCategorySlug(null);
    setSelectedBrandId(null);
    setMinPrice('');
    setMaxPrice('');
    setMinRating(0);
    setOnlyPromo(false);
    setOnlyInStock(true);
    setSearch('');
  };

  const filteredAndSortedProducts = useMemo(() => {
    return products.filter((p) => {
      if (p.status !== 'active') return false;

      // Category filter
      if (selectedCategorySlug) {
        const cat = categories.find(c => c.slug === selectedCategorySlug);
        if (cat && p.category_id !== cat.id) return false;
      }

      // Brand filter
      if (selectedBrandId && p.brand_id !== selectedBrandId) return false;

      // Search keyword
      if (search) {
        const q = search.toLowerCase();
        const matchName = p.name.toLowerCase().includes(q);
        const matchDesc = p.description.toLowerCase().includes(q);
        const matchSku = p.sku.toLowerCase().includes(q);
        if (!matchName && !matchDesc && !matchSku) return false;
      }

      // Price Range
      const effectivePrice = p.discount_price || p.price;
      if (minPrice && effectivePrice < Number(minPrice)) return false;
      if (maxPrice && effectivePrice > Number(maxPrice)) return false;

      // Rating
      if (minRating > 0 && p.rating < minRating) return false;

      // Promo checkbox
      if (onlyPromo && p.discount_price === undefined) return false;

      // In stock checkbox
      if (onlyInStock && p.stock <= 0) return false;

      return true;
    }).sort((a, b) => {
      const priceA = a.discount_price || a.price;
      const priceB = b.discount_price || b.price;

      switch (sortBy) {
        case 'terbaru':
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        case 'terlaris':
          return b.sold_count - a.sold_count;
        case 'termurah':
          return priceA - priceB;
        case 'tertinggi':
          return priceB - priceA;
        case 'rating':
          return b.rating - a.rating;
        default:
          return 0;
      }
    });
  }, [products, categories, selectedCategorySlug, selectedBrandId, search, minPrice, maxPrice, minRating, onlyPromo, onlyInStock, sortBy]);

  const activeCategory = categories.find(c => c.slug === selectedCategorySlug);

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-slate-800">
        <div>
          <span className="text-xs font-bold text-indigo-300 uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm border border-white/10">
            {activeCategory ? `Kategori: ${activeCategory.name}` : 'Katalog Nusantara'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight mt-3 font-sans">
            {activeCategory ? activeCategory.name : 'Semua Produk UMKM'}
          </h2>
          <p className="text-sm text-slate-300 mt-1 max-w-xl">
            Temukan produk pilihan asli buatan pengrajin lokal dengan harga terbaik dan jaminan kualitas 100%.
          </p>
        </div>

        {/* Quick Search in Catalog */}
        <div className="w-full md:w-80 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
          <input
            type="text"
            placeholder="Saring nama / motif..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white text-slate-800 pl-10 pr-4 py-2.5 rounded-xl text-xs font-medium focus:outline-none shadow-md"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-3 text-slate-400 hover:text-slate-600">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Main Grid Layout (Sidebar Filter + Product Grid) */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Sidebar Filter (Desktop) */}
        <aside className="hidden lg:block w-72 bg-white p-6 rounded-2xl border border-slate-100 shadow-xs shrink-0 sticky top-24 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <h3 className="font-semibold text-slate-900 flex items-center gap-2 text-sm">
              <Filter className="w-4 h-4 text-slate-700" />
              <span>Filter Produk</span>
            </h3>
            <button
              onClick={handleResetFilters}
              title="Reset Filter"
              className="text-xs font-medium text-slate-500 hover:text-slate-800 flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          {/* 1. Kategori */}
          <div>
            <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">Kategori</h4>
            <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
              <button
                onClick={() => setSelectedCategorySlug(null)}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-colors ${
                  !selectedCategorySlug ? 'bg-slate-900 text-white font-semibold shadow-xs' : 'hover:bg-slate-50 text-slate-700'
                }`}
              >
                <span>Semua Kategori</span>
                <span>({products.filter(p => p.status === 'active').length})</span>
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategorySlug(cat.slug)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-colors ${
                    selectedCategorySlug === cat.slug ? 'bg-slate-900 text-white font-semibold shadow-xs' : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <span className="truncate">{cat.name}</span>
                  <span>({products.filter(p => p.category_id === cat.id && p.status === 'active').length})</span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Rentang Harga */}
          <div className="pt-4 border-t border-slate-100">
            <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">Rentang Harga (Rp)</h4>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                placeholder="Min Rp"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-indigo-500"
              />
              <input
                type="number"
                placeholder="Max Rp"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* 3. Brand / Pengrajin */}
          <div className="pt-4 border-t border-slate-100">
            <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">Brand & Pengrajin</h4>
            <div className="space-y-1 max-h-40 overflow-y-auto pr-1">
              <button
                onClick={() => setSelectedBrandId(null)}
                className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                  !selectedBrandId ? 'bg-slate-100 text-slate-900 font-semibold' : 'hover:bg-slate-50 text-slate-600'
                }`}
              >
                Semua Brand
              </button>
              {brands.map((br) => (
                <button
                  key={br.id}
                  onClick={() => setSelectedBrandId(br.id)}
                  className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                    selectedBrandId === br.id ? 'bg-slate-100 text-slate-900 font-semibold' : 'hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  {br.name}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Minimum Rating */}
          <div className="pt-4 border-t border-slate-100">
            <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">Rating Ulasan</h4>
            <div className="space-y-1">
              {[4.5, 4.0, 0].map((star) => (
                <button
                  key={star}
                  onClick={() => setMinRating(star)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-colors ${
                    minRating === star ? 'bg-slate-100 text-slate-900 font-semibold' : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <span>{star === 0 ? 'Semua Rating' : `★ ${star} ke atas`}</span>
                  {minRating === star && <Check className="w-3.5 h-3.5 text-slate-900" />}
                </button>
              ))}
            </div>
          </div>

          {/* 5. Tipe Promo & Stok */}
          <div className="pt-4 border-t border-slate-100 space-y-2.5">
            <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyPromo}
                onChange={(e) => setOnlyPromo(e.target.checked)}
                className="w-3.5 h-3.5 rounded text-slate-900 focus:ring-slate-500 border-slate-300"
              />
              <span>🔥 Sedang Diskon / Promo</span>
            </label>

            <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
                className="w-3.5 h-3.5 rounded text-slate-900 focus:ring-slate-500 border-slate-300"
              />
              <span>📦 Stok Tersedia (Ready)</span>
            </label>
          </div>
        </aside>

        {/* Product Catalog Area */}
        <div className="flex-1 w-full space-y-6">
          
          {/* Top Bar: Count + Sorting + Grid/List Toggle + Mobile Filter btn */}
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsMobileFilterOpen(true)}
                className="lg:hidden px-3.5 py-2 bg-slate-100 text-slate-800 font-medium rounded-xl text-xs flex items-center gap-1.5"
              >
                <Filter className="w-3.5 h-3.5" />
                <span>Filter</span>
              </button>
              <p className="text-xs text-slate-500">
                Menampilkan <strong className="text-slate-900 font-semibold">{filteredAndSortedProducts.length}</strong> produk
              </p>
            </div>

            <div className="flex items-center gap-3">
              {/* Sorting Selector */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 hidden sm:inline">Urutkan:</span>
                <select
                  value={sortBy}
                  onChange={(e: any) => setSortBy(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-800 focus:outline-none focus:border-indigo-500 cursor-pointer"
                >
                  <option value="terbaru">🆕 Terbaru Rilis</option>
                  <option value="terlaris">🔥 Terlaris (Sold)</option>
                  <option value="termurah">📉 Harga Termurah</option>
                  <option value="tertinggi">📈 Harga Tertinggi</option>
                  <option value="rating">⭐ Rating Tertinggi</option>
                </select>
              </div>

              {/* Grid vs List View Toggle */}
              <div className="flex items-center bg-slate-100 p-1 rounded-xl">
                <button
                  onClick={() => setLayout('grid')}
                  title="Tampilan Grid"
                  className={`p-1.5 rounded-lg transition-all ${layout === 'grid' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setLayout('list')}
                  title="Tampilan List"
                  className={`p-1.5 rounded-lg transition-all ${layout === 'list' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  <ListIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Active Filter Pills */}
          {(selectedCategorySlug || selectedBrandId || minPrice || maxPrice || minRating > 0 || onlyPromo || !onlyInStock || search) && (
            <div className="flex flex-wrap items-center gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
              <span className="text-xs font-semibold text-slate-700 mr-1">Filter Aktif:</span>
              
              {selectedCategorySlug && (
                <span className="inline-flex items-center gap-1.5 bg-white text-slate-800 border border-slate-200 px-3 py-1 rounded-lg text-xs font-medium shadow-xs">
                  Kategori: {activeCategory?.name}
                  <button onClick={() => setSelectedCategorySlug(null)} className="hover:text-red-600"><X className="w-3 h-3" /></button>
                </span>
              )}

              {selectedBrandId && (
                <span className="inline-flex items-center gap-1.5 bg-white text-slate-800 border border-slate-200 px-3 py-1 rounded-lg text-xs font-medium shadow-xs">
                  Brand: {brands.find(b => b.id === selectedBrandId)?.name}
                  <button onClick={() => setSelectedBrandId(null)} className="hover:text-red-600"><X className="w-3 h-3" /></button>
                </span>
              )}

              {(minPrice || maxPrice) && (
                <span className="inline-flex items-center gap-1.5 bg-white text-slate-800 border border-slate-200 px-3 py-1 rounded-lg text-xs font-medium shadow-xs">
                  Harga: {minPrice ? `Rp ${Number(minPrice).toLocaleString()}` : '0'} - {maxPrice ? `Rp ${Number(maxPrice).toLocaleString()}` : 'Max'}
                  <button onClick={() => { setMinPrice(''); setMaxPrice(''); }} className="hover:text-red-600"><X className="w-3 h-3" /></button>
                </span>
              )}

              {onlyPromo && (
                <span className="inline-flex items-center gap-1.5 bg-red-50 text-red-700 border border-red-100 px-3 py-1 rounded-lg text-xs font-medium shadow-xs">
                  🔥 Sedang Promo
                  <button onClick={() => setOnlyPromo(false)} className="hover:text-red-600"><X className="w-3 h-3" /></button>
                </span>
              )}

              <button
                onClick={handleResetFilters}
                className="text-xs font-semibold text-slate-500 hover:text-slate-900 hover:underline ml-auto"
              >
                Hapus Semua
              </button>
            </div>
          )}

          {/* Product Cards List / Grid */}
          {filteredAndSortedProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center space-y-4">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-400">
                <Search className="w-8 h-8" />
              </div>
              <h4 className="text-base font-semibold text-slate-800">Tidak ada produk yang sesuai filter</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Coba ubah kata kunci pencarian, hapus filter kategori, atau atur ulang rentang harga Anda.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-5 py-2.5 bg-slate-900 text-white font-medium rounded-xl text-xs shadow-sm hover:bg-slate-800 transition-all"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className={layout === 'grid' ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
              {filteredAndSortedProducts.map((prod) => (
                <ProductCard key={prod.id} product={prod} layout={layout} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Sidebar Modal */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs lg:hidden">
          <div className="w-80 bg-white h-full p-6 overflow-y-auto space-y-6 shadow-2xl animate-in slide-in-from-right duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="font-semibold text-slate-900 text-base">Filter Produk</h3>
              <button onClick={() => setIsMobileFilterOpen(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile filter controls */}
            <div className="space-y-4">
              <button
                onClick={handleResetFilters}
                className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl text-xs flex items-center justify-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Semua Filter
              </button>

              <div>
                <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Kategori</h4>
                <div className="space-y-1">
                  <button
                    onClick={() => setSelectedCategorySlug(null)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium ${!selectedCategorySlug ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-700'}`}
                  >
                    Semua Kategori
                  </button>
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategorySlug(cat.slug)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium ${selectedCategorySlug === cat.slug ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-700'}`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="w-full py-3 bg-slate-900 text-white font-medium rounded-xl text-sm shadow-sm hover:bg-slate-800"
                >
                  Terapkan Filter ({filteredAndSortedProducts.length} Produk)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
