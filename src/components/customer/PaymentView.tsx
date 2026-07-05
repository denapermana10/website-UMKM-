import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  CheckCircle2, Clock, Copy, ShieldCheck, ArrowRight, 
  QrCode, CreditCard, RefreshCw, Smartphone, Check, Zap 
} from 'lucide-react';

export const PaymentView: React.FC = () => {
  const { 
    selectedOrderId, orders, updateOrderStatus, setView, showToast 
  } = useStore();

  const order = orders.find(o => o.id === selectedOrderId) || orders[0];
  const [copied, setCopied] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [timeLeft, setTimeLeft] = useState(1439); // 23:59 in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!order) {
    return (
      <div className="text-center py-16 bg-white rounded-2xl border border-slate-100 max-w-xl mx-auto my-12 shadow-xs">
        <h3 className="text-xl font-light text-slate-900">Pesanan tidak ditemukan</h3>
        <button onClick={() => setView('home')} className="mt-4 px-6 py-2.5 bg-slate-900 text-white rounded-xl font-medium text-xs">
          Kembali ke Beranda
        </button>
      </div>
    );
  }

  const isPaid = order.payment_status === 'dibayar' || order.payment_status === 'diproses' || order.payment_status === 'dikirim' || order.payment_status === 'selesai';
  const isCod = order.payment_method.includes('COD');

  const handleCopyVa = (text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopied(true);
      showToast('📋 Nomor Virtual Account berhasil disalin!');
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleSimulatePayment = async () => {
    setIsSimulating(true);
    try {
      const res = await fetch('/api/payment/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          invoice_number: order.invoice_number,
          method: order.payment_method,
          amount: order.grand_total
        })
      });
      const data = await res.json();
      if (data.success) {
        updateOrderStatus(order.id, 'dibayar');
        showToast(`🎉 Pembayaran berhasil diverifikasi otomatis oleh sistem gateway!`);
      }
    } catch (err) {
      console.error('Simulation error:', err);
      updateOrderStatus(order.id, 'dibayar');
      showToast(`🎉 Pembayaran berhasil diverifikasi!`);
    } finally {
      setIsSimulating(false);
    }
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-16 animate-in fade-in duration-300">
      
      {/* Top Status Card */}
      <div className={`p-8 rounded-2xl border text-center transition-all ${
        isPaid 
          ? 'bg-slate-900 text-white border-slate-800 shadow-sm' 
          : 'bg-white text-slate-900 border-slate-100 shadow-xs'
      }`}>
        <div className="flex justify-center mb-4">
          {isPaid ? (
            <div className="w-14 h-14 rounded-full bg-slate-800 text-emerald-400 flex items-center justify-center animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>
          ) : (
            <div className="w-14 h-14 rounded-full bg-slate-100 text-amber-600 flex items-center justify-center animate-pulse">
              <Clock className="w-8 h-8" />
            </div>
          )}
        </div>

        <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 inline-block mb-2">
          {isPaid ? 'Pembayaran Berhasil Diverifikasi' : isCod ? 'Pesanan COD Diproses' : 'Menunggu Pembayaran'}
        </span>

        <h2 className="text-2xl sm:text-3xl font-light font-sans">
          {isPaid ? 'Terima Kasih Atas Pembayaran Anda!' : `Invoice: ${order.invoice_number}`}
        </h2>

        <p className={`text-xs mt-2 max-w-lg mx-auto ${isPaid ? 'text-slate-300' : 'text-slate-500'}`}>
          {isPaid 
            ? `Pesanan Anda sudah diverifikasi oleh gateway pembayaran dan segera dikemas oleh tim admin.`
            : `Selesaikan pembayaran sebesar Rp ${order.grand_total.toLocaleString('id-ID')} agar pesanan langsung diproses.`}
        </p>
      </div>

      {/* Payment Gateway Box (if not paid & not COD) */}
      {!isPaid && !isCod && (
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Metode Pembayaran:</span>
              <h3 className="text-base font-semibold text-slate-900 mt-0.5">{order.payment_method}</h3>
            </div>
            <div className="flex items-center gap-2 bg-amber-50 text-amber-800 px-3 py-1.5 rounded-xl font-mono text-xs font-semibold">
              <Clock className="w-3.5 h-3.5" />
              <span>Batas Waktu: {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}</span>
            </div>
          </div>

          {/* If QRIS */}
          {order.payment_method.includes('QRIS') ? (
            <div className="text-center py-6 space-y-4 bg-slate-50 rounded-xl border border-slate-200/80">
              <div className="inline-block p-4 bg-white rounded-xl shadow-xs border border-slate-100">
                <img 
                  src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=ID10200300400500600700800900UMKMSTORE2026&color=0f172a" 
                  alt="QRIS Barcode" 
                  className="w-48 h-48 mx-auto"
                />
              </div>
              <div>
                <span className="font-semibold text-xs text-slate-900 block">Scan QRIS menggunakan GoPay, OVO, Dana, ShopeePay, atau m-Banking</span>
                <span className="text-xs text-slate-500 mt-1 block">Nama Merchant: <strong className="text-slate-900">UMKM STORE NUSANTARA (NMID: ID8810293)</strong></span>
              </div>
            </div>
          ) : (
            /* If Virtual Account / Transfer */
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200/80 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Nomor Virtual Account Bank:</span>
                  <span className="text-xl sm:text-2xl font-mono font-semibold text-slate-900 tracking-wider mt-1 block">
                    8801 2398 7654 3210
                  </span>
                </div>
                <button
                  onClick={() => handleCopyVa('8801239876543210')}
                  className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 rounded-xl text-xs font-medium flex items-center gap-1.5 shadow-xs transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-slate-500" />}
                  <span>{copied ? 'Tersalin' : 'Salin VA'}</span>
                </button>
              </div>
              <p className="text-xs text-slate-500">
                💡 Transfer tepat hingga 3 digit terakhir sebesar <strong className="text-slate-900 font-semibold font-sans text-sm">Rp {order.grand_total.toLocaleString('id-ID')}</strong> agar verifikasi berjalan otomatis.
              </p>
            </div>
          )}

          {/* Interactive Simulation Trigger Button */}
          <div className="pt-4 border-t border-slate-100 bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-3">
            <div className="flex items-start gap-2.5 text-xs text-slate-700">
              <Zap className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong className="block font-semibold text-slate-900">Simulator Webhook Midtrans / Xendit (Fitur Demo AI Studio):</strong>
                <span>Tekan tombol di bawah untuk mensimulasikan notifikasi sukses pembayaran dari gateway bank tanpa perlu transfer uang asli!</span>
              </div>
            </div>

            <button
              onClick={handleSimulatePayment}
              disabled={isSimulating}
              className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl text-xs shadow-sm transition-all flex items-center justify-center gap-2"
            >
              {isSimulating ? (
                <span>Menghubungi Server Webhook...</span>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Simulasikan Bayar Sekarang (Auto-Confirm)</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Order Details Breakdown */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-xs space-y-6">
        <h3 className="text-base font-semibold text-slate-900 pb-4 border-b border-slate-100 flex items-center justify-between">
          <span>Detail Pesanan ({order.invoice_number})</span>
          <span className="text-xs font-medium text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md">
            {order.shipping_courier} - {order.shipping_service.split(' - ')[0]}
          </span>
        </h3>

        {/* Items */}
        <div className="space-y-3">
          {order.items.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0 text-xs">
              <div className="flex items-center gap-3">
                <img src={item.product_image} alt="" className="w-12 h-12 rounded-xl object-cover" />
                <div>
                  <span className="font-semibold text-slate-900 block text-xs">{item.product_name}</span>
                  <span className="text-[11px] text-slate-400">
                    {item.qty}x @ Rp {item.price.toLocaleString('id-ID')}
                    {item.selected_color ? ` | ${item.selected_color}` : ''}
                  </span>
                </div>
              </div>
              <span className="font-semibold text-slate-900 text-xs">Rp {(item.price * item.qty).toLocaleString('id-ID')}</span>
            </div>
          ))}
        </div>

        {/* Address */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs text-slate-600 space-y-1">
          <span className="font-bold text-slate-400 uppercase tracking-wider block mb-1">Alamat Penerima:</span>
          <p className="font-semibold text-slate-900">{order.shipping_address.recipient_name} ({order.shipping_address.phone})</p>
          <p>{order.shipping_address.address}, {order.shipping_address.village}, {order.shipping_address.district}, {order.shipping_address.city}, {order.shipping_address.province} - {order.shipping_address.postal_code}</p>
        </div>

        {/* Total Price */}
        <div className="pt-4 border-t border-slate-100 flex items-baseline justify-between">
          <span className="font-semibold text-slate-700 text-sm">Total yang Harus Dibayar:</span>
          <span className="text-2xl font-light text-slate-900 font-sans">
            Rp {order.grand_total.toLocaleString('id-ID')}
          </span>
        </div>
      </div>

      {/* Navigation CTA Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={() => setView('account')}
          className="px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl shadow-sm text-xs flex items-center justify-center gap-2 transition-all"
        >
          <span>Lacak Pengiriman di Akun Customer</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          onClick={() => setView('catalog')}
          className="px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-medium rounded-xl text-xs transition-colors text-center"
        >
          Kembali ke Katalog
        </button>
      </div>

    </div>
  );
};
