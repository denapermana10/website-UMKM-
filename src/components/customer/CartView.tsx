import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  ShoppingBag, Trash2, Plus, Minus, ArrowRight, Tag, 
  Truck, ShieldCheck, Sparkles, CheckCircle2, AlertCircle, ChevronLeft 
} from 'lucide-react';

export const CartView: React.FC = () => {
  const { 
    cart, updateCartQty, removeFromCart, clearCart,
    appliedVoucher, applyVoucher, removeVoucher,
    setView, setSelectedProductId 
  } = useStore();

  const [voucherInput, setVoucherInput] = useState('');
  const [voucherError, setVoucherError] = useState<string | null>(null);
  const [selectedCourier, setSelectedCourier] = useState('JNE');

  const subtotal = cart.reduce((acc, item) => {
    const price = item.product.discount_price || item.product.price;
    return acc + (price * item.qty);
  }, 0);

  // Calculate voucher discount
  let voucherDiscount = 0;
  if (appliedVoucher) {
    if (appliedVoucher.type === 'nominal') {
      voucherDiscount = appliedVoucher.value;
    } else {
      const calc = (subtotal * appliedVoucher.value) / 100;
      voucherDiscount = appliedVoucher.max_discount ? Math.min(calc, appliedVoucher.max_discount) : calc;
    }
  }

  const shippingCost = cart.length > 0 ? 15000 : 0; // standard estimasi
  const grandTotal = Math.max(0, subtotal - voucherDiscount + shippingCost);

  const handleApplyVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    setVoucherError(null);
    if (!voucherInput.trim()) return;
    
    const res = applyVoucher(voucherInput.trim());
    if (!res.success) {
      setVoucherError(res.message);
    } else {
      setVoucherInput('');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center max-w-2xl mx-auto my-12 space-y-6 shadow-xs">
        <div className="w-20 h-20 bg-slate-50 text-slate-900 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <div>
          <h3 className="text-2xl font-light text-slate-900 font-sans">Keranjang Belanja Kosong</h3>
          <p className="text-xs text-slate-500 mt-2 max-w-md mx-auto">
            Anda belum menambahkan produk apapun ke dalam keranjang. Yuk, dukung produk UMKM lokal favoritmu sekarang!
          </p>
        </div>
        <button
          onClick={() => setView('catalog')}
          className="px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl shadow-sm transition-all text-xs inline-flex items-center gap-2"
        >
          <span>Eksplorasi Katalog Produk</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-6 border-b border-slate-100">
        <div>
          <h2 className="text-2xl sm:text-3xl font-light text-slate-900 font-sans flex items-center gap-2.5">
            <ShoppingBag className="w-7 h-7 text-slate-900" />
            <span>Keranjang Belanja ({cart.reduce((a, b) => a + b.qty, 0)} Produk)</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Periksa kembali pesanan Anda sebelum melanjutkan ke proses pembayaran.
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs font-medium text-slate-500 hover:text-red-600 bg-slate-100 hover:bg-red-50 px-3.5 py-2 rounded-xl transition-colors flex items-center gap-1"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Kosongkan Keranjang</span>
        </button>
      </div>

      {/* Main Grid: Cart Items (8 cols) + Summary (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Cart Items List */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item) => {
            const price = item.product.discount_price || item.product.price;
            return (
              <div
                key={item.id}
                className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-100 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:border-slate-300 transition-all group"
              >
                {/* Image & Title */}
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    onClick={() => { setSelectedProductId(item.product.id); setView('product-detail'); }}
                    className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl bg-slate-50 cursor-pointer shrink-0 shadow-xs group-hover:scale-105 transition-transform"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      SKU: {item.product.sku}
                    </span>
                    <h4
                      onClick={() => { setSelectedProductId(item.product.id); setView('product-detail'); }}
                      className="font-semibold text-slate-900 text-sm sm:text-base hover:text-indigo-600 cursor-pointer truncate"
                    >
                      {item.product.name}
                    </h4>

                    {/* Variations */}
                    {(item.selected_color || item.selected_size) && (
                      <div className="flex flex-wrap items-center gap-2 mt-1.5">
                        {item.selected_color && (
                          <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md text-xs font-medium">
                            Warna: {item.selected_color}
                          </span>
                        )}
                        {item.selected_size && (
                          <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md text-xs font-medium">
                            Ukuran: {item.selected_size}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Unit Price */}
                    <div className="mt-2 text-sm font-semibold text-slate-900 font-sans">
                      Rp {price.toLocaleString('id-ID')}
                      <span className="text-xs text-slate-400 font-normal ml-1">/ pcs</span>
                    </div>

                    {/* Buyer Note Preview */}
                    {item.buyer_note && (
                      <p className="text-xs text-slate-600 italic mt-1 bg-slate-50 p-1.5 rounded-lg border border-slate-200">
                        📝 Catatan: "{item.buyer_note}"
                      </p>
                    )}
                  </div>
                </div>

                {/* Qty Controller & Total Price */}
                <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6 pt-4 sm:pt-0 border-t sm:border-0 border-slate-100">
                  <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl p-1">
                    <button
                      onClick={() => updateCartQty(item.id, item.qty - 1)}
                      className="w-8 h-8 rounded-lg bg-white text-slate-700 hover:bg-slate-100 font-bold flex items-center justify-center shadow-xs"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-6 text-center font-semibold text-sm text-slate-900">{item.qty}</span>
                    <button
                      onClick={() => updateCartQty(item.id, item.qty + 1)}
                      className="w-8 h-8 rounded-lg bg-white text-slate-700 hover:bg-slate-100 font-bold flex items-center justify-center shadow-xs"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-right">
                    <span className="text-xs text-slate-400 block sm:hidden">Total:</span>
                    <span className="text-base sm:text-lg font-light text-slate-900 font-sans">
                      Rp {(price * item.qty).toLocaleString('id-ID')}
                    </span>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    title="Hapus dari keranjang"
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            );
          })}

          <div className="pt-4 flex justify-between items-center">
            <button
              onClick={() => setView('catalog')}
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-slate-900"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Tambah Produk Lainnya</span>
            </button>
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-xs space-y-6 sticky top-28">
          <h3 className="text-lg font-semibold text-slate-900 pb-4 border-b border-slate-100">
            Ringkasan Belanja
          </h3>

          {/* Voucher Input Form */}
          <div className="space-y-3">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-slate-700" />
              <span>Gunakan Kode Voucher Diskon</span>
            </label>
            
            {appliedVoucher ? (
              <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-slate-900 block flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    {appliedVoucher.code}
                  </span>
                  <span className="text-[11px] text-slate-600">{appliedVoucher.description}</span>
                </div>
                <button
                  onClick={removeVoucher}
                  className="text-xs font-semibold text-red-600 hover:underline px-2"
                >
                  Lepas
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyVoucher} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ketik KODE (cth: UMKMBERKARYA)"
                  value={voucherInput}
                  onChange={(e) => setVoucherInput(e.target.value.toUpperCase())}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-mono font-medium text-slate-800 focus:outline-none focus:border-indigo-500 uppercase"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl text-xs shrink-0 transition-colors shadow-xs"
                >
                  Pasang
                </button>
              </form>
            )}

            {voucherError && (
              <p className="text-xs text-red-600 font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{voucherError}</span>
              </p>
            )}

            <p className="text-[11px] text-slate-400">
              💡 Coba kode: <strong className="text-slate-900 font-semibold">UMKMBERKARYA</strong> atau <strong className="text-slate-900 font-semibold">GRATISONGKIR20</strong>
            </p>
          </div>

          {/* Courier Selector */}
          <div className="pt-4 border-t border-slate-100">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-slate-700" />
              <span>Pilih Ekspedisi Pengiriman</span>
            </label>
            <select
              value={selectedCourier}
              onChange={(e) => setSelectedCourier(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:border-indigo-500"
            >
              <option value="JNE">JNE Reguler / Express</option>
              <option value="J&T">J&T EZ Express</option>
              <option value="SiCepat">SiCepat REG / BEST</option>
              <option value="Ninja">Ninja Xpress</option>
              <option value="POS Indonesia">POS Indonesia Kilat</option>
              <option value="Anteraja">Anteraja Regular</option>
            </select>
          </div>

          {/* Price Calculations */}
          <div className="pt-4 border-t border-slate-100 space-y-2.5 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Total Harga ({cart.reduce((a, b) => a + b.qty, 0)} barang)</span>
              <span className="font-semibold text-slate-900 font-sans">Rp {subtotal.toLocaleString('id-ID')}</span>
            </div>

            {voucherDiscount > 0 && (
              <div className="flex justify-between text-red-600 font-medium">
                <span>Diskon Voucher ({appliedVoucher?.code})</span>
                <span>- Rp {voucherDiscount.toLocaleString('id-ID')}</span>
              </div>
            )}

            <div className="flex justify-between text-slate-600">
              <span>Estimasi Ongkir ({selectedCourier})</span>
              <span className="font-semibold text-slate-900 font-sans">Rp {shippingCost.toLocaleString('id-ID')}</span>
            </div>

            <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
              <span className="font-semibold text-sm text-slate-900">Total Belanja</span>
              <span className="text-2xl font-light text-slate-900 font-sans">
                Rp {grandTotal.toLocaleString('id-ID')}
              </span>
            </div>
          </div>

          {/* Checkout CTA */}
          <button
            onClick={() => {
              setView('checkout');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-sm shadow-sm flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5 group"
          >
            <span>Lanjutkan ke Checkout</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </button>

          <p className="text-[11px] text-slate-400 text-center flex items-center justify-center gap-1">
            <ShieldCheck className="w-4 h-4 text-slate-700" />
            <span>Transaksi aman dilindungi enkripsi SSL 256-bit</span>
          </p>
        </div>

      </div>
    </div>
  );
};
