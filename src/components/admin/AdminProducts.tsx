import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Product } from '../../types';
import { 
  Plus, Search, Edit3, Trash2, Eye, Filter, X, Check, 
  AlertCircle, Image as ImageIcon, Sparkles, Tag, DollarSign, Box 
} from 'lucide-react';

export const AdminProducts: React.FC = () => {
  const { 
    products, categories, brands, addProduct, updateProduct, deleteProduct, showToast 
  } = useStore();

  const [search, setSearch] = useState('');
  const [selectedCatId, setSelectedCatId] = useState<string | 'all'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form States
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || '');
  const [brandId, setBrandId] = useState(brands[0]?.id || '');
  const [sku, setSku] = useState('');
  const [barcode, setBarcode] = useState('');
  const [price, setPrice] = useState<number>(0);
  const [discountPrice, setDiscountPrice] = useState<number | undefined>(undefined);
  const [stock, setStock] = useState<number>(10);
  const [weight, setWeight] = useState<number>(300);
  const [description, setDescription] = useState('');
  const [imagesInput, setImagesInput] = useState('');
  const [colorsInput, setColorsInput] = useState('');
  const [sizesInput, setSizesInput] = useState('');
  const [status, setStatus] = useState<'active' | 'archived' | 'draft'>('active');

  const filteredProducts = products.filter(p => {
    if (selectedCatId !== 'all' && p.category_id !== selectedCatId) return false;
    if (search) {
      const q = search.toLowerCase();
      return p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q);
    }
    return true;
  });

  const handleOpenModal = (prod?: Product) => {
    if (prod) {
      setEditingProduct(prod);
      setName(prod.name);
      setCategoryId(prod.category_id);
      setBrandId(prod.brand_id);
      setSku(prod.sku);
      setBarcode(prod.barcode);
      setPrice(prod.price);
      setDiscountPrice(prod.discount_price);
      setStock(prod.stock);
      setWeight(prod.weight);
      setDescription(prod.description);
      setImagesInput(prod.images.join('\n'));
      setColorsInput(prod.variations?.colors?.join(', ') || '');
      setSizesInput(prod.variations?.sizes?.join(', ') || '');
      setStatus(prod.status);
    } else {
      setEditingProduct(null);
      setName('');
      setCategoryId(categories[0]?.id || '');
      setBrandId(brands[0]?.id || '');
      setSku(`SKU-${Date.now().toString().slice(-6)}`);
      setBarcode(`899${Math.floor(1000000000 + Math.random() * 9000000000)}`);
      setPrice(100000);
      setDiscountPrice(undefined);
      setStock(25);
      setWeight(350);
      setDescription('');
      setImagesInput('https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80');
      setColorsInput('Natural, Coklat, Hitam');
      setSizesInput('Standard, XL');
      setStatus('active');
    }
    setIsModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || price <= 0) {
      showToast('❌ Nama produk dan harga tidak boleh kosong');
      return;
    }

    const imgArray = imagesInput.split('\n').map(i => i.trim()).filter(Boolean);
    const colors = colorsInput.split(',').map(c => c.trim()).filter(Boolean);
    const sizes = sizesInput.split(',').map(s => s.trim()).filter(Boolean);

    const productData = {
      name,
      category_id: categoryId,
      brand_id: brandId,
      sku,
      barcode,
      price: Number(price),
      discount_price: discountPrice ? Number(discountPrice) : undefined,
      stock: Number(stock),
      weight: Number(weight),
      description,
      images: imgArray.length > 0 ? imgArray : ['https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80'],
      status,
      variations: { colors, sizes }
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, productData);
      showToast(`✅ Produk "${name}" berhasil diperbarui!`);
    } else {
      addProduct({
        ...productData,
        sold_count: 0,
        rating: 5.0,
        review_count: 1
      } as any);
      showToast(`🎉 Produk baru "${name}" berhasil ditambahkan ke katalog!`);
    }

    setIsModalOpen(false);
  };

  const handleDelete = (id: string, prodName: string) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus produk "${prodName}" dari database?`)) {
      deleteProduct(id);
      showToast(`🗑️ Produk "${prodName}" telah dihapus.`);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Top Header & Search */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900 font-sans flex items-center gap-2">
            <Box className="w-6 h-6 text-slate-600" />
            <span>Manajemen Katalog Produk ({products.length})</span>
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">Kelola stok, harga normal, harga promo diskon, dan spesifikasi UMKM.</p>
        </div>

        <button
          onClick={() => handleOpenModal()}
          className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl text-xs flex items-center gap-2 shadow-md transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ Tambah Produk Baru</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-3xl border border-gray-100 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="w-full sm:w-80 relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Cari nama produk / SKU..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2 text-xs font-medium text-gray-800 focus:outline-none focus:border-slate-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400 font-medium hidden sm:inline">Kategori:</span>
          <select
            value={selectedCatId}
            onChange={e => setSelectedCatId(e.target.value)}
            className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-gray-800 focus:outline-none"
          >
            <option value="all">Semua Kategori</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Product Table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-100 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                <th className="py-3.5 px-4">Produk UMKM</th>
                <th className="py-3.5 px-4">Kategori & Brand</th>
                <th className="py-3.5 px-4">Harga Normal / Promo</th>
                <th className="py-3.5 px-4 text-center">Stok & Berat</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs text-gray-700 font-medium">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-gray-400 italic">Tidak ada produk yang sesuai filter pencarian</td>
                </tr>
              ) : (
                filteredProducts.map((p) => {
                  const cat = categories.find(c => c.id === p.category_id);
                  const br = brands.find(b => b.id === p.brand_id);
                  return (
                    <tr key={p.id} className="hover:bg-gray-50/80 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <img src={p.images[0]} alt="" className="w-12 h-12 rounded-xl object-cover bg-gray-100 shrink-0 shadow-sm" />
                          <div className="min-w-0">
                            <span className="font-mono text-[10px] text-gray-400 block uppercase">SKU: {p.sku}</span>
                            <h4 className="font-bold text-gray-900 text-sm truncate max-w-xs">{p.name}</h4>
                            <span className="text-[10px] text-slate-800 font-semibold">Terjual {p.sold_count}+ pcs | ★ {p.rating}</span>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="font-bold text-gray-800 block">{cat?.name || '-'}</span>
                        <span className="text-[11px] text-gray-400">{br?.name || '-'}</span>
                      </td>

                      <td className="py-3.5 px-4 font-mono font-bold">
                        {p.discount_price ? (
                          <div>
                            <span className="text-slate-900 text-sm block">Rp {p.discount_price.toLocaleString('id-ID')}</span>
                            <span className="text-gray-400 text-[11px] line-through">Rp {p.price.toLocaleString('id-ID')}</span>
                          </div>
                        ) : (
                          <span className="text-gray-900 text-sm">Rp {p.price.toLocaleString('id-ID')}</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${p.stock <= 5 ? 'bg-rose-100 text-rose-800' : 'bg-gray-100 text-gray-800'}`}>
                          {p.stock} pcs
                        </span>
                        <span className="text-[10px] text-gray-400 block mt-1">{p.weight}g</span>
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide ${
                          p.status === 'active' ? 'bg-emerald-100 text-slate-900' : 'bg-gray-200 text-gray-600'
                        }`}>
                          {p.status === 'active' ? 'Aktif (Publish)' : 'Arsip'}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleOpenModal(p)}
                            title="Edit Produk"
                            className="p-2 bg-gray-100 hover:bg-emerald-50 text-gray-700 hover:text-slate-900 rounded-xl transition-colors"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(p.id, p.name)}
                            title="Hapus Produk"
                            className="p-2 bg-gray-100 hover:bg-rose-50 text-gray-700 hover:text-rose-600 rounded-xl transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Add / Edit Product */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto my-8">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <h3 className="text-xl font-extrabold text-gray-900 font-sans">
                {editingProduct ? `Edit Produk "${editingProduct.name}"` : 'Tambah Produk UMKM Baru'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-6 text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Nama Produk UMKM *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Tas Anyaman Bambu Premium"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none focus:border-slate-500"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Kategori Produk</label>
                  <select
                    value={categoryId}
                    onChange={e => setCategoryId(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none"
                  >
                    {categories.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Brand / Pengrajin</label>
                  <select
                    value={brandId}
                    onChange={e => setBrandId(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:outline-none"
                  >
                    {brands.map(b => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Kode SKU</label>
                  <input
                    type="text"
                    value={sku}
                    onChange={e => setSku(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-mono text-gray-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Barcode (EAN-13)</label>
                  <input
                    type="text"
                    value={barcode}
                    onChange={e => setBarcode(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-mono text-gray-900 focus:outline-none"
                  />
                </div>
              </div>

              {/* Harga & Stok */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <div>
                  <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Harga Normal (Rp) *</label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={price}
                    onChange={e => setPrice(Number(e.target.value))}
                    className="w-full bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-bold text-gray-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Harga Diskon (Opsional)</label>
                  <input
                    type="number"
                    placeholder="Kosongkan jika tdk promo"
                    value={discountPrice || ''}
                    onChange={e => setDiscountPrice(e.target.value ? Number(e.target.value) : undefined)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-bold text-rose-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Stok Pcs *</label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={stock}
                    onChange={e => setStock(Number(e.target.value))}
                    className="w-full bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-bold text-gray-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Berat (Gram) *</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={weight}
                    onChange={e => setWeight(Number(e.target.value))}
                    className="w-full bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-bold text-gray-900 focus:outline-none"
                  />
                </div>
              </div>

              {/* Variations */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Pilihan Warna (Pisahkan koma)</label>
                  <input
                    type="text"
                    placeholder="Natural, Coklat, Hitam"
                    value={colorsInput}
                    onChange={e => setColorsInput(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Pilihan Ukuran (Pisahkan koma)</label>
                  <input
                    type="text"
                    placeholder="Standard, XL, XXL"
                    value={sizesInput}
                    onChange={e => setSizesInput(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-900 focus:outline-none"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Deskripsi & Spesifikasi Produk</label>
                <textarea
                  rows={4}
                  placeholder="Jelaskan kualitas bahan, cara perawatan, dan keunggulan produk di sini..."
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3.5 text-sm text-gray-900 focus:outline-none"
                />
              </div>

              {/* Image URLs */}
              <div>
                <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">URL Foto Produk (1 URL per baris)</label>
                <textarea
                  rows={3}
                  value={imagesInput}
                  onChange={e => setImagesInput(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3.5 text-xs font-mono text-gray-800 focus:outline-none"
                />
              </div>

              {/* Status publish */}
              <div>
                <label className="font-bold text-gray-700 uppercase tracking-wider block mb-1">Status Publikasi</label>
                <select
                  value={status}
                  onChange={e => setStatus(e.target.value as any)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-bold text-gray-900 focus:outline-none"
                >
                  <option value="active">🟢 Aktif (Tampilkan di Katalog Pembeli)</option>
                  <option value="archived">🔴 Arsip (Sembunyikan Sementara)</option>
                </select>
              </div>

              <div className="pt-4 border-t border-gray-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl text-xs"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs shadow-md"
                >
                  {editingProduct ? 'Simpan Perubahan' : '+ Simpan Produk Baru'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
