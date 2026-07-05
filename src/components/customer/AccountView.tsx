import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from './ProductCard';
import { 
  User as UserIcon, Package, Heart, Bell, Key, LogOut, 
  Truck, CheckCircle2, Clock, AlertCircle, FileText, Printer, 
  ChevronRight, ArrowLeft, ExternalLink, ShieldCheck, Check, Sparkles 
} from 'lucide-react';

export const AccountView: React.FC = () => {
  const { 
    currentUser, setCurrentUser, orders, products, wishlistIds, 
    setView, setSelectedOrderId, setSelectedProductId, settings, showToast 
  } = useStore();

  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'wishlist' | 'notifications'>('orders');
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<any | null>(null);
  const [trackingOrder, setTrackingOrder] = useState<any | null>(null);

  // Profile Form States
  const [fullname, setFullname] = useState(currentUser.fullname);
  const [phone, setPhone] = useState(currentUser.phone);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const userOrders = orders.filter(o => o.user_id === currentUser.id || currentUser.role === 'super_admin');
  const wishlistedProducts = products.filter(p => wishlistIds.includes(p.id));

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentUser({ ...currentUser, fullname, phone });
    showToast('✅ Profil berhasil diperbarui!');
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!oldPassword || !newPassword) {
      showToast('❌ Mohon isi password lama dan baru');
      return;
    }
    setOldPassword('');
    setNewPassword('');
    showToast('🔒 Password akun berhasil diganti!');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'menunggu_pembayaran':
        return <span className="bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide">⏳ Menunggu Pembayaran</span>;
      case 'dibayar':
        return <span className="bg-blue-50 text-blue-800 border border-blue-200 px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide">💳 Pembayaran Diterima</span>;
      case 'diproses':
        return <span className="bg-indigo-50 text-indigo-800 border border-indigo-200 px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide">📦 Sedang Dikemas</span>;
      case 'dikirim':
        return <span className="bg-slate-100 text-slate-800 border border-slate-300 px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide">🚚 Dalam Pengiriman</span>;
      case 'selesai':
        return <span className="bg-slate-900 text-white px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide">✅ Selesai</span>;
      default:
        return <span className="bg-red-50 text-red-800 border border-red-200 px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide">❌ Dibatalkan</span>;
    }
  };

  // If Invoice Modal is Open
  if (selectedInvoiceOrder) {
    return (
      <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-2xl border border-slate-100 shadow-sm animate-in fade-in zoom-in-95 duration-200 space-y-8 my-6">
        
        {/* Top Print Toolbar */}
        <div className="flex items-center justify-between pb-6 border-b border-slate-100 print:hidden">
          <button
            onClick={() => setSelectedInvoiceOrder(null)}
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 px-4 py-2 rounded-xl"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Riwayat</span>
          </button>
          <button
            onClick={() => window.print()}
            className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl text-xs shadow-xs flex items-center gap-2 transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak / Unduh Invoice PDF</span>
          </button>
        </div>

        {/* Invoice Header */}
        <div className="flex flex-col sm:flex-row justify-between gap-6 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-9 h-9 bg-slate-900 rounded-xl flex items-center justify-center text-white font-bold">U</div>
              <span className="font-light text-xl text-slate-900 tracking-tight font-sans">{settings.store_name}</span>
            </div>
            <p className="text-xs text-slate-500 max-w-sm">{settings.address}</p>
            <p className="text-xs text-slate-500 mt-1">WA: +{settings.whatsapp} | Email: {settings.email}</p>
          </div>

          <div className="sm:text-right">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">INVOICE RESMI</span>
            <h3 className="text-lg font-semibold text-slate-900 font-mono mt-0.5">{selectedInvoiceOrder.invoice_number}</h3>
            <p className="text-xs text-slate-500 mt-1">Tanggal: {new Date(selectedInvoiceOrder.created_at).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            <div className="mt-2">{getStatusBadge(selectedInvoiceOrder.payment_status)}</div>
          </div>
        </div>

        {/* Customer & Shipping info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-5 bg-slate-50 rounded-xl text-xs text-slate-700">
          <div>
            <span className="font-bold text-slate-400 uppercase tracking-wider block mb-1">Diterbitkan Untuk (Pembeli):</span>
            <p className="font-semibold text-slate-900 text-xs">{selectedInvoiceOrder.customer_name}</p>
            <p>Email: {selectedInvoiceOrder.customer_email}</p>
            <p>HP: {selectedInvoiceOrder.customer_phone}</p>
          </div>
          <div>
            <span className="font-bold text-slate-400 uppercase tracking-wider block mb-1">Alamat Pengiriman ({selectedInvoiceOrder.shipping_courier}):</span>
            <p className="font-semibold text-slate-900">{selectedInvoiceOrder.shipping_service.split(' - ')[0]}</p>
            <p>{selectedInvoiceOrder.shipping_address.address}, {selectedInvoiceOrder.shipping_address.village}, {selectedInvoiceOrder.shipping_address.district}, {selectedInvoiceOrder.shipping_address.city}, {selectedInvoiceOrder.shipping_address.province} - {selectedInvoiceOrder.shipping_address.postal_code}</p>
            {selectedInvoiceOrder.resi_number && (
              <p className="mt-1 font-mono font-semibold text-slate-900">No. Resi: {selectedInvoiceOrder.resi_number}</p>
            )}
          </div>
        </div>

        {/* Item Table */}
        <div>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-2">Deskripsi Produk UMKM</th>
                <th className="py-3 px-2 text-center">Harga Satuan</th>
                <th className="py-3 px-2 text-center">Qty</th>
                <th className="py-3 px-2 text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {selectedInvoiceOrder.items.map((item: any, i: number) => (
                <tr key={i} className="py-3">
                  <td className="py-3 px-2">
                    <p className="font-semibold text-slate-900">{item.product_name}</p>
                    {item.selected_color && <span className="text-[11px] text-slate-400">Varian: {item.selected_color} {item.selected_size}</span>}
                  </td>
                  <td className="py-3 px-2 text-center font-mono text-slate-600">Rp {item.price.toLocaleString('id-ID')}</td>
                  <td className="py-3 px-2 text-center font-semibold text-slate-800">{item.qty}</td>
                  <td className="py-3 px-2 text-right font-mono font-semibold text-slate-900">Rp {(item.price * item.qty).toLocaleString('id-ID')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Total Calculations */}
        <div className="flex justify-end pt-4 border-t border-slate-200">
          <div className="w-full sm:w-72 space-y-2 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-mono">Rp {selectedInvoiceOrder.total.toLocaleString('id-ID')}</span>
            </div>
            {selectedInvoiceOrder.discount > 0 && (
              <div className="flex justify-between text-red-600">
                <span>Diskon Voucher</span>
                <span className="font-mono">- Rp {selectedInvoiceOrder.discount.toLocaleString('id-ID')}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-600">
              <span>Ongkos Kirim ({selectedInvoiceOrder.shipping_courier})</span>
              <span className="font-mono">Rp {selectedInvoiceOrder.shipping_cost.toLocaleString('id-ID')}</span>
            </div>
            <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
              <span className="font-semibold text-slate-900 text-sm">Grand Total</span>
              <span className="text-xl font-light text-slate-900 font-sans">
                Rp {selectedInvoiceOrder.grand_total.toLocaleString('id-ID')}
              </span>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="pt-8 border-t border-slate-100 text-center text-[11px] text-slate-400 space-y-1">
          <p className="font-semibold text-slate-700">Terima kasih telah berbelanja dan mendukung produk UMKM lokal Indonesia!</p>
          <p>Invoice ini sah dan diproses otomatis oleh sistem komputer. Tidak memerlukan tanda tangan basah.</p>
        </div>

      </div>
    );
  }

  // If Tracking Timeline Modal is Open
  if (trackingOrder) {
    return (
      <div className="max-w-3xl mx-auto bg-white p-8 sm:p-10 rounded-2xl border border-slate-100 shadow-sm space-y-8 my-6 animate-in fade-in duration-200">
        <div className="flex items-center justify-between pb-6 border-b border-slate-100">
          <div>
            <h3 className="text-xl font-light text-slate-900 flex items-center gap-2">
              <Truck className="w-6 h-6 text-slate-900" />
              <span>Lacak Pengiriman Pesanan</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">Invoice: {trackingOrder.invoice_number}</p>
          </div>
          <button
            onClick={() => setTrackingOrder(null)}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-medium"
          >
            Tutup
          </button>
        </div>

        {/* Courier info box */}
        <div className="bg-slate-50 p-5 rounded-xl border border-slate-200/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Ekspedisi Kurir:</span>
            <p className="font-semibold text-slate-900 text-sm mt-0.5">{trackingOrder.shipping_courier} - {trackingOrder.shipping_service.split(' - ')[0]}</p>
            {trackingOrder.resi_number ? (
              <p className="text-xs font-mono font-semibold text-slate-900 mt-1">No. Resi: {trackingOrder.resi_number}</p>
            ) : (
              <p className="text-xs text-slate-500 italic mt-1">No. Resi belum diterbitkan oleh kurir</p>
            )}
          </div>
          <div>{getStatusBadge(trackingOrder.payment_status)}</div>
        </div>

        {/* Step by step timeline */}
        <div className="space-y-6 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-slate-200 pl-8 pt-2">
          {trackingOrder.tracking_timeline.map((step: any, idx: number) => (
            <div key={idx} className="relative">
              <span className={`absolute -left-8 top-0.5 w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-semibold shadow-xs ${
                step.completed ? 'bg-slate-900 ring-4 ring-slate-100' : 'bg-slate-300'
              }`}>
                {step.completed ? '✓' : idx + 1}
              </span>
              <div>
                <h4 className="font-semibold text-slate-900 text-xs flex items-center gap-2">
                  <span>{step.title}</span>
                  {step.timestamp && <span className="text-[10px] text-slate-400 font-normal">{new Date(step.timestamp).toLocaleString('id-ID')}</span>}
                </h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-slate-100 flex justify-end">
          <button
            onClick={() => setTrackingOrder(null)}
            className="px-6 py-2.5 bg-slate-900 text-white font-medium rounded-xl text-xs shadow-xs"
          >
            Mengerti
          </button>
        </div>
      </div>
    );
  }

  // Default Account View
  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300">
      
      {/* Top User Profile Header */}
      <div className="bg-slate-900 rounded-2xl p-6 sm:p-10 text-white shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <img
            src={currentUser.avatar}
            alt={currentUser.fullname}
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover ring-2 ring-white/20 shadow-xs"
          />
          <div>
            <span className="inline-block px-3 py-1 bg-slate-800 text-slate-200 border border-slate-700 text-[10px] font-semibold uppercase rounded-full mb-2 tracking-wider">
              Member {currentUser.role.replace('_', ' ').toUpperCase()}
            </span>
            <h2 className="text-2xl sm:text-3xl font-light font-sans">{currentUser.fullname}</h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">{currentUser.email} | +{currentUser.phone}</p>
          </div>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end gap-2 text-right">
          <span className="text-xs text-slate-400">Total Transaksi:</span>
          <span className="text-xl font-light font-sans text-white">
            Rp {(userOrders.reduce((acc, o) => acc + o.grand_total, 0)).toLocaleString('id-ID')}
          </span>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center space-x-2 border-b border-slate-200 pb-3 overflow-x-auto no-scrollbar">
        {[
          { id: 'orders', label: `📦 Riwayat Pesanan (${userOrders.length})`, icon: Package },
          { id: 'wishlist', label: `❤️ Wishlist Favorit (${wishlistedProducts.length})`, icon: Heart },
          { id: 'profile', label: '👤 Pengaturan Profil & Password', icon: UserIcon },
          { id: 'notifications', label: '🔔 Notifikasi & Info Toko', icon: Bell },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-5 py-2.5 rounded-xl text-xs font-medium transition-all shrink-0 flex items-center gap-2 ${
              activeTab === tab.id 
                ? 'bg-slate-900 text-white shadow-xs' 
                : 'bg-white hover:bg-slate-50 text-slate-600 border border-slate-200'
            }`}
          >
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab 1: Riwayat Pesanan (Orders) */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {userOrders.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center space-y-4 shadow-xs">
              <Package className="w-14 h-14 text-slate-300 mx-auto" />
              <h4 className="text-base font-semibold text-slate-900">Belum ada riwayat pesanan</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">Mulai belanja produk karya pengrajin UMKM terbaik sekarang juga!</p>
              <button onClick={() => setView('catalog')} className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-medium text-xs shadow-xs">
                Lihat Katalog
              </button>
            </div>
          ) : (
            userOrders.map((ord) => (
              <div
                key={ord.id}
                className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs hover:border-slate-300 transition-all space-y-4"
              >
                {/* Header: invoice + status */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div>
                    <span className="font-mono font-semibold text-xs text-slate-900">{ord.invoice_number}</span>
                    <span className="text-[11px] text-slate-400 block mt-0.5">
                      Tanggal Order: {new Date(ord.created_at).toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    {getStatusBadge(ord.payment_status)}
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-3">
                  {ord.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-4 py-2">
                      <img src={item.product_image} alt="" className="w-14 h-14 rounded-xl object-cover bg-slate-50 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <h5 className="font-semibold text-slate-900 text-xs truncate">{item.product_name}</h5>
                        <span className="text-[11px] text-slate-500">
                          {item.qty}x @ Rp {item.price.toLocaleString('id-ID')}
                          {item.selected_color ? ` | Varian: ${item.selected_color}` : ''}
                        </span>
                      </div>
                      <span className="font-semibold text-xs text-slate-900 shrink-0 font-sans">
                        Rp {(item.price * item.qty).toLocaleString('id-ID')}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Footer actions: tracking + invoice */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-[11px] text-slate-400 block">Total Belanja ({ord.payment_method.split(' - ')[0]}):</span>
                    <span className="text-base font-semibold text-slate-900 font-sans">
                      Rp {ord.grand_total.toLocaleString('id-ID')}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      onClick={() => setTrackingOrder(ord)}
                      className="px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-800 font-medium rounded-xl text-xs flex items-center gap-1.5 transition-colors border border-slate-200"
                    >
                      <Truck className="w-4 h-4" />
                      <span>Lacak Pengiriman</span>
                    </button>

                    <button
                      onClick={() => setSelectedInvoiceOrder(ord)}
                      className="px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-800 font-medium rounded-xl text-xs flex items-center gap-1.5 transition-colors border border-slate-200"
                    >
                      <FileText className="w-4 h-4" />
                      <span>Cetak Invoice</span>
                    </button>

                    {ord.payment_status === 'menunggu_pembayaran' && (
                      <button
                        onClick={() => { setSelectedOrderId(ord.id); setView('payment'); }}
                        className="px-5 py-2 bg-slate-900 text-white font-medium rounded-xl text-xs shadow-xs"
                      >
                        Bayar Sekarang
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 2: Wishlist Favorit */}
      {activeTab === 'wishlist' && (
        <div>
          {wishlistedProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center space-y-4 shadow-xs">
              <Heart className="w-14 h-14 text-slate-300 mx-auto" />
              <h4 className="text-base font-semibold text-slate-900">Wishlist Anda masih kosong</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">Simpan produk-produk UMKM favoritmu agar mudah ditemukan saat promo diskon!</p>
              <button onClick={() => setView('catalog')} className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-medium text-xs shadow-xs">
                Cari Produk Favorit
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlistedProducts.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Pengaturan Profil */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <form onSubmit={handleUpdateProfile} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-xs space-y-5">
            <h3 className="text-base font-semibold text-slate-900 pb-4 border-b border-slate-100 flex items-center gap-2">
              <UserIcon className="w-4 h-4 text-slate-900" />
              <span>Edit Identitas Diri</span>
            </h3>

            <div>
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Nama Lengkap</label>
              <input
                type="text"
                value={fullname}
                onChange={e => setFullname(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Nomor WhatsApp / HP</label>
              <input
                type="tel"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Alamat Email (Tidak dapat diubah)</label>
              <input
                type="email"
                disabled
                value={currentUser.email}
                className="w-full bg-slate-100 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-400 cursor-not-allowed"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl text-xs shadow-sm transition-colors"
            >
              Simpan Perubahan
            </button>
          </form>

          {/* Ganti Password */}
          <form onSubmit={handleChangePassword} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-xs space-y-5">
            <h3 className="text-base font-semibold text-slate-900 pb-4 border-b border-slate-100 flex items-center gap-2">
              <Key className="w-4 h-4 text-slate-900" />
              <span>Ganti Password Akun</span>
            </h3>

            <div>
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Password Lama</label>
              <input
                type="password"
                placeholder="••••••••"
                value={oldPassword}
                onChange={e => setOldPassword(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Password Baru</label>
              <input
                type="password"
                placeholder="••••••••"
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl text-xs shadow-sm transition-colors"
            >
              Perbarui Password
            </button>
          </form>
        </div>
      )}

      {/* Tab 4: Notifikasi */}
      {activeTab === 'notifications' && (
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-xs space-y-4">
          <h3 className="text-base font-semibold text-slate-900 pb-4 border-b border-slate-100 flex items-center gap-2">
            <Bell className="w-4 h-4 text-slate-900" />
            <span>Notifikasi Pesanan & Promo Terkini</span>
          </h3>

          <div className="space-y-3">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-slate-900 shrink-0 mt-0.5" />
              <div>
                <h5 className="font-semibold text-xs text-slate-900">Selamat datang di UMKM Store Nusantara!</h5>
                <p className="text-xs text-slate-600 mt-1">Nikmati voucher gratis ongkir dan diskon belanja hingga 50% untuk produk pengrajin lokal pilihan.</p>
                <span className="text-[10px] text-slate-400 mt-2 block">Hari ini</span>
              </div>
            </div>

            <div className="p-4 bg-white rounded-xl border border-slate-200 flex items-start gap-3">
              <Truck className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
              <div>
                <h5 className="font-semibold text-xs text-slate-900">Integrasi Ekspedisi Pengiriman Lengkap</h5>
                <p className="text-xs text-slate-600 mt-1">Sekarang Anda bisa mengecek ongkir otomatis dengan JNE, J&T, SiCepat, Anteraja, dan POS Indonesia.</p>
                <span className="text-[10px] text-slate-400 mt-2 block">Kemarin</span>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
