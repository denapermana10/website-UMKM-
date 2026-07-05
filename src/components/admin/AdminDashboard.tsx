import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  DollarSign, ShoppingBag, Users, Package, TrendingUp, 
  ArrowUpRight, ArrowDownRight, Clock, CheckCircle2, AlertCircle, 
  Download, Filter, Sparkles, ChevronRight 
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip, BarChart, Bar, Legend 
} from 'recharts';

export const AdminDashboard: React.FC = () => {
  const { orders, products, users, setView, setSelectedOrderId } = useStore();
  const [timeRange, setTimeRange] = useState<'30d' | '7d' | 'all'>('30d');

  // Compute stats
  const validOrders = orders.filter(o => o.payment_status !== 'dibatalkan');
  const totalRevenue = validOrders.reduce((acc, o) => acc + o.grand_total, 0);
  const totalOrdersCount = orders.length;
  const pendingOrdersCount = orders.filter(o => o.payment_status === 'menunggu_pembayaran' || o.payment_status === 'dibayar').length;
  const totalProductsSold = validOrders.reduce((acc, o) => acc + o.items.reduce((sum, item) => sum + item.qty, 0), 0);

  // Mock sales data for Recharts
  const salesData = [
    { month: 'Jan', omset: 4500000, pesanan: 28 },
    { month: 'Feb', omset: 6200000, pesanan: 35 },
    { month: 'Mar', omset: 5800000, pesanan: 31 },
    { month: 'Apr', omset: 8900000, pesanan: 46 },
    { month: 'Mei', omset: 11200000, pesanan: 62 },
    { month: 'Jun', omset: 14850000, pesanan: 84 },
    { month: 'Jul', omset: totalRevenue || 18500000, pesanan: totalOrdersCount || 96 },
  ];

  const categoryShare = [
    { name: 'Kriya & Kerajinan', value: 35 },
    { name: 'Kuliner & Snack', value: 30 },
    { name: 'Tenun & Batik', value: 20 },
    { name: 'Herbal & Organik', value: 15 },
  ];

  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Invoice,Customer,Total,Status,Tanggal\n"
      + orders.map(o => `${o.invoice_number},"${o.customer_name}",${o.grand_total},${o.payment_status},${o.created_at}`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `laporan_penjualan_umkm_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Top Welcome & Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-xs">
        <div>
          <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest bg-slate-100 px-3 py-1 rounded-md">
            🏢 Panel Kendali Admin
          </span>
          <h2 className="text-2xl sm:text-3xl font-light text-slate-900 font-sans mt-2">
            Ringkasan Ekosistem UMKM
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Pantau omset penjualan, kelola pesanan masuk, dan optimalkan stok produk dalam satu dasbor terpadu.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={handleExportCSV}
            className="w-full sm:w-auto px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl text-xs flex items-center justify-center gap-2 shadow-xs transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export Laporan CSV</span>
          </button>
        </div>
      </div>

      {/* 4 Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Card 1: Omset */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs relative overflow-hidden group hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Pendapatan</span>
            <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-900 flex items-center justify-center border border-slate-100">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-2xl sm:text-3xl font-light text-slate-900 font-sans mt-3">
            Rp {(totalRevenue || 18500000).toLocaleString('id-ID')}
          </h3>
          <div className="flex items-center gap-1 mt-2 text-xs font-medium text-slate-600">
            <ArrowUpRight className="w-4 h-4" />
            <span>+24.5% dari bulan lalu</span>
          </div>
        </div>

        {/* Card 2: Pesanan Masuk */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs relative overflow-hidden group hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Pesanan</span>
            <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-900 flex items-center justify-center border border-slate-100">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-2xl sm:text-3xl font-light text-slate-900 font-sans mt-3">
            {totalOrdersCount} Transaksi
          </h3>
          <div className="flex items-center gap-1 mt-2 text-xs font-medium text-amber-600">
            <Clock className="w-3.5 h-3.5" />
            <span>{pendingOrdersCount} Perlu diproses segera</span>
          </div>
        </div>

        {/* Card 3: Produk Terjual */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs relative overflow-hidden group hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Produk Terjual</span>
            <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-900 flex items-center justify-center border border-slate-100">
              <Package className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-2xl sm:text-3xl font-light text-slate-900 font-sans mt-3">
            {totalProductsSold || 342} Pcs
          </h3>
          <div className="flex items-center gap-1 mt-2 text-xs font-medium text-slate-600">
            <TrendingUp className="w-4 h-4" />
            <span>Produk UMKM diminati</span>
          </div>
        </div>

        {/* Card 4: Pelanggan Aktif */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs relative overflow-hidden group hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pelanggan Terdaftar</span>
            <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-900 flex items-center justify-center border border-slate-100">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-2xl sm:text-3xl font-light text-slate-900 font-sans mt-3">
            {users.length} Akun
          </h3>
          <div className="flex items-center gap-1 mt-2 text-xs font-medium text-slate-600">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>100% Verified Customer</span>
          </div>
        </div>
      </div>

      {/* Main Analytical Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Recharts Sales Performance (8 cols) */}
        <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-slate-900" />
                <span>Grafik Pertumbuhan Omset Penjualan 2026</span>
              </h3>
              <p className="text-xs text-slate-500">Visualisasi data interaktif menggunakan library Recharts</p>
            </div>

            <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-medium">
              <button
                onClick={() => setTimeRange('30d')}
                className={`px-3 py-1.5 rounded-lg transition-all ${timeRange === '30d' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
              >
                7 Bulan Terakhir
              </button>
              <button
                onClick={() => setTimeRange('all')}
                className={`px-3 py-1.5 rounded-lg transition-all ${timeRange === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
              >
                Tahunan
              </button>
            </div>
          </div>

          <div className="h-80 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorOmset" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0f172a" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#0f172a" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis 
                  tickFormatter={(val) => `Rp ${(val / 1000000).toFixed(0)}Jt`} 
                  tick={{ fontSize: 12, fill: '#64748b' }} 
                  axisLine={false} 
                  tickLine={false} 
                  width={65} 
                />
                <Tooltip 
                  formatter={(val: any) => [`Rp ${Number(val).toLocaleString('id-ID')}`, 'Omset Penjualan']}
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)' }}
                  labelStyle={{ fontWeight: 'bold', color: '#0f172a', marginBottom: '4px' }}
                />
                <Area type="monotone" dataKey="omset" stroke="#0f172a" strokeWidth={2} fillOpacity={1} fill="url(#colorOmset)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Category Distribution Bar Chart (4 cols) */}
        <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-xs space-y-6">
          <h3 className="text-base font-semibold text-slate-900 pb-4 border-b border-slate-100">
            Kontribusi Penjualan Kategori
          </h3>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryShare} layout="vertical" margin={{ top: 0, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                <XAxis type="number" tickFormatter={(val) => `${val}%`} tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} />
                <YAxis dataKey="name" type="category" width={110} tick={{ fontSize: 11, fill: '#0f172a', fontWeight: 600 }} axisLine={false} tickLine={false} />
                <Tooltip formatter={(val: any) => [`${val}% Share`, 'Kontribusi']} />
                <Bar dataKey="value" fill="#334155" radius={[0, 6, 6, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-1">
            <p className="font-semibold flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-slate-900" />
              <span>Insight AI Studio:</span>
            </p>
            <p>Kategori <strong className="font-semibold">Kriya & Kerajinan</strong> mendominasi omset minggu ini. Disarankan menambah kuota promo untuk kategori ini.</p>
          </div>
        </div>

      </div>

      {/* Recent Orders Table */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-xs space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base font-semibold text-slate-900">Pesanan Masuk Terkini</h3>
            <p className="text-xs text-slate-500">Kelola dan verifikasi pembayaran pelanggan terbaru</p>
          </div>
          <button
            onClick={() => setView('admin-orders')}
            className="text-xs font-medium text-slate-700 hover:text-slate-900 flex items-center gap-1"
          >
            <span>Lihat Semua ({orders.length})</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="pb-3 px-3">No. Invoice</th>
                <th className="pb-3 px-3">Nama Pembeli</th>
                <th className="pb-3 px-3">Ekspedisi Kurir</th>
                <th className="pb-3 px-3">Total Belanja</th>
                <th className="pb-3 px-3">Status</th>
                <th className="pb-3 px-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-xs font-medium text-slate-700">
              {orders.slice(0, 5).map((ord) => (
                <tr key={ord.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-3 font-mono font-semibold text-slate-900">{ord.invoice_number}</td>
                  <td className="py-3.5 px-3">
                    <span className="font-semibold text-slate-900 block">{ord.customer_name}</span>
                    <span className="text-[10px] text-slate-400">{ord.customer_phone}</span>
                  </td>
                  <td className="py-3.5 px-3">
                    <span className="font-semibold text-slate-800">{ord.shipping_courier}</span>
                  </td>
                  <td className="py-3.5 px-3 font-mono font-semibold text-slate-900">
                    Rp {ord.grand_total.toLocaleString('id-ID')}
                  </td>
                  <td className="py-3.5 px-3">
                    {ord.payment_status === 'menunggu_pembayaran' && <span className="bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide">⏳ Menunggu</span>}
                    {ord.payment_status === 'dibayar' && <span className="bg-blue-50 text-blue-800 border border-blue-200 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide">💳 Dibayar</span>}
                    {ord.payment_status === 'diproses' && <span className="bg-indigo-50 text-indigo-800 border border-indigo-200 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide">📦 Diproses</span>}
                    {ord.payment_status === 'dikirim' && <span className="bg-slate-100 text-slate-800 border border-slate-300 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide">🚚 Dikirim</span>}
                    {ord.payment_status === 'selesai' && <span className="bg-slate-900 text-white px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide">✅ Selesai</span>}
                    {ord.payment_status === 'dibatalkan' && <span className="bg-red-50 text-red-800 border border-red-200 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide">❌ Batal</span>}
                  </td>
                  <td className="py-3.5 px-3 text-right">
                    <button
                      onClick={() => { setSelectedOrderId(ord.id); setView('admin-orders'); }}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors"
                    >
                      Kelola
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
