import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Voucher } from '../../types';
import { Tag, Plus, Trash2, Check, X, Sparkles, Calendar, DollarSign } from 'lucide-react';

export const AdminVouchers: React.FC = () => {
  const { vouchers, addVoucher, deleteVoucher, toggleVoucherStatus, showToast } = useStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [code, setCode] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<'percentage' | 'nominal'>('percentage');
  const [value, setValue] = useState(20);
  const [minPurchase, setMinPurchase] = useState(100000);
  const [maxDiscount, setMaxDiscount] = useState<number | undefined>(50000);
  const [expiredAt, setExpiredAt] = useState('2026-12-31');

  const handleCreateVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || value <= 0) {
      showToast('❌ Kode dan nilai voucher harus valid');
      return;
    }

    addVoucher({
      code: code.trim().toUpperCase(),
      description: description || `Diskon belanja ${type === 'percentage' ? `${value}%` : `Rp ${value.toLocaleString('id-ID')}`}`,
      type,
      value: Number(value),
      min_spend: Number(minPurchase),
      max_discount: type === 'percentage' && maxDiscount ? Number(maxDiscount) : undefined,
      active: true,
      expired_at: expiredAt
    });

    showToast(`🎉 Voucher "${code.toUpperCase()}" berhasil dibuat dan siap digunakan pelanggan!`);
    setIsModalOpen(false);
    setCode('');
    setDescription('');
  };

  const handleDelete = (id: string, codeName: string) => {
    if (window.confirm(`Hapus voucher "${codeName}"? Pelanggan tidak akan bisa menggunakan kode ini lagi.`)) {
      deleteVoucher(id);
      showToast(`🗑️ Voucher ${codeName} telah dihapus.`);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Top Header */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900 font-sans flex items-center gap-2">
            <Tag className="w-6 h-6 text-slate-600" />
            <span>Manajemen Voucher Diskon ({vouchers.length})</span>
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">Buat kode promo menarik untuk meningkatkan omset dan retensi pelanggan UMKM.</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl text-xs flex items-center gap-2 shadow-md transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>+ Buat Kode Voucher Baru</span>
        </button>
      </div>

      {/* Vouchers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {vouchers.map((v) => (
          <div
            key={v.id}
            className={`p-6 rounded-3xl border shadow-sm transition-all flex flex-col justify-between space-y-4 relative overflow-hidden ${
              v.active ? 'bg-white border-slate-200 hover:border-slate-400' : 'bg-slate-50/80 border-slate-200 opacity-70'
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-xl font-mono font-black text-sm bg-emerald-50 text-emerald-900 border border-emerald-200/60 shadow-xs">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  {v.code}
                </span>
                <h4 className="font-bold text-gray-900 text-base mt-2">{v.description}</h4>
              </div>

              <button
                onClick={() => handleDelete(v.id, v.code)}
                className="p-1.5 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-100 space-y-1 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>Nilai Diskon:</span>
                <span className="font-bold text-slate-900">
                  {v.type === 'percentage' ? `${v.value}% (Max Rp ${v.max_discount?.toLocaleString('id-ID') || '-'})` : `Rp ${v.value.toLocaleString('id-ID')}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Min. Transaksi:</span>
                <span className="font-semibold text-slate-800">Rp {(v.min_spend || 0).toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between text-[11px] text-gray-400">
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Berlaku s/d:</span>
                <span>{v.expired_at}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">Status Promo:</span>
              <button
                onClick={() => toggleVoucherStatus(v.id)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                  v.active ? 'bg-slate-900 text-white shadow-xs' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                {v.active ? '🟢 Aktif (Siap Pakai)' : '🔴 Nonaktif'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Add Voucher */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 sm:p-8 space-y-5 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="font-bold text-gray-900 text-lg">Buat Kode Voucher Baru</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-gray-400"><X className="w-5 h-5" /></button>
            </div>

            <form onSubmit={handleCreateVoucher} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Kode Voucher (Kapital) *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: MERDEKA50 atau UMKMJUARA"
                  value={code}
                  onChange={e => setCode(e.target.value.toUpperCase())}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-mono font-bold text-gray-900 focus:outline-none focus:border-slate-500 uppercase"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Tipe Diskon *</label>
                  <select
                    value={type}
                    onChange={e => setType(e.target.value as any)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm font-bold text-gray-900 focus:outline-none"
                  >
                    <option value="percentage">Persentase (%)</option>
                    <option value="nominal">Nominal Rupiah (Rp)</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Nilai Diskon *</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={value}
                    onChange={e => setValue(Number(e.target.value))}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm font-bold text-gray-900 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Min. Transaksi (Rp)</label>
                  <input
                    type="number"
                    min={0}
                    value={minPurchase}
                    onChange={e => setMinPurchase(Number(e.target.value))}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm font-bold text-gray-900 focus:outline-none"
                  />
                </div>
                {type === 'percentage' && (
                  <div>
                    <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Maksimal Potongan (Rp)</label>
                    <input
                      type="number"
                      placeholder="50000"
                      value={maxDiscount || ''}
                      onChange={e => setMaxDiscount(e.target.value ? Number(e.target.value) : undefined)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm font-bold text-gray-900 focus:outline-none"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Tanggal Kedaluwarsa</label>
                <input
                  type="date"
                  value={expiredAt}
                  onChange={e => setExpiredAt(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Deskripsi Singkat</label>
                <input
                  type="text"
                  placeholder="Diskon spesial Hari UMKM Nasional..."
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-900 focus:outline-none"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-gray-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2 bg-gray-100 text-gray-700 font-bold rounded-xl">Batal</button>
                <button type="submit" className="px-5 py-2 bg-slate-900 text-white font-bold rounded-xl shadow-md">Simpan Voucher</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
