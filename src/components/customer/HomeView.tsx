import React from 'react';
import { useStore } from '../../context/StoreContext';
import { HeroBanner } from './HeroBanner';
import { ProductCard } from './ProductCard';
import { 
  Sparkles, ArrowRight, TrendingUp, Flame, Star, Quote, 
  BookOpen, ShieldCheck, Truck, RefreshCw, Award, Coffee, 
  Shirt, Palette, Watch, Home, Heart 
} from 'lucide-react';

export const HomeView: React.FC = () => {
  const { 
    products, categories, brands, reviews, blogs, 
    setView, setSelectedCategorySlug, setSelectedBlogId, setSelectedProductId 
  } = useStore();

  const activeProducts = products.filter(p => p.status === 'active');
  const featuredProducts = activeProducts.filter(p => p.featured).slice(0, 4);
  const newArrivals = [...activeProducts].sort((a, b) => 
    new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  ).slice(0, 4);
  const bestSellers = [...activeProducts].sort((a, b) => b.sold_count - a.sold_count).slice(0, 4);
  const promoProducts = activeProducts.filter(p => p.discount_price !== undefined).slice(0, 4);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Coffee': return <Coffee className="w-6 h-6" />;
      case 'Shirt': return <Shirt className="w-6 h-6" />;
      case 'Palette': return <Palette className="w-6 h-6" />;
      case 'Watch': return <Watch className="w-6 h-6" />;
      case 'Home': return <Home className="w-6 h-6" />;
      default: return <Sparkles className="w-6 h-6" />;
    }
  };

  return (
    <div className="space-y-16 pb-12 animate-in fade-in duration-300">
      
      {/* 1. Hero Banner Section */}
      <section>
        <HeroBanner />
      </section>

      {/* 2. Kategori UMKM Pilihan Grid */}
      <section>
        <div className="flex items-end justify-between mb-6">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Eksplorasi Karya
            </span>
            <h3 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 mt-1 font-sans">
              Kategori Produk UMKM
            </h3>
          </div>
          <button
            onClick={() => { setSelectedCategorySlug(null); setView('catalog'); }}
            className="text-xs font-bold uppercase tracking-widest text-slate-900 hover:text-indigo-600 flex items-center gap-1.5 transition-colors group"
          >
            <span>Lihat Semua</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => { setSelectedCategorySlug(cat.slug); setView('catalog'); }}
              className="bg-white hover:bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-slate-200 shadow-xs hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col items-center text-center group"
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-50 group-hover:bg-slate-900 group-hover:text-white text-slate-700 flex items-center justify-center mb-4 transition-all shadow-xs">
                {getCategoryIcon(cat.icon)}
              </div>
              <h4 className="font-semibold text-slate-900 text-sm md:text-base group-hover:text-indigo-600 transition-colors">
                {cat.name}
              </h4>
              <span className="text-xs text-slate-400 mt-1 font-medium">
                {cat.product_count || 5}+ Produk
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Promo Spesial & Flash Sale Section */}
      {promoProducts.length > 0 && (
        <section className="bg-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden border border-slate-800">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8 relative z-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-indigo-300 border border-white/20 font-bold text-xs rounded-full uppercase tracking-widest mb-3 backdrop-blur-md">
                <Flame className="w-4 h-4 text-indigo-400" />
                <span>Promo Spesial UMKM</span>
              </div>
              <h3 className="text-2xl md:text-4xl font-light tracking-tight font-sans">
                Diskon Teratas <span className="font-bold">Minggu Ini</span>
              </h3>
              <p className="text-slate-300 text-sm mt-1">
                Gunakan kode voucher <strong className="text-white underline font-bold">UMKMBERKARYA</strong> saat checkout untuk tambahan diskon 15%!
              </p>
            </div>

            <button
              onClick={() => { setSelectedCategorySlug(null); setView('catalog'); }}
              className="px-6 py-3 bg-white text-slate-900 hover:bg-slate-100 font-bold rounded-full text-xs uppercase tracking-widest transition-all shadow-md flex items-center gap-2 shrink-0 group"
            >
              <span>Borong Semua Promo</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {promoProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </section>
      )}

      {/* 4. Produk Terlaris (Best Sellers) */}
      <section>
        <div className="flex items-end justify-between mb-6">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 w-fit">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Incaran Pembeli</span>
            </span>
            <h3 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 mt-1 font-sans">
              Produk UMKM Terlaris
            </h3>
          </div>
          <button
            onClick={() => { setSelectedCategorySlug(null); setView('catalog'); }}
            className="text-xs font-bold uppercase tracking-widest text-slate-900 hover:text-indigo-600 flex items-center gap-1.5 transition-colors group"
          >
            <span>Lihat Semua</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>

      {/* 5. Brand & Pengrajin Mitra Carousel */}
      <section className="bg-slate-50/60 rounded-3xl p-8 border border-slate-100">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Kolaborator & Pengrajin Asli</h4>
          <h3 className="text-xl font-bold tracking-tight text-slate-900 mt-1">Mitra Brand UMKM Nusantara</h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 items-center justify-center">
          {brands.map((br) => (
            <div 
              key={br.id}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-all flex flex-col items-center justify-center text-center h-32 group"
            >
              <img 
                src={br.logo} 
                alt={br.name} 
                className="w-16 h-16 object-cover rounded-full mb-3 ring-1 ring-slate-200 group-hover:scale-105 transition-transform"
              />
              <span className="font-semibold text-xs text-slate-800 group-hover:text-indigo-600 truncate w-full">{br.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Produk Terbaru (New Arrivals) */}
      <section>
        <div className="flex items-end justify-between mb-6">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Rilis Terkini
            </span>
            <h3 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 mt-1 font-sans">
              Produk Baru dari Pengrajin
            </h3>
          </div>
          <button
            onClick={() => { setSelectedCategorySlug(null); setView('catalog'); }}
            className="text-xs font-bold uppercase tracking-widest text-slate-900 hover:text-indigo-600 flex items-center gap-1.5 transition-colors group"
          >
            <span>Lihat Semua</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>

      {/* 7. Customer Testimonies */}
      <section className="bg-slate-50/80 rounded-3xl p-8 sm:p-12 border border-slate-100">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest bg-white px-3 py-1 rounded-full border border-slate-200 shadow-xs">
            Bukti Kepuasan
          </span>
          <h3 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 mt-2">
            Apa Kata Pembeli UMKM Store?
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            Ribuan ulasan bintang 5 dari pelanggan di seluruh provinsi Indonesia yang puas dengan kualitas produk lokal kami.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.slice(0, 3).map((rev) => {
            const prod = products.find(p => p.id === rev.product_id);
            return (
              <div key={rev.id} className="bg-white p-6 rounded-2xl shadow-xs border border-slate-100 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <img src={rev.user_avatar} alt={rev.user_name} className="w-10 h-10 rounded-full object-cover ring-1 ring-slate-200" />
                      <div>
                        <h5 className="font-semibold text-slate-900 text-sm">{rev.user_name}</h5>
                        <span className="text-[10px] text-slate-500 font-medium">Pembeli Terverifikasi</span>
                      </div>
                    </div>
                    <div className="flex text-yellow-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-yellow-400" />
                      ))}
                    </div>
                  </div>

                  <Quote className="w-5 h-5 text-slate-300 mb-2" />
                  <p className="text-xs text-slate-600 leading-relaxed italic">
                    "{rev.review}"
                  </p>
                </div>

                {prod && (
                  <div 
                    onClick={() => { setSelectedProductId(prod.id); setView('product-detail'); }}
                    className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3 cursor-pointer hover:bg-slate-50 p-2 rounded-xl transition-colors"
                  >
                    <img src={prod.images[0]} alt={prod.name} className="w-10 h-10 rounded-lg object-cover" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-800 truncate">{prod.name}</p>
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Lihat Produk →</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. Artikel & Edukasi Blog */}
      <section>
        <div className="flex items-end justify-between mb-6">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Inspirasi & Edukasi
            </span>
            <h3 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 mt-1 font-sans">
              Artikel & Berita UMKM
            </h3>
          </div>
          <button
            onClick={() => setView('blog')}
            className="text-xs font-bold uppercase tracking-widest text-slate-900 hover:text-indigo-600 flex items-center gap-1.5 transition-colors group"
          >
            <span>Semua Artikel</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogs.slice(0, 2).map((blog) => (
            <div
              key={blog.id}
              onClick={() => { setSelectedBlogId(blog.id); setView('blog-detail'); }}
              className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-xs hover:shadow-xl transition-all cursor-pointer group flex flex-col sm:flex-row gap-6 p-4"
            >
              <div className="w-full sm:w-56 h-56 rounded-xl overflow-hidden bg-slate-50 shrink-0">
                <img src={blog.thumbnail} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="flex-1 flex flex-col justify-between py-2">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold mb-2">
                    <span className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md text-[10px] uppercase tracking-wider">{blog.category}</span>
                    <span>•</span>
                    <span className="text-slate-400 font-normal">{new Date(blog.created_at).toLocaleDateString('id-ID')}</span>
                  </div>
                  <h4 className="font-semibold text-slate-900 text-base md:text-lg group-hover:text-indigo-600 transition-colors line-clamp-2 leading-snug">
                    {blog.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-2 line-clamp-3 leading-relaxed">
                    {blog.excerpt}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                  <span>Oleh: {blog.author}</span>
                  <span className="text-slate-900 font-semibold group-hover:translate-x-1 transition-transform">Baca Selengkapnya →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
