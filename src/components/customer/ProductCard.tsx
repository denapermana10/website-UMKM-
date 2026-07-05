import React from 'react';
import { Product } from '../../types';
import { useStore } from '../../context/StoreContext';
import { Star, Heart, ShoppingBag, Zap, Eye, Check } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  layout?: 'grid' | 'list';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, layout = 'grid' }) => {
  const { 
    setSelectedProductId, setView, 
    addToCart, wishlistIds, toggleWishlist,
    categories, brands
  } = useStore();

  const isWishlisted = wishlistIds.includes(product.id);
  const category = categories.find(c => c.id === product.category_id);
  const brand = brands.find(b => b.id === product.brand_id);

  const price = product.discount_price || product.price;
  const discountPercent = product.discount_price 
    ? Math.round(((product.price - product.discount_price) / product.price) * 100) 
    : 0;

  const handleCardClick = () => {
    setSelectedProductId(product.id);
    setView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultColor = product.variations?.colors?.[0];
    const defaultSize = product.variations?.sizes?.[0];
    addToCart(product, 1, defaultColor, defaultSize);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultColor = product.variations?.colors?.[0];
    const defaultSize = product.variations?.sizes?.[0];
    addToCart(product, 1, defaultColor, defaultSize);
    setView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (layout === 'list') {
    return (
      <div 
        onClick={handleCardClick}
        className="bg-white rounded-2xl border border-slate-100 p-4 sm:p-5 hover:shadow-xl hover:shadow-slate-200/50 hover:border-slate-200 transition-all cursor-pointer flex flex-col sm:flex-row gap-5 group relative overflow-hidden"
      >
        {/* Thumbnail */}
        <div className="relative w-full sm:w-52 h-52 rounded-xl overflow-hidden bg-slate-50 shrink-0">
          <img 
            src={product.images[0]} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {discountPercent > 0 && (
            <span className="absolute top-2 left-2 bg-red-500 text-white text-[9px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">
              -{discountPercent}% OFF
            </span>
          )}
          <button
            onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
            className={`absolute top-2 right-2 p-2 rounded-full backdrop-blur-md transition-all shadow-xs ${
              isWishlisted ? 'bg-red-500 text-white' : 'bg-white/80 text-slate-700 hover:text-red-600'
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
          </button>
        </div>

        {/* Info */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">
              <span className="text-slate-600">{category?.name || 'UMKM'}</span>
              <span>•</span>
              <span>{brand?.name || 'Lokal'}</span>
            </div>
            <h3 className="font-semibold text-slate-900 text-base md:text-lg group-hover:text-indigo-600 transition-colors line-clamp-2">
              {product.name}
            </h3>
            <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 mt-5 pt-4 border-t border-slate-100">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold text-slate-900 font-sans">
                  Rp {price.toLocaleString('id-ID')}
                </span>
                {product.discount_price && (
                  <span className="text-xs text-slate-400 line-through">
                    Rp {product.price.toLocaleString('id-ID')}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex items-center text-yellow-400">
                  <Star className="w-3.5 h-3.5 fill-yellow-400" />
                  <span className="text-xs font-bold text-slate-700 ml-1">{product.rating}</span>
                </div>
                <span className="text-xs text-slate-400">({product.review_count} Ulasan)</span>
                <span className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
                  Stok: {product.stock}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleAddToCart}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium rounded-xl text-xs transition-colors flex items-center gap-1.5"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>+ Keranjang</span>
              </button>
              <button
                onClick={handleBuyNow}
                className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl text-xs transition-all shadow-sm flex items-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                <span>Beli Langsung</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default Grid Layout
  return (
    <div 
      onClick={handleCardClick}
      className="bg-white rounded-2xl border border-slate-100 p-4 hover:border-slate-200 shadow-xs hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 cursor-pointer flex flex-col justify-between group overflow-hidden relative"
    >
      {/* Thumbnail Box */}
      <div className="relative aspect-square w-full bg-slate-50 rounded-xl overflow-hidden mb-3">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
          {discountPercent > 0 && (
            <span className="bg-red-500 text-white text-[9px] font-bold px-2 py-1 rounded-md uppercase tracking-wider shadow-xs">
              HEMAT {discountPercent}%
            </span>
          )}
          {product.featured && (
            <span className="bg-slate-900 text-white text-[9px] font-bold px-2 py-1 rounded-md uppercase tracking-wider shadow-xs flex items-center gap-1">
              ★ UNGGULAN
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
          className={`absolute top-2 right-2 p-2 rounded-full backdrop-blur-md transition-all shadow-xs z-10 ${
            isWishlisted ? 'bg-red-500 text-white scale-105' : 'bg-white/80 text-slate-700 hover:text-red-600 hover:bg-white'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-white' : ''}`} />
        </button>

        {/* Quick View overlay on hover */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity flex justify-center">
          <span className="text-white text-[11px] font-medium flex items-center gap-1 bg-black/40 px-3 py-1 rounded-lg backdrop-blur-xs">
            <Eye className="w-3 h-3" />
            Lihat Detail
          </span>
        </div>
      </div>

      {/* Content Body */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">
            <span className="text-slate-500 truncate max-w-[120px]">{category?.name || 'UMKM'}</span>
            <span className="text-[10px] bg-slate-50 text-slate-500 px-1.5 py-0.5 rounded-md font-mono">
              Stok: {product.stock}
            </span>
          </div>

          <h3 className="font-semibold text-slate-800 text-sm group-hover:text-indigo-600 transition-colors line-clamp-2 leading-snug">
            {product.name}
          </h3>

          <div className="flex items-center gap-1.5 mt-1.5">
            <div className="flex items-center text-yellow-400">
              <Star className="w-3 h-3 fill-yellow-400" />
              <span className="text-xs font-bold text-slate-700 ml-1">{product.rating}</span>
            </div>
            <span className="text-[11px] text-slate-400">({product.review_count})</span>
            <span>•</span>
            <span className="text-[11px] text-slate-400">Terjual {product.sold_count}+</span>
          </div>
        </div>

        {/* Price & Actions */}
        <div className="mt-3 pt-2.5 border-t border-slate-100">
          <div className="flex items-baseline justify-between mb-2.5">
            <div>
              {product.discount_price && (
                <span className="block text-[11px] text-slate-400 line-through -mb-0.5">
                  Rp {product.price.toLocaleString('id-ID')}
                </span>
              )}
              <span className="text-base font-bold text-slate-900 font-sans">
                Rp {price.toLocaleString('id-ID')}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-1.5">
            <button
              onClick={handleAddToCart}
              title="Tambah ke Keranjang"
              className="col-span-2 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium rounded-xl text-xs transition-colors flex items-center justify-center gap-1"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>+Cart</span>
            </button>

            <button
              onClick={handleBuyNow}
              title="Beli Sekarang"
              className="col-span-3 py-2 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl text-xs transition-all shadow-xs flex items-center justify-center gap-1"
            >
              <Zap className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
              <span>Beli Sekarang</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
