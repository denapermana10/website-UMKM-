import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  ShoppingBag, Heart, Search, User as UserIcon, ShieldAlert, 
  ChevronDown, LogOut, LayoutDashboard, Store, Sparkles, Menu, X 
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    currentView, setView, 
    cart, wishlistIds, 
    currentUser, setCurrentUser, allUsers,
    setIsSearchModalOpen, settings,
    selectedCategorySlug, setSelectedCategorySlug
  } = useStore();

  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const totalCartQty = cart.reduce((acc, item) => acc + item.qty, 0);
  const isAdminRole = currentUser.role === 'super_admin' || currentUser.role === 'admin' || currentUser.role === 'staff';

  const handleNavClick = (view: any, categorySlug: string | null = null) => {
    setSelectedCategorySlug(categorySlug);
    setView(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs transition-all">
      {/* Top Banner Bar */}
      <div className="bg-slate-900 text-white text-[10px] uppercase tracking-widest py-2 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-medium truncate">
              {settings.tagline} | Gratis Ongkir Seluruh Indonesia - S&K Berlaku | Kode Voucher: <strong className="underline">GRATISONGKIR20</strong>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 opacity-70">
            <span className="hover:opacity-100 transition-opacity cursor-pointer">📍 {settings.operational_hours}</span>
            <span>•</span>
            <span className="hover:opacity-100 transition-opacity cursor-pointer">💬 WA: {settings.whatsapp}</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo */}
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex items-center gap-2 cursor-pointer group shrink-0"
          >
            <div className="text-2xl font-bold tracking-tighter text-slate-900 flex items-center">
              <span>{settings.store_name}</span>
              <span className="text-slate-400 font-light ml-1">STORE</span>
            </div>
          </div>

          {/* Search Trigger Bar */}
          <div className="flex-1 max-w-md mx-6 hidden md:block">
            <div 
              onClick={() => setIsSearchModalOpen(true)}
              className="relative w-full cursor-pointer"
            >
              <input 
                type="text" 
                readOnly 
                placeholder="Cari produk lokal unggulan..." 
                className="w-full bg-slate-50 border-none rounded-full py-2.5 px-5 text-sm text-slate-900 placeholder:text-slate-400 focus:ring-1 focus:ring-slate-200 outline-none cursor-pointer"
              />
              <Search className="w-4 h-4 absolute right-4 top-3 text-slate-400" />
            </div>
          </div>

          {/* Actions & User Menu */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Mobile Search Button */}
            <button 
              onClick={() => setIsSearchModalOpen(true)}
              className="md:hidden p-2 text-slate-600 hover:bg-slate-50 rounded-full"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Admin Switcher Button (if admin role) */}
            {isAdminRole && !currentView.startsWith('admin-') && (
              <button
                onClick={() => setView('admin-dashboard')}
                className="hidden sm:flex items-center gap-1.5 bg-slate-900 text-white hover:bg-slate-800 font-medium px-4 py-2 rounded-full text-xs transition-all"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Admin</span>
              </button>
            )}

            {/* Wishlist Button */}
            <button 
              onClick={() => handleNavClick('account')}
              title="Wishlist Favorit"
              className="relative p-2 text-slate-600 hover:bg-slate-50 rounded-full transition-colors"
            >
              <Heart className="w-5 h-5" />
              {wishlistIds.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              )}
            </button>

            {/* Cart Button */}
            <button 
              onClick={() => handleNavClick('cart')}
              title="Keranjang Belanja"
              className="relative p-2 text-slate-600 hover:bg-slate-50 rounded-full transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartQty > 0 && (
                <span className="absolute top-1 right-1 bg-slate-900 text-white text-[8px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                  {totalCartQty}
                </span>
              )}
            </button>

            <div className="h-6 w-[1px] bg-slate-100 mx-1 hidden sm:block"></div>

            {/* User Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2 p-1 pl-2 rounded-full hover:bg-slate-50 transition-colors border border-slate-200"
              >
                <img 
                  src={currentUser.avatar} 
                  alt={currentUser.fullname} 
                  className="w-7 h-7 rounded-full object-cover"
                />
                <div className="hidden lg:block text-left">
                  <p className="text-xs font-semibold text-slate-800 leading-tight truncate max-w-[100px]">
                    {currentUser.fullname.split(' ')[0]}
                  </p>
                </div>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Box */}
              {isUserMenuOpen && (
                <div 
                  className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  <div className="px-4 py-2 border-b border-slate-100 mb-2">
                    <p className="text-xs text-slate-400 font-medium">Aktif Sebagai:</p>
                    <p className="text-sm font-bold text-slate-900 truncate">{currentUser.fullname}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 bg-slate-100 text-slate-800 rounded text-[10px] font-bold uppercase tracking-wider">
                      Role: {currentUser.role.toUpperCase()}
                    </span>
                  </div>

                  {isAdminRole && (
                    <button
                      onClick={() => setView('admin-dashboard')}
                      className="w-full text-left px-4 py-2.5 text-sm font-medium text-slate-900 hover:bg-slate-50 flex items-center gap-2.5 transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4 text-slate-700" />
                      Buka Dashboard Admin
                    </button>
                  )}

                  <button
                    onClick={() => setView('account')}
                    className="w-full text-left px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 flex items-center gap-2.5 transition-colors"
                  >
                    <UserIcon className="w-4 h-4 text-slate-600" />
                    Profil & Riwayat Pesanan
                  </button>

                  <div className="border-t border-slate-100 my-2 pt-2 px-4">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                      <ShieldAlert className="w-3.5 h-3.5 text-indigo-500" />
                      Ganti Role / User Simulation:
                    </p>
                    <div className="space-y-1">
                      {allUsers.map((usr) => (
                        <button
                          key={usr.id}
                          onClick={() => {
                            setCurrentUser(usr);
                            if (usr.role !== 'super_admin' && usr.role !== 'admin' && usr.role !== 'staff') {
                              if (currentView.startsWith('admin-')) setView('home');
                            }
                          }}
                          className={`w-full text-left px-2.5 py-1.5 rounded-xl text-xs font-medium flex items-center justify-between transition-colors ${
                            currentUser.id === usr.id 
                              ? 'bg-slate-900 text-white font-bold' 
                              : 'hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          <span className="truncate">{usr.fullname.split(' (')[0]}</span>
                          <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase ${
                            currentUser.id === usr.id ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
                          }`}>
                            {usr.role.replace('_', ' ')}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-slate-100 mt-2 pt-1">
                    <button
                      onClick={() => setView('home')}
                      className="w-full text-left px-4 py-2 text-xs font-medium text-slate-500 hover:text-red-600 flex items-center gap-2 transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Keluar / Reset Sesi
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-600 hover:bg-slate-50 rounded-full"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Category Navigation Bar (Desktop) */}
      <nav className="hidden md:block bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center md:justify-start space-x-2 overflow-x-auto py-3 text-sm font-medium text-slate-600 no-scrollbar">
            <button
              onClick={() => handleNavClick('home')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                currentView === 'home' && !selectedCategorySlug
                  ? 'bg-slate-900 text-white font-bold' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Beranda
            </button>
            <button
              onClick={() => handleNavClick('catalog', null)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                currentView === 'catalog' && !selectedCategorySlug
                  ? 'bg-slate-900 text-white font-bold' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Semua Produk
            </button>
            {useStore().categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => handleNavClick('catalog', cat.slug)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all shrink-0 ${
                  currentView === 'catalog' && selectedCategorySlug === cat.slug
                    ? 'bg-slate-900 text-white font-bold' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {cat.name}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('blog')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                currentView === 'blog' || currentView === 'blog-detail'
                  ? 'bg-slate-900 text-white font-bold' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Blog UMKM
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 p-4 space-y-3 animate-in slide-in-from-top duration-200 shadow-xl">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleNavClick('home')}
              className="p-3 bg-slate-50 hover:bg-slate-100 rounded-xl font-medium text-sm text-left flex items-center gap-2 text-slate-800"
            >
              Beranda
            </button>
            <button
              onClick={() => handleNavClick('catalog', null)}
              className="p-3 bg-slate-50 hover:bg-slate-100 rounded-xl font-medium text-sm text-left flex items-center gap-2 text-slate-800"
            >
              Semua Produk
            </button>
          </div>

          <div className="border-t border-slate-100 pt-3">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Kategori UMKM</p>
            <div className="grid grid-cols-2 gap-2">
              {useStore().categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => handleNavClick('catalog', cat.slug)}
                  className="p-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-slate-900 rounded-xl text-xs font-medium text-left truncate"
                >
                  • {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-100 pt-3 flex flex-col gap-2">
            <button
              onClick={() => handleNavClick('blog')}
              className="w-full p-3 bg-slate-50 hover:bg-slate-100 rounded-xl font-medium text-sm text-left text-slate-800"
            >
              Blog & Edukasi UMKM
            </button>
            {isAdminRole && (
              <button
                onClick={() => handleNavClick('admin-dashboard')}
                className="w-full p-3 bg-slate-900 text-white rounded-xl font-bold text-sm text-center flex items-center justify-center gap-2 shadow-md"
              >
                <LayoutDashboard className="w-4 h-4" />
                Buka Dashboard Admin
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
