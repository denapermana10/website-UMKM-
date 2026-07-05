import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  Star, Heart, ShoppingBag, Zap, Share2, MessageCircle, 
  Truck, ShieldCheck, Check, ChevronLeft, Video, X, Send, Award, Clock 
} from 'lucide-react';

export const ProductDetailView: React.FC = () => {
  const { 
    selectedProductId, products, categories, brands, reviews,
    addToCart, wishlistIds, toggleWishlist, setView, addReview, currentUser, settings, showToast
  } = useStore();

  const product = products.find(p => p.id === selectedProductId);
  const category = categories.find(c => c.id === product?.category_id);
  const brand = brands.find(b => b.id === product?.brand_id);
  const isWishlisted = product ? wishlistIds.includes(product.id) : false;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  
  // Variations & Qty
  const [selectedColor, setSelectedColor] = useState<string | undefined>(product?.variations?.colors?.[0]);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(product?.variations?.sizes?.[0]);
  const [qty, setQty] = useState(1);
  const [buyerNote, setBuyerNote] = useState('');

  // Shipping Fee Simulator
  const [destCity, setDestCity] = useState('Jakarta Selatan');
  const [selectedCourier, setSelectedCourier] = useState('JNE');
  const [shippingResult, setShippingResult] = useState<any[]>([]);
  const [isCalculatingShipping, setIsCalculatingShipping] = useState(false);

  // New Review Form
  const [ratingInput, setRatingInput] = useState(5);
  const [reviewInput, setReviewInput] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedColor(product.variations?.colors?.[0]);
      setSelectedSize(product.variations?.sizes?.[0]);
      setQty(1);
      calculateShipping(selectedCourier, destCity);
    }
  }, [product?.id]);

  const calculateShipping = async (courier: string, dest: string) => {
    setIsCalculatingShipping(true);
    try {
      const res = await fetch('/api/shipping/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courier,
          destination: dest,
          weight_gram: (product?.weight || 300) * qty
        })
      });
      const data = await res.json();
      if (data.success) {
        setShippingResult(data.services);
      }
    } catch (err) {
      console.error('Error calculating shipping:', err);
    } finally {
      setIsCalculatingShipping(false);
    }
  };

  if (!product) {
    return (
      <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
        <h3 className="text-xl font-bold text-gray-800">Produk tidak ditemukan</h3>
        <button onClick={() => setView('catalog')} className="mt-4 px-6 py-2.5 bg-emerald-600 text-white rounded-xl font-bold text-sm">
          Kembali ke Katalog
        </button>
      </div>
    );
  }

  const price = product.discount_price || product.price;
  const discountPercent = product.discount_price 
    ? Math.round(((product.price - product.discount_price) / product.price) * 100) 
    : 0;
  const productReviews = reviews.filter(r => r.product_id === product.id && r.status === 'approved');

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('🔗 Tautan produk berhasil disalin ke clipboard!');
    }
  };

  const handleWhatsAppChat = () => {
    const text = `Halo Admin ${settings.store_name}, saya tertarik dengan produk:\n*${product.name}*\nHarga: Rp ${price.toLocaleString('id-ID')}\nApakah stok masih tersedia?`;
    window.open(`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleAddToCart = () => {
    addToCart(product, qty, selectedColor, selectedSize, buyerNote);
  };

  const handleBuyNow = () => {
    addToCart(product, qty, selectedColor, selectedSize, buyerNote);
    setView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewInput.trim()) return;
    addReview({
      product_id: product.id,
      user_id: currentUser.id,
      user_name: currentUser.fullname,
      user_avatar: currentUser.avatar,
      rating: ratingInput,
      review: reviewInput
    });
    setReviewInput('');
  };

  return (
    <div className="space-y-12 pb-16 animate-in fade-in duration-300">
      
      {/* Breadcrumb Back Button */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setView('catalog')}
          className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-xs"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Kembali ke Katalog</span>
        </button>
        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-slate-900 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-xs transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Bagikan</span>
          </button>
          <button
            onClick={() => toggleWishlist(product.id)}
            className={`inline-flex items-center gap-2 text-xs font-medium px-3.5 py-2 rounded-xl border transition-all shadow-xs ${
              isWishlisted ? 'bg-red-50 border-red-200 text-red-600' : 'bg-white border-slate-200 text-slate-600 hover:text-red-600'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-red-500' : ''}`} />
            <span>{isWishlisted ? 'Diwishlist' : 'Wishlist'}</span>
          </button>
        </div>
      </div>

      {/* Main Product Overview Grid */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 sm:p-10 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Gallery Column (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 shadow-inner">
            <img
              src={product.images[activeImageIndex]}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-300"
            />
            {discountPercent > 0 && (
              <span className="absolute top-4 left-4 bg-red-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg shadow-xs uppercase tracking-wider">
                HEMAT {discountPercent}%
              </span>
            )}
            {product.video_url && (
              <button
                onClick={() => setIsVideoModalOpen(true)}
                className="absolute bottom-4 right-4 bg-slate-900/80 hover:bg-slate-900 text-white text-xs font-medium px-4 py-2.5 rounded-xl backdrop-blur-md flex items-center gap-2 shadow-sm transition-all"
              >
                <Video className="w-4 h-4 text-indigo-400" />
                <span>Lihat Video Produk</span>
              </button>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                    activeImageIndex === idx ? 'border-slate-900 ring-2 ring-slate-900/20 scale-95' : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Details & Actions Column (6 cols) */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div>
            {/* Category & Brand info */}
            <div className="flex items-center justify-between text-xs text-slate-400 font-medium mb-2">
              <span className="text-slate-900 font-semibold uppercase tracking-wider">{category?.name || 'UMKM Nusantara'}</span>
              <span className="font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600">SKU: {product.sku}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-light text-slate-900 font-sans tracking-tight leading-snug">
              {product.name}
            </h1>

            {/* Ratings & Sold */}
            <div className="flex flex-wrap items-center gap-3 mt-3 pb-4 border-b border-slate-100">
              <div className="flex items-center text-amber-500">
                <Star className="w-4 h-4 fill-amber-500" />
                <span className="text-sm font-semibold text-slate-900 ml-1.5">{product.rating}</span>
              </div>
              <span className="text-xs text-slate-400">({product.review_count} Ulasan Pelanggan)</span>
              <span>•</span>
              <span className="text-xs font-medium text-slate-900 bg-slate-100 px-3 py-1 rounded-md">
                Terjual {product.sold_count}+ pcs
              </span>
            </div>

            {/* Price Box */}
            <div className="my-6 p-5 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Harga Pengrajin:</span>
              <div className="flex items-baseline gap-3">
                <span className="text-3xl sm:text-4xl font-light text-slate-900 font-sans">
                  Rp {price.toLocaleString('id-ID')}
                </span>
                {product.discount_price && (
                  <span className="text-sm text-slate-400 line-through font-normal">
                    Rp {product.price.toLocaleString('id-ID')}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600 mt-2 font-normal flex items-center gap-1.5">
                <Award className="w-4 h-4 text-slate-900" />
                <span>Jaminan uang kembali 100% jika produk tidak sesuai spesifikasi atau rusak saat pengiriman.</span>
              </p>
            </div>

            {/* Variation 1: Colors */}
            {product.variations?.colors && product.variations.colors.length > 0 && (
              <div className="mb-6">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2.5">
                  Pilih Warna / Varian: <span className="text-slate-900 font-semibold">{selectedColor}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.variations.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all border ${
                        selectedColor === color 
                          ? 'bg-slate-900 text-white border-slate-900 shadow-xs' 
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Variation 2: Sizes */}
            {product.variations?.sizes && product.variations.sizes.length > 0 && (
              <div className="mb-6">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2.5">
                  Pilih Ukuran / Porsi: <span className="text-slate-900 font-semibold">{selectedSize}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.variations.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all border ${
                        selectedSize === size 
                          ? 'bg-slate-900 text-white border-slate-900 shadow-xs' 
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Qty & Buyer Note */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2">Jumlah Pembelian:</label>
                <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl p-1 w-fit">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="w-8 h-8 rounded-lg bg-white text-slate-700 hover:bg-slate-100 font-bold flex items-center justify-center shadow-xs"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-semibold text-sm text-slate-900">{qty}</span>
                  <button
                    onClick={() => setQty(Math.min(product.stock, qty + 1))}
                    className="w-8 h-8 rounded-lg bg-white text-slate-700 hover:bg-slate-100 font-bold flex items-center justify-center shadow-xs"
                  >
                    +
                  </button>
                  <span className="text-xs text-slate-400 font-medium ml-2 mr-2">Stok: {product.stock}</span>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2">Catatan untuk Penjual (Opsional):</label>
                <input
                  type="text"
                  placeholder="Contoh: Packing kayu, warna cadangan..."
                  value={buyerNote}
                  onChange={(e) => setBuyerNote(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* Action CTA Buttons */}
          <div className="pt-6 border-t border-slate-100 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleAddToCart}
                className="w-full py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold rounded-xl text-xs transition-all flex items-center justify-center gap-2 shadow-xs"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>+ Keranjang</span>
              </button>

              <button
                onClick={handleBuyNow}
                className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-xs transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
                <span>Beli Sekarang</span>
              </button>
            </div>

            <button
              onClick={handleWhatsAppChat}
              className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-xl text-xs transition-colors flex items-center justify-center gap-2 shadow-xs"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Tanya Admin / Custom Order via WhatsApp (+{settings.whatsapp})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Estimasi Ongkir Simulator & Spesifikasi Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Deskripsi & Spesifikasi (7 cols) */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-xs space-y-6">
          <div>
            <h3 className="text-base font-semibold text-slate-900 mb-3 border-l-2 border-slate-900 pl-3">
              Deskripsi Produk
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
          </div>

          {product.specs && Object.keys(product.specs).length > 0 && (
            <div className="pt-6 border-t border-slate-100">
              <h3 className="text-base font-semibold text-slate-900 mb-4 border-l-2 border-slate-900 pl-3">
                Spesifikasi Teknis
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.entries(product.specs).map(([key, val]) => (
                  <div key={key} className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 flex flex-col">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{key}</span>
                    <span className="text-xs font-semibold text-slate-800 mt-0.5">{val}</span>
                  </div>
                ))}
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 flex flex-col">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Berat Bersih</span>
                  <span className="text-xs font-semibold text-slate-800 mt-0.5">{product.weight} gram / pcs</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Live Estimasi Ongkos Kirim (5 cols) */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-xs space-y-6">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-900 flex items-center justify-center">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 text-sm">Cek Estimasi Ongkir</h3>
              <p className="text-[11px] text-slate-400">Terintegrasi RajaOngkir / Biteship API</p>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1">Kota Tujuan Pengiriman:</label>
              <select
                value={destCity}
                onChange={(e) => { setDestCity(e.target.value); calculateShipping(selectedCourier, e.target.value); }}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:border-indigo-500"
              >
                <option value="Jakarta Selatan">DKI Jakarta - Jakarta Selatan</option>
                <option value="Bandung">Jawa Barat - Kota Bandung</option>
                <option value="Surabaya">Jawa Timur - Kota Surabaya</option>
                <option value="Medan">Sumatera Utara - Kota Medan</option>
                <option value="Denpasar">Bali - Denpasar</option>
                <option value="Yogyakarta">D.I. Yogyakarta - Sleman</option>
                <option value="Makassar">Sulawesi Selatan - Makassar</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1">Pilih Ekspedisi Kurir:</label>
              <div className="grid grid-cols-3 gap-2">
                {['JNE', 'J&T', 'SiCepat', 'Ninja', 'POS', 'Anteraja'].map(c => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => { setSelectedCourier(c); calculateShipping(c, destCity); }}
                    className={`py-2 rounded-xl text-xs font-medium transition-all border ${
                      selectedCourier === c 
                        ? 'bg-slate-900 text-white border-slate-900 shadow-xs' 
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Shipping Results Table */}
          <div className="pt-4 border-t border-slate-100">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-3">
              Pilihan Layanan ({selectedCourier}) - Total Berat: {(product.weight * qty).toLocaleString()}g
            </span>
            {isCalculatingShipping ? (
              <div className="text-center py-6 text-xs text-slate-400 animate-pulse">Menghitung ongkir realtime...</div>
            ) : (
              <div className="space-y-2">
                {shippingResult.map((srv, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100/60 rounded-xl border border-slate-200 transition-colors">
                    <div>
                      <span className="text-xs font-semibold text-slate-800 block">{srv.service}</span>
                      <span className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                        <Clock className="w-3 h-3 text-slate-600" />
                        Estimasi tiba: {srv.etd}
                      </span>
                    </div>
                    <span className="text-sm font-semibold text-slate-900 font-sans">
                      Rp {srv.cost.toLocaleString('id-ID')}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <div className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-100 shadow-xs space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <h3 className="text-xl font-light text-slate-900 font-sans">Ulasan & Testimoni Pelanggan</h3>
            <p className="text-xs text-slate-500 mt-1">
              Beri ulasan untuk membantu UMKM lokal berkembang menjadi lebih baik.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-amber-50 px-4 py-2 rounded-xl border border-amber-200">
            <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
            <div>
              <span className="text-xl font-semibold text-amber-900">{product.rating}</span>
              <span className="text-xs text-amber-800 ml-1">/ 5.0 ({product.review_count} ulasan)</span>
            </div>
          </div>
        </div>

        {/* Submit Review Form */}
        <form onSubmit={handleAddReviewSubmit} className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4">
          <h4 className="text-xs font-semibold text-slate-800 flex items-center gap-2">
            <span>Tulis Ulasan Anda (Sebagai {currentUser.fullname}):</span>
          </h4>
          
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500 font-medium">Beri Bintang:</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRatingInput(star)}
                  className="p-1 text-amber-500 hover:scale-110 transition-transform"
                >
                  <Star className={`w-5 h-5 ${star <= ratingInput ? 'fill-amber-500' : 'text-slate-300'}`} />
                </button>
              ))}
            </div>
            <span className="text-xs font-semibold text-amber-700 ml-2">({ratingInput} Bintang)</span>
          </div>

          <textarea
            rows={3}
            placeholder="Bagaimana kualitas produk ini? Ceritakan pengalaman belanja Anda di sini..."
            value={reviewInput}
            onChange={(e) => setReviewInput(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:border-indigo-500"
          />

          <button
            type="submit"
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl text-xs shadow-sm transition-colors flex items-center gap-2"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Kirim Ulasan</span>
          </button>
        </form>

        {/* Review List */}
        <div className="space-y-4">
          {productReviews.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs italic">
              Belum ada ulasan untuk produk ini. Jadilah yang pertama memberikan ulasan!
            </div>
          ) : (
            productReviews.map((rev) => (
              <div key={rev.id} className="p-5 bg-white border border-slate-100 rounded-xl shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={rev.user_avatar} alt={rev.user_name} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <h5 className="font-semibold text-slate-900 text-sm">{rev.user_name}</h5>
                      <span className="text-[10px] text-slate-400">{new Date(rev.created_at).toLocaleDateString('id-ID')}</span>
                    </div>
                  </div>
                  <div className="flex text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-slate-700 leading-relaxed">{rev.review}</p>

                {/* Admin Reply if any */}
                {rev.admin_reply && (
                  <div className="bg-slate-50 p-3.5 rounded-xl border-l-2 border-slate-900 mt-3">
                    <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1">
                      💬 Balasan Penjual / Admin:
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed">{rev.admin_reply}</p>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Video Preview Modal */}
      {isVideoModalOpen && product.video_url && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="w-full max-w-3xl bg-black rounded-2xl overflow-hidden shadow-2xl relative aspect-video">
            <button
              onClick={() => setIsVideoModalOpen(false)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/60 hover:bg-black text-white rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <iframe
              src={product.video_url}
              title={product.name}
              className="w-full h-full"
              allowFullScreen
            />
          </div>
        </div>
      )}

    </div>
  );
};
