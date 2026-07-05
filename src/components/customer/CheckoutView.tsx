import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  ShoppingBag, Truck, CreditCard, User as UserIcon, MapPin, 
  ShieldCheck, ArrowRight, ChevronLeft, Check, AlertCircle, Clock 
} from 'lucide-react';

export const CheckoutView: React.FC = () => {
  const { 
    cart, currentUser, appliedVoucher, addOrder, 
    setSelectedOrderId, setView, clearCart 
  } = useStore();

  // Data Pembeli
  const [name, setName] = useState(currentUser.fullname || '');
  const [phone, setPhone] = useState(currentUser.phone || '');
  const [email, setEmail] = useState(currentUser.email || '');

  // Alamat Pengiriman
  const [province, setProvince] = useState('Jawa Barat');
  const [city, setCity] = useState('Bandung');
  const [district, setDistrict] = useState('Coblong'); // Kecamatan
  const [village, setVillage] = useState('Dago'); // Kelurahan
  const [postalCode, setPostalCode] = useState('40135');
  const [addressDetail, setAddressDetail] = useState('Jl. Ir. H. Juanda No. 123, RT 04 / RW 02, Dekat Simpang Dago');

  // Pengiriman & Layanan
  const [courier, setCourier] = useState('JNE');
  const [service, setService] = useState('Reguler (REG) - 2-3 Hari (Rp 15.000)');
  const [shippingCost, setShippingCost] = useState(15000);

  // Metode Pembayaran
  const [paymentMethod, setPaymentMethod] = useState('QRIS (GoPay/OVO/Dana/ShopeePay) - Midtrans');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const subtotal = cart.reduce((acc, item) => {
    const price = item.product.discount_price || item.product.price;
    return acc + (price * item.qty);
  }, 0);

  let voucherDiscount = 0;
  if (appliedVoucher) {
    if (appliedVoucher.type === 'nominal') {
      voucherDiscount = appliedVoucher.value;
    } else {
      const calc = (subtotal * appliedVoucher.value) / 100;
      voucherDiscount = appliedVoucher.max_discount ? Math.min(calc, appliedVoucher.max_discount) : calc;
    }
  }

  const grandTotal = Math.max(0, subtotal - voucherDiscount + shippingCost);

  const handleServiceChange = (srv: string, cost: number) => {
    setService(srv);
    setShippingCost(cost);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !phone.trim() || !email.trim() || !addressDetail.trim() || !postalCode.trim()) {
      setErrorMsg('Mohon lengkapi semua data pembeli dan alamat pengiriman dengan benar.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newOrder = addOrder({
        user_id: currentUser.id,
        customer_name: name,
        customer_email: email,
        customer_phone: phone,
        items: cart.map(item => ({
          id: `item-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
          product_id: item.product.id,
          product_name: item.product.name,
          product_image: item.product.images[0],
          qty: item.qty,
          price: item.product.discount_price || item.product.price,
          selected_color: item.selected_color,
          selected_size: item.selected_size
        })),
        total: subtotal,
        shipping_cost: shippingCost,
        discount: voucherDiscount,
        grand_total: grandTotal,
        payment_status: paymentMethod.includes('COD') ? 'diproses' : 'menunggu_pembayaran',
        payment_method: paymentMethod,
        shipping_courier: courier,
        shipping_service: service,
        shipping_address: {
          recipient_name: name,
          phone,
          province,
          city,
          district,
          village,
          postal_code: postalCode,
          address: addressDetail
        },
        tracking_timeline: [
          {
            status: 'menunggu_pembayaran',
            title: 'Pesanan Dibuat',
            description: `Menunggu konfirmasi pembayaran via ${paymentMethod}`,
            timestamp: new Date().toISOString(),
            completed: true
          }
        ],
        voucher_code: appliedVoucher?.code
      });

      clearCart();
      setSelectedOrderId(newOrder.id);
      setIsSubmitting(false);
      setView('payment');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 800);
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-2xl border border-slate-100 max-w-xl mx-auto my-12 space-y-4 shadow-xs">
        <h3 className="text-xl font-light text-slate-900">Keranjang Anda kosong</h3>
        <button onClick={() => setView('catalog')} className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-medium text-xs">
          Kembali ke Katalog
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300 max-w-6xl mx-auto">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-6 border-b border-slate-100">
        <div>
          <h2 className="text-2xl sm:text-3xl font-light text-slate-900 font-sans flex items-center gap-2.5">
            <ShieldCheck className="w-7 h-7 text-slate-900" />
            <span>Checkout Pesanan</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Lengkapi alamat pengiriman dan pilih metode pembayaran favorit Anda.
          </p>
        </div>
        <button
          onClick={() => setView('cart')}
          className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-slate-900 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-xs"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Kembali ke Keranjang</span>
        </button>
      </div>

      {errorMsg && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-5 py-4 rounded-xl flex items-center gap-3 text-xs font-medium">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Forms (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Section 1: Data Pembeli */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-xs space-y-6">
            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2.5 pb-4 border-b border-slate-100">
              <UserIcon className="w-4 h-4 text-slate-900" />
              <span>1. Data Pembeli / Penerima</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Nama Lengkap *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Budi Santoso"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Nomor WhatsApp / HP *</label>
                <input
                  type="tel"
                  required
                  placeholder="Contoh: 081234567890"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Alamat Email * (Untuk Pengiriman Invoice & Resi)</label>
              <input
                type="email"
                required
                placeholder="Contoh: budi.santoso@gmail.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Section 2: Alamat Lengkap Pengiriman */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-xs space-y-6">
            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2.5 pb-4 border-b border-slate-100">
              <MapPin className="w-4 h-4 text-slate-900" />
              <span>2. Alamat Lengkap Pengiriman (Indonesia)</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Provinsi *</label>
                <select
                  value={province}
                  onChange={e => setProvince(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:border-indigo-500"
                >
                  <option value="Jawa Barat">Jawa Barat</option>
                  <option value="DKI Jakarta">DKI Jakarta</option>
                  <option value="Jawa Tengah">Jawa Tengah</option>
                  <option value="Jawa Timur">Jawa Timur</option>
                  <option value="DI Yogyakarta">DI Yogyakarta</option>
                  <option value="Bali">Bali</option>
                  <option value="Banten">Banten</option>
                  <option value="Sumatera Utara">Sumatera Utara</option>
                  <option value="Sulawesi Selatan">Sulawesi Selatan</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Kota / Kabupaten *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Kota Bandung"
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Kecamatan *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Coblong"
                  value={district}
                  onChange={e => setDistrict(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Kelurahan / Desa *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Dago"
                  value={village}
                  onChange={e => setVillage(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Kode Pos *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: 40135"
                  value={postalCode}
                  onChange={e => setPostalCode(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Detail Alamat Jalan, RT/RW, & Patokan *</label>
              <textarea
                rows={3}
                required
                placeholder="Contoh: Jl. Ir. H. Juanda No. 123, RT 04 / RW 02, Rumah pagar putih depan taman Dago."
                value={addressDetail}
                onChange={e => setAddressDetail(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-medium text-slate-900 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Section 3: Pengiriman & Jenis Layanan */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-xs space-y-6">
            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2.5 pb-4 border-b border-slate-100">
              <Truck className="w-4 h-4 text-slate-900" />
              <span>3. Ekspedisi & Jenis Layanan Pengiriman</span>
            </h3>

            <div>
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2.5">Pilih Ekspedisi Kurir</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {['JNE', 'J&T', 'SiCepat', 'Ninja', 'POS Indonesia', 'Anteraja', 'TIKI'].map(c => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCourier(c)}
                    className={`p-3 rounded-xl text-xs font-medium transition-all border text-center ${
                      courier === c 
                        ? 'bg-slate-900 text-white border-slate-900 shadow-xs ring-1 ring-slate-900' 
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2.5">Pilih Jenis Layanan Pengiriman ({courier})</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { title: 'Reguler (REG)', etd: '2-3 Hari Kerja', cost: 15000 },
                  { title: 'Express (YES / BEST)', etd: '1 Hari Kerja (Besok Sampai)', cost: 24000 },
                  { title: 'Same Day Delivery', etd: '6-8 Jam Hari Ini', cost: 30000 },
                  { title: 'Instant Courier', etd: '1-3 Jam Langsung Sampai', cost: 45000 },
                ].map((srv, i) => {
                  const srvString = `${srv.title} - ${srv.etd} (Rp ${srv.cost.toLocaleString('id-ID')})`;
                  const isSelected = service === srvString;
                  return (
                    <div
                      key={i}
                      onClick={() => handleServiceChange(srvString, srv.cost)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                        isSelected 
                          ? 'bg-slate-50 border-slate-900 ring-1 ring-slate-900 shadow-xs' 
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div>
                        <span className="font-semibold text-xs text-slate-900 block">{srv.title}</span>
                        <span className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3 text-slate-600" />
                          Estimasi: {srv.etd}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="font-semibold text-xs text-slate-900 font-sans">Rp {srv.cost.toLocaleString('id-ID')}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Section 4: Metode Pembayaran */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-xs space-y-6">
            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2.5 pb-4 border-b border-slate-100">
              <CreditCard className="w-4 h-4 text-slate-900" />
              <span>4. Pilih Metode Pembayaran (Midtrans / Xendit Gateway)</span>
            </h3>

            <div className="space-y-3">
              {[
                { id: 'QRIS (GoPay/OVO/Dana/ShopeePay) - Midtrans', label: 'QRIS (GoPay, OVO, Dana, ShopeePay, LinkAja)', badge: 'Rekomendasi / Instan', icon: '⚡' },
                { id: 'Virtual Account BCA - Xendit', label: 'Transfer Bank Virtual Account (VA BCA)', badge: 'Otomatis Verifikasi', icon: '🏦' },
                { id: 'Virtual Account Mandiri - Midtrans', label: 'Transfer Bank Virtual Account (VA Mandiri / BNI / BRI)', badge: 'Otomatis Verifikasi', icon: '🏦' },
                { id: 'E-Wallet GoPay / OVO Direct - Midtrans', label: 'E-Wallet GoPay / OVO Direct Push App', badge: 'Tanpa Biaya Admin', icon: '📱' },
                { id: 'Kartu Kredit / Debit Online - Midtrans', label: 'Kartu Kredit / Debit Visa & Mastercard', badge: 'Cicilan 0%', icon: '💳' },
                { id: 'Cash On Delivery (COD) - Bayar di Tempat', label: 'Cash On Delivery (COD) - Bayar Langsung Saat Kurir Datang', badge: 'Khusus Reguler', icon: '🤝' },
              ].map((m) => (
                <label
                  key={m.id}
                  onClick={() => setPaymentMethod(m.id)}
                  className={`p-4 sm:p-5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                    paymentMethod === m.id 
                      ? 'bg-slate-50 border-slate-900 ring-1 ring-slate-900 shadow-xs' 
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === m.id}
                      onChange={() => setPaymentMethod(m.id)}
                      className="w-4 h-4 text-slate-900 focus:ring-slate-900"
                    />
                    <div>
                      <span className="font-semibold text-xs text-slate-900 flex items-center gap-2">
                        <span>{m.icon}</span>
                        <span>{m.label}</span>
                      </span>
                      <span className="text-[11px] text-slate-500 block mt-0.5">Gateway Aman bersertifikasi BI & PCI-DSS</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md shrink-0">
                    {m.badge}
                  </span>
                </label>
              ))}
            </div>
          </div>

        </div>

        {/* Right Summary Sidebar (4 cols) */}
        <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-xs space-y-6 sticky top-28">
          <h3 className="text-base font-semibold text-slate-900 pb-4 border-b border-slate-100">
            Daftar Pesanan ({cart.reduce((a, b) => a + b.qty, 0)} Pcs)
          </h3>

          {/* Mini item preview list */}
          <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
            {cart.map((item) => {
              const p = item.product.discount_price || item.product.price;
              return (
                <div key={item.id} className="flex items-center justify-between text-xs py-1.5 border-b border-slate-50 last:border-0">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img src={item.product.images[0]} alt="" className="w-10 h-10 rounded-lg object-cover shrink-0" />
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-800 truncate">{item.product.name}</p>
                      <span className="text-slate-400 text-[10px]">{item.qty}x @ Rp {p.toLocaleString('id-ID')}</span>
                    </div>
                  </div>
                  <span className="font-semibold text-slate-900 shrink-0 ml-2">Rp {(p * item.qty).toLocaleString('id-ID')}</span>
                </div>
              );
            })}
          </div>

          {/* Cost breakdown */}
          <div className="pt-4 border-t border-slate-100 space-y-2.5 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal Harga</span>
              <span className="font-semibold text-slate-900 font-sans">Rp {subtotal.toLocaleString('id-ID')}</span>
            </div>
            {voucherDiscount > 0 && (
              <div className="flex justify-between text-red-600 font-medium">
                <span>Diskon Voucher ({appliedVoucher?.code})</span>
                <span>- Rp {voucherDiscount.toLocaleString('id-ID')}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-600">
              <span>Ongkos Kirim ({courier})</span>
              <span className="font-semibold text-slate-900 font-sans">Rp {shippingCost.toLocaleString('id-ID')}</span>
            </div>
            <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
              <span className="font-semibold text-sm text-slate-900">Grand Total</span>
              <span className="text-2xl font-light text-slate-900 font-sans">
                Rp {grandTotal.toLocaleString('id-ID')}
              </span>
            </div>
          </div>

          {/* Place order CTA */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-semibold rounded-xl text-xs shadow-sm flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
          >
            {isSubmitting ? (
              <span>Memproses Pesanan...</span>
            ) : (
              <>
                <span>Buat Pesanan Sekarang</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-500 space-y-1">
            <p className="font-semibold text-slate-700 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-slate-900" />
              <span>Jaminan Belanja Aman</span>
            </p>
            <p className="text-[11px] text-slate-500 leading-relaxed">Dengan menekan tombol di atas, Anda menyetujui syarat & ketentuan pembelian toko online UMKM Store.</p>
          </div>
        </div>

      </form>
    </div>
  );
};
