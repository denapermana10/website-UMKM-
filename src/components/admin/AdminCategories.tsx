import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Category, Brand } from '../../types';
import { 
  Plus, Edit3, Trash2, Tag, Award, X, Sparkles, FolderTree, MapPin 
} from 'lucide-react';

export const AdminCategories: React.FC = () => {
  const { 
    categories, brands, products, 
    addCategory, updateCategory, deleteCategory,
    addBrand, updateBrand, deleteBrand, showToast 
  } = useStore();

  const [activeSubTab, setActiveSubTab] = useState<'categories' | 'brands'>('categories');

  // Category Modal State
  const [isCatModalOpen, setIsCatModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState<Category | null>(null);
  const [catName, setCatName] = useState('');
  const [catSlug, setCatSlug] = useState('');
  const [catIcon, setCatIcon] = useState('🛍️');
  const [catDesc, setCatDesc] = useState('');

  // Brand Modal State
  const [isBrandModalOpen, setIsBrandModalOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);
  const [brandName, setBrandName] = useState('');
  const [brandDesc, setBrandDesc] = useState('');

  // Category Handlers
  const handleOpenCatModal = (cat?: Category) => {
    if (cat) {
      setEditingCat(cat);
      setCatName(cat.name);
      setCatSlug(cat.slug);
      setCatIcon(cat.icon);
      setCatDesc(cat.description || '');
    } else {
      setEditingCat(null);
      setCatName('');
      setCatSlug('');
      setCatIcon('🛍️');
      setCatDesc('');
    }
    setIsCatModalOpen(true);
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName.trim() || !catSlug.trim()) {
      showToast('❌ Nama kategori dan slug tidak boleh kosong');
      return;
    }

    if (editingCat) {
      updateCategory(editingCat.id, {
        name: catName,
        slug: catSlug.toLowerCase().replace(/\s+/g, '-'),
        icon: catIcon,
        description: catDesc
      });
      showToast(`✅ Kategori "${catName}" berhasil diperbarui!`);
    } else {
      addCategory({
        name: catName,
        slug: catSlug.toLowerCase().replace(/\s+/g, '-'),
        icon: catIcon,
        description: catDesc
      });
      showToast(`🎉 Kategori baru "${catName}" berhasil ditambahkan!`);
    }
    setIsCatModalOpen(false);
  };

  const handleDeleteCategory = (id: string, name: string) => {
    if (window.confirm(`Hapus kategori "${name}"? Produk yang terkait mungkin kehilangan klasifikasi.`)) {
      deleteCategory(id);
      showToast(`🗑️ Kategori "${name}" telah dihapus.`);
    }
  };

  // Brand Handlers
  const handleOpenBrandModal = (brand?: Brand) => {
    if (brand) {
      setEditingBrand(brand);
      setBrandName(brand.name);
      setBrandDesc(brand.description || '');
    } else {
      setEditingBrand(null);
      setBrandName('');
      setBrandDesc('');
    }
    setIsBrandModalOpen(true);
  };

  const handleSaveBrand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandName.trim()) {
      showToast('❌ Nama brand tidak boleh kosong');
      return;
    }

    if (editingBrand) {
      updateBrand(editingBrand.id, {
        name: brandName,
        description: brandDesc
      });
      showToast(`✅ Brand / Pengrajin "${brandName}" berhasil diperbarui!`);
    } else {
      addBrand({
        name: brandName,
        description: brandDesc
      });
      showToast(`🎉 Brand baru "${brandName}" berhasil ditambahkan!`);
    }
    setIsBrandModalOpen(false);
  };

  const handleDeleteBrand = (id: string, name: string) => {
    if (window.confirm(`Hapus brand "${name}" dari database?`)) {
      deleteBrand(id);
      showToast(`🗑️ Brand "${name}" telah dihapus.`);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Top Bar Switcher */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900 font-sans flex items-center gap-2">
            <FolderTree className="w-6 h-6 text-slate-600" />
            <span>Manajemen Kategori & Brand UMKM</span>
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">Atur klasifikasi produk dan daftarkan kelompok pengrajin nusantara.</p>
        </div>

        <div className="flex items-center gap-2 bg-gray-100 p-1.5 rounded-2xl">
          <button
            onClick={() => setActiveSubTab('categories')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeSubTab === 'categories' ? 'bg-white text-slate-900 shadow-sm' : 'text-gray-500'}`}
          >
            📂 Kategori Produk ({categories.length})
          </button>
          <button
            onClick={() => setActiveSubTab('brands')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeSubTab === 'brands' ? 'bg-white text-slate-900 shadow-sm' : 'text-gray-500'}`}
          >
            🏛️ Brand / Pengrajin ({brands.length})
          </button>
        </div>
      </div>

      {/* Subtab 1: Categories */}
      {activeSubTab === 'categories' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-base font-bold text-gray-800">Daftar Kategori Produk</h3>
            <button
              onClick={() => handleOpenCatModal()}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>+ Tambah Kategori Baru</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((cat) => {
              const prodCount = products.filter(p => p.category_id === cat.id).length;
              return (
                <div key={cat.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:border-slate-300 transition-all flex flex-col justify-between space-y-4 group">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-slate-900 flex items-center justify-center text-2xl shadow-inner">
                        {cat.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-base">{cat.name}</h4>
                        <span className="text-[10px] font-mono text-gray-400 block bg-gray-100 px-2 py-0.5 rounded w-fit mt-0.5">/{cat.slug}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOpenCatModal(cat)}
                        className="p-1.5 text-gray-400 hover:text-slate-900 rounded-lg"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteCategory(cat.id, cat.name)}
                        className="p-1.5 text-gray-400 hover:text-rose-600 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-gray-500 line-clamp-2">{cat.description || 'Tidak ada deskripsi khusus'}</p>

                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-slate-900">
                    <span>Total Produk Terdaftar:</span>
                    <span className="bg-emerald-50 px-2.5 py-1 rounded-full">{prodCount} Produk</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Subtab 2: Brands */}
      {activeSubTab === 'brands' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-base font-bold text-gray-800">Daftar Brand & Pengrajin Nusantara</h3>
            <button
              onClick={() => handleOpenBrandModal()}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>+ Tambah Brand Baru</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {brands.map((br) => {
              const prodCount = products.filter(p => p.brand_id === br.id).length;
              return (
                <div key={br.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:border-slate-300 transition-all flex flex-col justify-between space-y-4 group">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-800 flex items-center justify-center font-black text-lg">
                        {br.name.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-base">{br.name}</h4>
                        <span className="text-[11px] text-gray-400 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-slate-600" />
                          Mitra Pengrajin Lokal
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOpenBrandModal(br)}
                        className="p-1.5 text-gray-400 hover:text-slate-900 rounded-lg"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteBrand(br.id, br.name)}
                        className="p-1.5 text-gray-400 hover:text-rose-600 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-gray-500 line-clamp-2">{br.description || 'Mitra binaan UMKM asli pengrajin nusantara berkualitas.'}</p>

                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-teal-800">
                    <span>Produk Binaan:</span>
                    <span className="bg-teal-50 px-2.5 py-1 rounded-full">{prodCount} Produk</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Category Modal */}
      {isCatModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 sm:p-8 space-y-5 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="font-bold text-gray-900 text-lg">
                {editingCat ? `Edit Kategori "${editingCat.name}"` : 'Tambah Kategori Produk'}
              </h3>
              <button onClick={() => setIsCatModalOpen(false)} className="p-1 text-gray-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Nama Kategori *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Kuliner & Snack"
                  value={catName}
                  onChange={e => {
                    setCatName(e.target.value);
                    if (!editingCat) {
                      setCatSlug(e.target.value.toLowerCase().replace(/\s+/g, '-'));
                    }
                  }}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus:border-slate-500"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-1">
                  <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Icon Emoji</label>
                  <input
                    type="text"
                    required
                    value={catIcon}
                    onChange={e => setCatIcon(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-center text-xl text-gray-900 focus:outline-none"
                  />
                </div>
                <div className="col-span-2">
                  <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Slug URL *</label>
                  <input
                    type="text"
                    required
                    placeholder="kuliner-snack"
                    value={catSlug}
                    onChange={e => setCatSlug(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-mono text-gray-900 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Deskripsi Singkat</label>
                <textarea
                  rows={2}
                  placeholder="Koleksi oleh-oleh khas daerah..."
                  value={catDesc}
                  onChange={e => setCatDesc(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3.5 text-sm text-gray-900 focus:outline-none"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-gray-100">
                <button type="button" onClick={() => setIsCatModalOpen(false)} className="px-5 py-2 bg-gray-100 text-gray-700 font-bold rounded-xl">Batal</button>
                <button type="submit" className="px-5 py-2 bg-slate-900 text-white font-bold rounded-xl shadow-md">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Brand Modal */}
      {isBrandModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 sm:p-8 space-y-5 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="font-bold text-gray-900 text-lg">
                {editingBrand ? `Edit Brand "${editingBrand.name}"` : 'Tambah Brand / Pengrajin Baru'}
              </h3>
              <button onClick={() => setIsBrandModalOpen(false)} className="p-1 text-gray-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveBrand} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Nama Brand / Kelompok Pengrajin *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Batik Pekalongan Asli"
                  value={brandName}
                  onChange={e => setBrandName(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus:border-slate-500"
                />
              </div>

              <div>
                <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Deskripsi & Profil Pengrajin</label>
                <textarea
                  rows={3}
                  placeholder="Jelaskan asal daerah dan spesialisasi kerajinan tangan..."
                  value={brandDesc}
                  onChange={e => setBrandDesc(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3.5 text-sm text-gray-900 focus:outline-none"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-gray-100">
                <button type="button" onClick={() => setIsBrandModalOpen(false)} className="px-5 py-2 bg-gray-100 text-gray-700 font-bold rounded-xl">Batal</button>
                <button type="submit" className="px-5 py-2 bg-slate-900 text-white font-bold rounded-xl shadow-md">Simpan Brand</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
