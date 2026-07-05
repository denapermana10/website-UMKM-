import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { AdminDashboard } from './AdminDashboard';
import { AdminProducts } from './AdminProducts';
import { AdminCategories } from './AdminCategories';
import { AdminOrders } from './AdminOrders';
import { AdminVouchers } from './AdminVouchers';
import { AdminSettings } from './AdminSettings';
import { 
  LayoutDashboard, Box, FolderTree, Package, Tag, Settings, 
  Store, LogOut, ChevronRight, Bell, Shield, User, Menu, X 
} from 'lucide-react';

export const AdminView: React.FC = () => {
  const { view, setView, currentUser, orders, settings } = useStore();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Derive active tab from global view state
  let currentTab = 'dashboard';
  if (view === 'admin-products') currentTab = 'products';
  else if (view === 'admin-categories') currentTab = 'categories';
  else if (view === 'admin-orders') currentTab = 'orders';
  else if (view === 'admin-vouchers') currentTab = 'vouchers';
  else if (view === 'admin-settings') currentTab = 'settings';

  const pendingOrdersCount = orders.filter(o => o.payment_status === 'menunggu_pembayaran' || o.payment_status === 'dibayar').length;

  const navItems = [
    { id: 'dashboard', label: 'Dasbor Analitik', icon: LayoutDashboard, targetView: 'admin-dashboard' },
    { id: 'products', label: 'Manajemen Produk', icon: Box, targetView: 'admin-products' },
    { id: 'categories', label: 'Kategori & Brand', icon: FolderTree, targetView: 'admin-categories' },
    { id: 'orders', label: 'Pesanan Masuk', icon: Package, targetView: 'admin-orders', badge: pendingOrdersCount > 0 ? pendingOrdersCount : null },
    { id: 'vouchers', label: 'Voucher & Diskon', icon: Tag, targetView: 'admin-vouchers' },
    { id: 'settings', label: 'Pengaturan Toko', icon: Settings, targetView: 'admin-settings' },
  ];

  const handleNav = (targetView: any) => {
    setView(targetView);
    setIsSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50/80 -mx-4 -my-8 px-4 py-8 text-slate-900 flex flex-col md:flex-row gap-8">
      
      {/* Mobile Top Header */}
      <div className="md:hidden flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-slate-900 text-white rounded-xl flex items-center justify-center font-bold">A</div>
          <span className="font-semibold text-base text-slate-900">Admin UMKM</span>
        </div>
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="p-2 bg-slate-100 rounded-xl text-slate-700 font-medium"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 text-white p-6 flex flex-col justify-between shadow-sm transition-transform duration-300 md:relative md:translate-x-0 md:rounded-2xl md:h-[calc(100vh-4rem)] md:sticky md:top-8 shrink-0 ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="space-y-8 overflow-y-auto pr-1">
          {/* Brand Logo */}
          <div className="flex items-center justify-between pb-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white text-slate-900 flex items-center justify-center font-bold text-xl shadow-xs">
                U
              </div>
              <div>
                <h1 className="font-light text-lg tracking-tight text-white leading-none font-sans">{settings.store_name}</h1>
                <span className="text-[10px] text-slate-400 font-medium tracking-wider uppercase mt-1 block">UMKM Enterprise CMS</span>
              </div>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="md:hidden p-1 text-white/70 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Nav List */}
          <nav className="space-y-1.5">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 block mb-2">
              Menu Utama
            </span>

            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.targetView)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-xs transition-all flex items-center justify-between group ${
                    isActive 
                      ? 'bg-slate-800 text-white shadow-xs border border-slate-700 font-medium' 
                      : 'text-slate-300 hover:bg-slate-800/50 hover:text-white font-normal'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="bg-slate-100 text-slate-900 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Sidebar (Switch back to Toko) */}
        <div className="pt-6 border-t border-slate-800 space-y-3">
          <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-800 flex items-center gap-3">
            <img src={currentUser.avatar} alt="" className="w-10 h-10 rounded-lg object-cover shrink-0 border border-slate-700" />
            <div className="min-w-0">
              <span className="font-medium text-xs text-white truncate block">{currentUser.fullname}</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-medium">{currentUser.role.replace('_', ' ')}</span>
            </div>
          </div>

          <button
            onClick={() => { setView('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="w-full py-3 bg-white hover:bg-slate-100 text-slate-900 font-medium rounded-xl text-xs flex items-center justify-center gap-2 shadow-xs transition-all"
          >
            <Store className="w-4 h-4 text-slate-700" />
            <span>Ke Halaman Toko Pembeli</span>
          </button>
        </div>
      </aside>

      {/* Main Admin Content Shell */}
      <main className="flex-1 min-w-0 space-y-6">
        {currentTab === 'dashboard' && <AdminDashboard />}
        {currentTab === 'products' && <AdminProducts />}
        {currentTab === 'categories' && <AdminCategories />}
        {currentTab === 'orders' && <AdminOrders />}
        {currentTab === 'vouchers' && <AdminVouchers />}
        {currentTab === 'settings' && <AdminSettings />}
      </main>

    </div>
  );
};
