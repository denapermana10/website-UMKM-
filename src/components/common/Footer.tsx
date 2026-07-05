import React from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  Store, MapPin, Phone, Mail, Clock, ShieldCheck, 
  Truck, CreditCard, Heart, Instagram, Facebook, Award 
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { settings, setView, setSelectedCategorySlug, categories } = useStore();

  const handleLink = (view: any, catSlug: string | null = null) => {
    setSelectedCategorySlug(catSlug);
    setView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white text-slate-600 pt-16 pb-12 border-t border-slate-100 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Perks Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 border-b border-slate-100 mb-12">
          <div className="flex items-center gap-4 bg-slate-50/60 p-6 rounded-2xl border border-slate-100">
            <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-base">Pengiriman Cepat & Resi Otomatis</h4>
              <p className="text-xs text-slate-500 mt-0.5">Integrasi RajaOngkir & Biteship (JNE, J&T, SiCepat, dll).</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-slate-50/60 p-6 rounded-2xl border border-slate-100">
            <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-sm">
              <CreditCard className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-base">Pembayaran Aman 100%</h4>
              <p className="text-xs text-slate-500 mt-0.5">Dukung QRIS, VA Bank, E-Wallet, Kartu Kredit, & COD.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-slate-50/60 p-6 rounded-2xl border border-slate-100">
            <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-base">Jaminan Kualitas 100% Lokal</h4>
              <p className="text-xs text-slate-500 mt-0.5">Langsung dari pengrajin & UMKM terpilih bersertifikasi.</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12">
          
          {/* Col 1 & 2: Store Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold tracking-tighter text-slate-900 flex items-center">
                <span>{settings.store_name}</span>
                <span className="text-slate-400 font-light ml-1">STORE</span>
              </div>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed max-w-sm">
              {settings.description}
            </p>
            <div className="space-y-2 pt-2 text-sm text-slate-600">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                <span>{settings.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <span>WhatsApp: +{settings.whatsapp}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span>Email: {settings.email}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{settings.operational_hours}</span>
              </p>
            </div>
          </div>

          {/* Col 3: Categories */}
          <div>
            <h4 className="text-slate-900 font-bold text-xs uppercase tracking-widest mb-4 border-l-2 border-slate-900 pl-2">
              Kategori UMKM
            </h4>
            <ul className="space-y-2.5 text-sm">
              {categories.map(cat => (
                <li key={cat.id}>
                  <button 
                    onClick={() => handleLink('catalog', cat.slug)}
                    className="text-slate-500 hover:text-slate-900 transition-colors"
                  >
                    • {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Quick Links */}
          <div>
            <h4 className="text-slate-900 font-bold text-xs uppercase tracking-widest mb-4 border-l-2 border-slate-900 pl-2">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><button onClick={() => handleLink('home')} className="text-slate-500 hover:text-slate-900">Beranda Utama</button></li>
              <li><button onClick={() => handleLink('catalog')} className="text-slate-500 hover:text-slate-900">Katalog Produk</button></li>
              <li><button onClick={() => handleLink('blog')} className="text-slate-500 hover:text-slate-900">Blog Edukasi UMKM</button></li>
              <li><button onClick={() => handleLink('cart')} className="text-slate-500 hover:text-slate-900">Keranjang Belanja</button></li>
              <li><button onClick={() => handleLink('account')} className="text-slate-500 hover:text-slate-900">Cek Lacak Pesanan</button></li>
            </ul>
          </div>

          {/* Col 5: Newsletter & Social */}
          <div>
            <h4 className="text-slate-900 font-bold text-xs uppercase tracking-widest mb-4 border-l-2 border-slate-900 pl-2">
              Ikuti Kami
            </h4>
            <p className="text-xs text-slate-500 mb-4">
              Dapatkan info promo spesial dan produk pengrajin terbaru setiap minggunya.
            </p>
            <div className="flex gap-2">
              <a 
                href={settings.social_media.instagram} 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-900 flex items-center justify-center text-slate-700 hover:text-white transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href={settings.social_media.facebook} 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-900 flex items-center justify-center text-slate-700 hover:text-white transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>

            <div className="mt-6">
              <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Metode Pembayaran:</h5>
              <div className="flex flex-wrap gap-1.5">
                {['Midtrans', 'Xendit', 'QRIS', 'BCA', 'Mandiri', 'GoPay', 'OVO', 'COD'].map(m => (
                  <span key={m} className="px-2 py-1 bg-slate-50 text-[10px] rounded font-mono text-slate-600 border border-slate-200">
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Kurir Pengiriman:</h5>
              <div className="flex flex-wrap gap-1.5">
                {['JNE', 'J&T', 'SiCepat', 'Ninja', 'POS', 'Anteraja'].map(c => (
                  <span key={c} className="px-2 py-1 bg-slate-50 text-[10px] rounded font-mono text-slate-600 border border-slate-200">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} {settings.store_name}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Powered by</span>
            <strong className="text-slate-700">Next.js 15 + Supabase + Tailwind + shadcn/ui</strong>
            <span>• Built with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" />
            <span>for Indonesia</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
