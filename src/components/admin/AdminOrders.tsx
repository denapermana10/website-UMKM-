import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Order } from '../../types';
import { 
  Package, Search, CheckCircle2, Truck, AlertCircle, X, 
  FileText, Clock, ChevronRight, User, MapPin, Send, Eye 
} from 'lucide-react';

export const AdminOrders: React.FC = () => {
  const { orders, updateOrderStatus, updateOrderResi, showToast } = useStore();

  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Resi input modal
  const [resiModalOrder, setResiModalOrder] = useState<Order | null>(null);
  const [resiInput, setResiInput] = useState('');

  const filteredOrders = orders.filter(o => {
    if (statusFilter !== 'all' && o.payment_status !== statusFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      return o.invoice_number.toLowerCase().includes(q) || o.customer_name.toLowerCase().includes(q);
    }
    return true;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'menunggu_pembayaran':
        return <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-[11px] font-bold uppercase">⏳ Menunggu Pembayaran</span>;
      case 'dibayar':
        return <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-[11px] font-bold uppercase">💳 Sudah Bayar (Verifikasi)</span>;
      case 'diproses':
        return <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-[11px] font-bold uppercase">📦 Sedang Dikemas</span>;
      case 'dikirim':
        return <span className="bg-emerald-100 text-slate-900 px-3 py-1 rounded-full text-[11px] font-bold uppercase">🚚 Dalam Pengiriman</span>;
      case 'selesai':
        return <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-[11px] font-bold uppercase">✅ Selesai</span>;
      default:
        return <span className="bg-rose-100 text-rose-800 px-3 py-1 rounded-full text-[11px] font-bold uppercase">❌ Dibatalkan</span>;
    }
  };

  const handleConfirmPayment = (orderId: string, invoice: string) => {
    if (window.confirm(`Konfirmasi pembayaran untuk invoice ${invoice}? Status akan berubah menjadi Diproses.`)) {
      updateOrderStatus(orderId, 'diproses');
      showToast(`✅ Pesanan ${invoice} resmi dikonfirmasi dan diproses.`);
    }
  };

  const handleOpenResiModal = (ord: Order) => {
    setResiModalOrder(ord);
    setResiInput(ord.resi_number || `JNE-${Math.floor(10000000 + Math.random() * 90000000)}`);
  };

  const handleSaveResi = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resiModalOrder) return;
    if (!resiInput.trim()) {
      showToast('❌ Nomor resi tidak boleh kosong');
      return;
    }

    updateOrderResi(resiModalOrder.id, resiInput.trim());
    showToast(`🚀 Nomor Resi ${resiInput} berhasil diinput. Pesanan berubah menjadi Dikirim!`);
    setResiModalOrder(null);
  };

  const handleCompleteOrder = (orderId: string, invoice: string) => {
    if (window.confirm(`Tandai pesanan ${invoice} sebagai selesai?`)) {
      updateOrderStatus(orderId, 'selesai');
      showToast(`🎉 Pesanan ${invoice} telah selesai.`);
    }
  };

  const handleCancelOrder = (orderId: string, invoice: string) => {
    if (window.confirm(`Batalkan pesanan ${invoice}?`)) {
      updateOrderStatus(orderId, 'dibatalkan');
      showToast(`⚠️ Pesanan ${invoice} telah dibatalkan.`);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Top Header */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900 font-sans flex items-center gap-2">
            <Package className="w-6 h-6 text-slate-600" />
            <span>Manajemen Pesanan Pelanggan ({orders.length})</span>
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">Verifikasi bukti bayar, kemas barang UMKM, dan input nomor resi pengiriman kurir.</p>
        </div>

        <div className="w-full sm:w-80 relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Cari Invoice / Nama Pelanggan..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2 text-xs font-medium text-gray-800 focus:outline-none focus:border-slate-500"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center space-x-2 border-b border-gray-200 pb-3 overflow-x-auto no-scrollbar">
        {[
          { id: 'all', label: `📦 Semua (${orders.length})` },
          { id: 'menunggu_pembayaran', label: `⏳ Menunggu Bayar (${orders.filter(o => o.payment_status === 'menunggu_pembayaran').length})` },
          { id: 'dibayar', label: `💳 Sudah Bayar (${orders.filter(o => o.payment_status === 'dibayar').length})` },
          { id: 'diproses', label: `📦 Dikemas (${orders.filter(o => o.payment_status === 'diproses').length})` },
          { id: 'dikirim', label: `🚚 Dikirim (${orders.filter(o => o.payment_status === 'dikirim').length})` },
          { id: 'selesai', label: `✅ Selesai (${orders.filter(o => o.payment_status === 'selesai').length})` },
          { id: 'dibatalkan', label: `❌ Batal` },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setStatusFilter(tab.id)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
              statusFilter === tab.id 
                ? 'bg-slate-900 text-white shadow-md' 
                : 'bg-white hover:bg-gray-100 text-gray-600 border border-gray-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center text-gray-400 italic text-sm">
            Tidak ada pesanan dengan kriteria filter yang dipilih.
          </div>
        ) : (
          filteredOrders.map(ord => (
            <div
              key={ord.id}
              className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:border-slate-300 transition-all space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-gray-100">
                <div>
                  <span className="font-mono font-extrabold text-sm text-gray-900">{ord.invoice_number}</span>
                  <span className="text-xs text-gray-400 block mt-0.5">
                    Tanggal Order: {new Date(ord.created_at).toLocaleString('id-ID')} | Metode: <strong className="text-gray-700">{ord.payment_method}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  {getStatusBadge(ord.payment_status)}
                </div>
              </div>

              {/* Customer summary & Items */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-5 space-y-1 text-xs">
                  <span className="font-bold text-gray-400 uppercase tracking-wider block mb-1">Pembeli & Pengiriman:</span>
                  <p className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
                    <User className="w-4 h-4 text-slate-600" />
                    <span>{ord.customer_name} ({ord.customer_phone})</span>
                  </p>
                  <p className="text-gray-600 flex items-start gap-1.5 mt-1">
                    <MapPin className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                    <span>{ord.shipping_address.address}, {ord.shipping_address.village}, {ord.shipping_address.city} - {ord.shipping_address.postal_code}</span>
                  </p>
                  <p className="font-semibold text-slate-900 pt-1">Ekspedisi: {ord.shipping_courier} ({ord.shipping_service.split(' - ')[0]})</p>
                  {ord.resi_number && <p className="font-mono font-bold text-emerald-900 bg-emerald-50 px-2 py-0.5 rounded w-fit">Resi: {ord.resi_number}</p>}
                </div>

                <div className="lg:col-span-4 space-y-2 max-h-36 overflow-y-auto pr-2">
                  {ord.items.map((item, i) => (
                    <div key={i} className="flex items-center justify-between text-xs py-1 border-b border-gray-50 last:border-0">
                      <span className="font-medium text-gray-800 truncate max-w-[180px]">{item.qty}x {item.product_name}</span>
                      <span className="font-mono font-bold text-gray-900">Rp {(item.price * item.qty).toLocaleString('id-ID')}</span>
                    </div>
                  ))}
                </div>

                <div className="lg:col-span-3 text-left lg:text-right space-y-1">
                  <span className="text-xs text-gray-400 block">Grand Total Pembayaran:</span>
                  <span className="text-xl font-black text-gray-900 font-sans block">
                    Rp {ord.grand_total.toLocaleString('id-ID')}
                  </span>
                  <button
                    onClick={() => setSelectedOrder(ord)}
                    className="text-xs font-bold text-slate-800 hover:underline flex items-center gap-1 lg:ml-auto"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Lihat Detail Timeline</span>
                  </button>
                </div>
              </div>

              {/* Action Buttons Toolbar */}
              <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-end gap-3">
                {ord.payment_status === 'menunggu_pembayaran' && (
                  <button
                    onClick={() => handleConfirmPayment(ord.id, ord.invoice_number)}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-sm flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Konfirmasi Sudah Bayar</span>
                  </button>
                )}

                {ord.payment_status === 'dibayar' && (
                  <button
                    onClick={() => handleConfirmPayment(ord.id, ord.invoice_number)}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs shadow-sm flex items-center gap-1.5"
                  >
                    <Package className="w-3.5 h-3.5" />
                    <span>Kemas Pesanan (Proses)</span>
                  </button>
                )}

                {(ord.payment_status === 'dibayar' || ord.payment_status === 'diproses') && (
                  <button
                    onClick={() => handleOpenResiModal(ord)}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-900 text-white font-bold rounded-xl text-xs shadow-sm flex items-center gap-1.5"
                  >
                    <Truck className="w-3.5 h-3.5" />
                    <span>{ord.resi_number ? 'Edit Resi & Kirim' : '+ Input Resi Ekspedisi'}</span>
                  </button>
                )}

                {ord.payment_status === 'dikirim' && (
                  <button
                    onClick={() => handleCompleteOrder(ord.id, ord.invoice_number)}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs shadow-sm flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Tandai Selesai (Paket Diterima)</span>
                  </button>
                )}

                {ord.payment_status !== 'selesai' && ord.payment_status !== 'dibatalkan' && (
                  <button
                    onClick={() => handleCancelOrder(ord.id, ord.invoice_number)}
                    className="px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold rounded-xl text-xs"
                  >
                    Batalkan Order
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Input Resi Modal */}
      {resiModalOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 sm:p-8 space-y-5 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="font-bold text-gray-900 text-base">Input Resi Pengiriman ({resiModalOrder.shipping_courier})</h3>
              <button onClick={() => setResiModalOrder(null)} className="p-1 text-gray-400"><X className="w-5 h-5" /></button>
            </div>

            <form onSubmit={handleSaveResi} className="space-y-4 text-xs">
              <p className="text-gray-600 leading-relaxed">
                Masukkan nomor resi resmi yang didapat dari pihak ekspedisi <strong className="text-slate-900">{resiModalOrder.shipping_courier}</strong> untuk invoice <strong>{resiModalOrder.invoice_number}</strong>.
              </p>

              <div>
                <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Nomor Resi / AWB *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: JNE-8811223344"
                  value={resiInput}
                  onChange={e => setResiInput(e.target.value.toUpperCase())}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-mono font-bold text-gray-900 focus:outline-none focus:border-slate-500 uppercase"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-gray-100">
                <button type="button" onClick={() => setResiModalOrder(null)} className="px-5 py-2 bg-gray-100 text-gray-700 font-bold rounded-xl">Batal</button>
                <button type="submit" className="px-5 py-2 bg-slate-900 text-white font-bold rounded-xl shadow-md">Simpan & Kirim Paket</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div>
                <h3 className="font-bold text-gray-900 text-lg">Timeline Pengiriman: {selectedOrder.invoice_number}</h3>
                <p className="text-xs text-gray-500">{selectedOrder.customer_name} ({selectedOrder.customer_phone})</p>
              </div>
              <button onClick={() => setSelectedOrder(null)} className="p-1 text-gray-400"><X className="w-6 h-6" /></button>
            </div>

            <div className="space-y-6 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-gray-200 pl-8 pt-2">
              {selectedOrder.tracking_timeline.map((step, idx) => (
                <div key={idx} className="relative">
                  <span className={`absolute -left-8 top-0.5 w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-sm ${
                    step.completed ? 'bg-emerald-600 ring-4 ring-emerald-100' : 'bg-gray-300'
                  }`}>
                    {step.completed ? '✓' : idx + 1}
                  </span>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                      <span>{step.title}</span>
                      {step.timestamp && <span className="text-[10px] text-gray-400 font-normal">{new Date(step.timestamp).toLocaleString('id-ID')}</span>}
                    </h4>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-gray-100 flex justify-end">
              <button onClick={() => setSelectedOrder(null)} className="px-6 py-2 bg-slate-900 text-white font-bold rounded-xl text-xs">Tutup</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
