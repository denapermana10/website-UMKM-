import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  Settings as SettingsIcon, Users, Store, Phone, Mail, 
  MapPin, ShieldCheck, Check, AlertCircle, RefreshCw, MessageSquare 
} from 'lucide-react';

export const AdminSettings: React.FC = () => {
  const { settings, updateSettings, users, updateUserRole, currentUser, showToast } = useStore();

  const [activeSubTab, setActiveSubTab] = useState<'store' | 'users'>('store');

  // Store form
  const [storeName, setStoreName] = useState(settings.store_name);
  const [slogan, setSlogan] = useState(settings.slogan);
  const [phone, setPhone] = useState(settings.phone);
  const [whatsapp, setWhatsapp] = useState(settings.whatsapp);
  const [email, setEmail] = useState(settings.email);
  const [address, setAddress] = useState(settings.address);
  const [announcement, setAnnouncement] = useState(settings.announcement || '');

  const handleSaveStoreSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      store_name: storeName,
      slogan,
      phone,
      whatsapp: whatsapp.replace(/[^0-9]/g, ''),
      email,
      address,
      announcement
    });
    showToast('⚙️ Pengaturan profil dan konfigurasi toko berhasil diperbarui!');
  };

  const handleRoleChange = (userId: string, newRole: any, userName: string) => {
    if (userId === currentUser.id) {
      showToast('❌ Anda tidak dapat mengubah hak akses untuk akun Anda sendiri saat aktif');
      return;
    }
    if (window.confirm(`Ubah hak akses pengguna "${userName}" menjadi ${newRole.toUpperCase()}?`)) {
      updateUserRole(userId, newRole);
      showToast(`✅ Peran "${userName}" berhasil diubah menjadi ${newRole}.`);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Top Bar Switcher */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900 font-sans flex items-center gap-2">
            <SettingsIcon className="w-6 h-6 text-slate-600" />
            <span>Konfigurasi & Pengaturan Sistem UMKM</span>
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">Atur profil toko online, nomor WhatsApp integrasi pesan, dan hak akses staf admin.</p>
        </div>

        <div className="flex items-center gap-2 bg-gray-100 p-1.5 rounded-2xl">
          <button
            onClick={() => setActiveSubTab('store')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeSubTab === 'store' ? 'bg-white text-slate-900 shadow-sm' : 'text-gray-500'}`}
          >
            🏪 Profil & WhatsApp Toko
          </button>
          <button
            onClick={() => setActiveSubTab('users')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeSubTab === 'users' ? 'bg-white text-slate-900 shadow-sm' : 'text-gray-500'}`}
          >
            👥 Manajemen Staf & Pelanggan ({users.length})
          </button>
        </div>
      </div>

      {/* Subtab 1: Store Settings */}
      {activeSubTab === 'store' && (
        <form onSubmit={handleSaveStoreSettings} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6 max-w-4xl">
          <h3 className="text-lg font-bold text-gray-900 pb-4 border-b border-gray-100 flex items-center gap-2">
            <Store className="w-5 h-5 text-slate-600" />
            <span>Identitas & Kontak Resmi Toko Online</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
            <div>
              <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1.5">Nama Toko *</label>
              <input
                type="text"
                required
                value={storeName}
                onChange={e => setStoreName(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-bold text-gray-900 focus:outline-none focus:border-slate-500"
              />
            </div>

            <div>
              <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1.5">Slogan / Tagline *</label>
              <input
                type="text"
                required
                value={slogan}
                onChange={e => setSlogan(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus:border-slate-500"
              />
            </div>

            <div>
              <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1.5">Nomor WhatsApp CS (Tanpa +, Cth: 6281234567890) *</label>
              <input
                type="text"
                required
                value={whatsapp}
                onChange={e => setWhatsapp(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-mono font-bold text-slate-900 focus:outline-none focus:border-slate-500"
              />
              <span className="text-[10px] text-gray-400 mt-1 block">💡 Dipakai untuk tombol Chat WA admin di halaman detail produk</span>
            </div>

            <div>
              <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1.5">Telepon Kantor</label>
              <input
                type="text"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="text-xs">
            <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1.5">Email Resmi Toko</label>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none"
            />
          </div>

          <div className="text-xs">
            <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1.5">Alamat Lengkap Showroom / Gudang Utama</label>
            <textarea
              rows={2}
              value={address}
              onChange={e => setAddress(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3.5 text-sm font-medium text-gray-900 focus:outline-none"
            />
          </div>

          <div className="text-xs">
            <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1.5 flex items-center gap-1.5 text-amber-800">
              <MessageSquare className="w-4 h-4 text-amber-600" />
              <span>Teks Banner Pengumuman Atas (Top Announcement Bar)</span>
            </label>
            <input
              type="text"
              placeholder="Contoh: 🔥 Diskon Hari UMKM Nasional 50% hingga akhir bulan!"
              value={announcement}
              onChange={e => setAnnouncement(e.target.value)}
              className="w-full bg-amber-50/50 border border-amber-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-gray-800 focus:outline-none"
            />
          </div>

          <div className="pt-4 border-t border-gray-100 flex justify-end">
            <button
              type="submit"
              className="px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl text-xs shadow-lg transition-colors"
            >
              Simpan Konfigurasi Toko
            </button>
          </div>
        </form>
      )}

      {/* Subtab 2: User Management */}
      {activeSubTab === 'users' && (
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-gray-100">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Daftar Pengguna & Hak Akses</h3>
              <p className="text-xs text-gray-500">Kelola peran pengguna sebagai Customer, Admin Toko, atau Super Admin.</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  <th className="py-3 px-4">Pengguna</th>
                  <th className="py-3 px-4">Kontak & HP</th>
                  <th className="py-3 px-4 text-center">Peran Saat Ini</th>
                  <th className="py-3 px-4 text-right">Ubah Hak Akses</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs font-medium text-gray-700">
                {users.map((usr) => (
                  <tr key={usr.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img src={usr.avatar} alt="" className="w-10 h-10 rounded-full object-cover shrink-0" />
                        <div>
                          <span className="font-bold text-gray-900 text-sm block">{usr.fullname}</span>
                          <span className="text-[10px] text-gray-400">{usr.email}</span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-mono text-gray-600">{usr.phone}</td>

                    <td className="py-3.5 px-4 text-center">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide ${
                        usr.role === 'super_admin' ? 'bg-amber-100 text-amber-900' : usr.role === 'admin' ? 'bg-purple-100 text-purple-900' : 'bg-emerald-100 text-emerald-900'
                      }`}>
                        {usr.role.replace('_', ' ')}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {usr.role !== 'customer' && (
                          <button
                            onClick={() => handleRoleChange(usr.id, 'customer', usr.fullname)}
                            className="px-2.5 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-[11px] font-bold"
                          >
                            Jadikan Customer
                          </button>
                        )}
                        {usr.role !== 'admin' && (
                          <button
                            onClick={() => handleRoleChange(usr.id, 'admin', usr.fullname)}
                            className="px-2.5 py-1 bg-purple-50 hover:bg-purple-100 text-purple-800 rounded-lg text-[11px] font-bold"
                          >
                            Jadikan Admin
                          </button>
                        )}
                        {usr.role !== 'super_admin' && (
                          <button
                            onClick={() => handleRoleChange(usr.id, 'super_admin', usr.fullname)}
                            className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-900 rounded-lg text-[11px] font-bold"
                          >
                            Jadikan Super Admin
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
