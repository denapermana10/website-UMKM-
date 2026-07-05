import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Product, Category, Brand, Banner, Voucher, BlogArticle, 
  Review, Order, User, StoreSettings, CartItem, ViewMode, OrderPaymentStatus 
} from '../types';
import { 
  INITIAL_PRODUCTS, INITIAL_CATEGORIES, INITIAL_BRANDS, INITIAL_BANNERS, 
  INITIAL_VOUCHERS, INITIAL_REVIEWS, INITIAL_BLOGS, INITIAL_USERS, 
  INITIAL_ORDERS, INITIAL_STORE_SETTINGS 
} from '../data/mockData';

interface StoreContextType {
  // Navigation & Views
  currentView: ViewMode;
  view: ViewMode;
  setView: (view: ViewMode) => void;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
  selectedOrderId: string | null;
  setSelectedOrderId: (id: string | null) => void;
  selectedBlogId: string | null;
  setSelectedBlogId: (id: string | null) => void;
  
  // Search & Filters
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategorySlug: string | null;
  setSelectedCategorySlug: (slug: string | null) => void;
  isSearchModalOpen: boolean;
  setIsSearchModalOpen: (open: boolean) => void;
  
  // Auth & Roles
  currentUser: User;
  setCurrentUser: (user: User) => void;
  allUsers: User[];
  users: User[];
  updateUserRole: (userId: string, newRole: any) => void;
  
  // Data State
  products: Product[];
  addProduct: (product: Omit<Product, 'id' | 'created_at' | 'sold_count'>) => void;
  updateProduct: (id: string, updated: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  
  categories: Category[];
  addCategory: (cat: Omit<Category, 'id'>) => void;
  updateCategory: (id: string, updated: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  
  brands: Brand[];
  addBrand: (brand: Omit<Brand, 'id'>) => void;
  updateBrand: (id: string, updated: Partial<Brand>) => void;
  deleteBrand: (id: string) => void;
  
  banners: Banner[];
  addBanner: (banner: Omit<Banner, 'id'>) => void;
  updateBanner: (id: string, updated: Partial<Banner>) => void;
  deleteBanner: (id: string) => void;
  
  vouchers: Voucher[];
  addVoucher: (voucher: Omit<Voucher, 'id'>) => void;
  deleteVoucher: (id: string) => void;
  removeVoucherAdmin: (id: string) => void;
  toggleVoucherStatus: (id: string) => void;
  
  reviews: Review[];
  addReview: (review: Omit<Review, 'id' | 'created_at' | 'status'>) => void;
  approveReview: (id: string) => void;
  rejectReview: (id: string) => void;
  replyReview: (id: string, reply: string) => void;
  
  blogs: BlogArticle[];
  addBlog: (blog: Omit<BlogArticle, 'id' | 'created_at' | 'views'>) => void;
  deleteBlog: (id: string) => void;
  
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'invoice_number' | 'created_at'>) => Order;
  updateOrderStatus: (orderId: string, status: OrderPaymentStatus) => void;
  updateOrderResi: (orderId: string, resi: string) => void;
  
  settings: StoreSettings;
  updateSettings: (updated: Partial<StoreSettings>) => void;
  
  // Cart & Wishlist
  cart: CartItem[];
  addToCart: (product: Product, qty: number, color?: string, size?: string, note?: string) => void;
  updateCartQty: (cartItemId: string, newQty: number) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  appliedVoucher: Voucher | null;
  applyVoucher: (code: string) => { success: boolean; message: string };
  removeVoucher: () => void;
  
  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
  
  // Notification Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentView, setView] = useState<ViewMode>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string | null>(null);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load state from localStorage or fallback to initial mock data
  const [currentUser, setCurrentUser] = useState<User>(() => {
    const saved = localStorage.getItem('umkm_current_user');
    return saved ? JSON.parse(saved) : INITIAL_USERS[0];
  });
  const [allUsers, setAllUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('umkm_all_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('umkm_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('umkm_categories');
    return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
  });

  const [brands, setBrands] = useState<Brand[]>(() => {
    const saved = localStorage.getItem('umkm_brands');
    return saved ? JSON.parse(saved) : INITIAL_BRANDS;
  });

  const [banners, setBanners] = useState<Banner[]>(() => {
    const saved = localStorage.getItem('umkm_banners');
    return saved ? JSON.parse(saved) : INITIAL_BANNERS;
  });

  const [vouchers, setVouchers] = useState<Voucher[]>(() => {
    const saved = localStorage.getItem('umkm_vouchers');
    return saved ? JSON.parse(saved) : INITIAL_VOUCHERS;
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('umkm_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  const [blogs, setBlogs] = useState<BlogArticle[]>(() => {
    const saved = localStorage.getItem('umkm_blogs');
    return saved ? JSON.parse(saved) : INITIAL_BLOGS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('umkm_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [settings, setSettings] = useState<StoreSettings>(() => {
    const saved = localStorage.getItem('umkm_settings');
    return saved ? JSON.parse(saved) : INITIAL_STORE_SETTINGS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('umkm_cart');
    return saved ? JSON.parse(saved) : [
      { id: 'cart-1', product_id: 'prod-1', product: INITIAL_PRODUCTS[0], qty: 1, selected_size: 'Giling Sedang (V60)' },
      { id: 'cart-2', product_id: 'prod-3', product: INITIAL_PRODUCTS[2], qty: 1, selected_color: 'Natural Tan', selected_size: 'Diameter 20cm (Standard)' }
    ];
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('umkm_wishlist');
    return saved ? JSON.parse(saved) : ['prod-2', 'prod-6'];
  });

  const [appliedVoucher, setAppliedVoucher] = useState<Voucher | null>(null);

  // Persistence effects
  useEffect(() => { localStorage.setItem('umkm_current_user', JSON.stringify(currentUser)); }, [currentUser]);
  useEffect(() => { localStorage.setItem('umkm_all_users', JSON.stringify(allUsers)); }, [allUsers]);
  useEffect(() => { localStorage.setItem('umkm_products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('umkm_categories', JSON.stringify(categories)); }, [categories]);
  useEffect(() => { localStorage.setItem('umkm_brands', JSON.stringify(brands)); }, [brands]);
  useEffect(() => { localStorage.setItem('umkm_banners', JSON.stringify(banners)); }, [banners]);
  useEffect(() => { localStorage.setItem('umkm_vouchers', JSON.stringify(vouchers)); }, [vouchers]);
  useEffect(() => { localStorage.setItem('umkm_reviews', JSON.stringify(reviews)); }, [reviews]);
  useEffect(() => { localStorage.setItem('umkm_blogs', JSON.stringify(blogs)); }, [blogs]);
  useEffect(() => { localStorage.setItem('umkm_orders', JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem('umkm_settings', JSON.stringify(settings)); }, [settings]);
  useEffect(() => { localStorage.setItem('umkm_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('umkm_wishlist', JSON.stringify(wishlistIds)); }, [wishlistIds]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => { setToastMessage(null); }, 3500);
  };

  const updateUserRole = (userId: string, newRole: any) => {
    setAllUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
    if (currentUser.id === userId) {
      setCurrentUser(prev => ({ ...prev, role: newRole }));
    }
  };

  // Product Actions
  const addProduct = (newProdData: Omit<Product, 'id' | 'created_at' | 'sold_count'>) => {
    const newProd: Product = {
      ...newProdData,
      id: `prod-${Date.now()}`,
      created_at: new Date().toISOString(),
      sold_count: 0
    };
    setProducts(prev => [newProd, ...prev]);
    showToast(`✅ Produk "${newProd.name.substring(0, 30)}..." berhasil ditambahkan!`);
  };

  const updateProduct = (id: string, updated: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updated } : p));
    showToast('✏️ Data produk berhasil diperbarui');
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    showToast('🗑️ Produk berhasil dihapus');
  };

  // Category Actions
  const addCategory = (catData: Omit<Category, 'id'>) => {
    const newCat: Category = { ...catData, id: `cat-${Date.now()}` };
    setCategories(prev => [...prev, newCat]);
    showToast(`📁 Kategori "${newCat.name}" ditambahkan`);
  };

  const updateCategory = (id: string, updated: Partial<Category>) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, ...updated } : c));
    showToast('✏️ Kategori diperbarui');
  };

  const deleteCategory = (id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id));
    showToast('🗑️ Kategori dihapus');
  };

  // Brand Actions
  const addBrand = (brandData: Omit<Brand, 'id'>) => {
    const newBrand: Brand = { ...brandData, id: `br-${Date.now()}` };
    setBrands(prev => [...prev, newBrand]);
    showToast(`🏷️ Brand "${newBrand.name}" ditambahkan`);
  };

  const updateBrand = (id: string, updated: Partial<Brand>) => {
    setBrands(prev => prev.map(b => b.id === id ? { ...b, ...updated } : b));
    showToast('🏷️ Brand diperbarui');
  };

  const deleteBrand = (id: string) => {
    setBrands(prev => prev.filter(b => b.id !== id));
    showToast('🗑️ Brand dihapus');
  };

  // Banner Actions
  const addBanner = (bannerData: Omit<Banner, 'id'>) => {
    const newBanner: Banner = { ...bannerData, id: `ban-${Date.now()}` };
    setBanners(prev => [newBanner, ...prev]);
    showToast('🖼️ Banner promosi berhasil ditambahkan');
  };

  const updateBanner = (id: string, updated: Partial<Banner>) => {
    setBanners(prev => prev.map(b => b.id === id ? { ...b, ...updated } : b));
    showToast('✏️ Banner diperbarui');
  };

  const deleteBanner = (id: string) => {
    setBanners(prev => prev.filter(b => b.id !== id));
    showToast('🗑️ Banner dihapus');
  };

  // Voucher Actions
  const addVoucher = (voucherData: Omit<Voucher, 'id'>) => {
    const newVoucher: Voucher = { ...voucherData, id: `vou-${Date.now()}` };
    setVouchers(prev => [newVoucher, ...prev]);
    showToast(`🎟️ Voucher "${newVoucher.code}" berhasil dibuat`);
  };

  const deleteVoucher = (id: string) => {
    setVouchers(prev => prev.filter(v => v.id !== id));
    showToast('🗑️ Voucher dihapus');
  };

  const toggleVoucherStatus = (id: string) => {
    setVouchers(prev => prev.map(v => v.id === id ? { ...v, active: !v.active } : v));
    showToast('🔄 Status voucher diperbarui');
  };

  // Review Actions
  const addReview = (revData: Omit<Review, 'id' | 'created_at' | 'status'>) => {
    const newRev: Review = {
      ...revData,
      id: `rev-${Date.now()}`,
      created_at: new Date().toISOString(),
      status: 'pending'
    };
    setReviews(prev => [newRev, ...prev]);
    showToast('📝 Ulasan Anda dikirim dan menunggu persetujuan admin');
  };

  const approveReview = (id: string) => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, status: 'approved' } : r));
    showToast('✅ Ulasan disetujui');
  };

  const rejectReview = (id: string) => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, status: 'rejected' } : r));
    showToast('❌ Ulasan ditolak');
  };

  const replyReview = (id: string, reply: string) => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, admin_reply: reply, reply_at: new Date().toISOString() } : r));
    showToast('💬 Balasan terkirim ke customer');
  };

  // Blog Actions
  const addBlog = (blogData: Omit<BlogArticle, 'id' | 'created_at' | 'views'>) => {
    const newBlog: BlogArticle = {
      ...blogData,
      id: `blog-${Date.now()}`,
      created_at: new Date().toISOString(),
      views: 0
    };
    setBlogs(prev => [newBlog, ...prev]);
    showToast(`📰 Artikel "${newBlog.title.substring(0, 30)}..." berhasil diterbitkan!`);
  };

  const deleteBlog = (id: string) => {
    setBlogs(prev => prev.filter(b => b.id !== id));
    showToast('🗑️ Artikel dihapus');
  };

  // Order Actions
  const addOrder = (orderData: Omit<Order, 'id' | 'invoice_number' | 'created_at'>): Order => {
    const timestamp = Date.now();
    const invNum = `INV/${new Date().getFullYear()}${(new Date().getMonth() + 1).toString().padStart(2, '0')}/UMKM/${timestamp.toString().slice(-4)}`;
    const newOrder: Order = {
      ...orderData,
      id: `ord-${timestamp}`,
      invoice_number: invNum,
      created_at: new Date().toISOString()
    };
    setOrders(prev => [newOrder, ...prev]);
    showToast(`🛍️ Pesanan berhasil dibuat! Invoice: ${invNum}`);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderPaymentStatus) => {
    setOrders(prev => prev.map(o => {
      if (o.id !== orderId) return o;
      
      const updatedTimeline = [...o.tracking_timeline];
      const statusTitleMap: Record<OrderPaymentStatus, string> = {
        'menunggu_pembayaran': 'Menunggu Pembayaran',
        'dibayar': 'Pembayaran Diterima & Diverifikasi',
        'diproses': 'Pesanan Diproses & Dikemas Admin',
        'dikirim': 'Pesanan Dalam Pengiriman Kurir',
        'selesai': 'Pesanan Selesai Diterima Pembeli',
        'dibatalkan': 'Pesanan Dibatalkan'
      };
      
      updatedTimeline.push({
        status,
        title: statusTitleMap[status] || status,
        description: `Status pesanan diupdate menjadi ${status.replace('_', ' ')} pada ${new Date().toLocaleTimeString('id-ID')}`,
        timestamp: new Date().toISOString(),
        completed: true
      });
      
      return {
        ...o,
        payment_status: status,
        tracking_timeline: updatedTimeline
      };
    }));
    showToast(`📦 Status pesanan diperbarui menjadi: ${status.replace('_', ' ')}`);
  };

  const updateOrderResi = (orderId: string, resi: string) => {
    setOrders(prev => prev.map(o => {
      if (o.id !== orderId) return o;
      const updatedTimeline = [...o.tracking_timeline];
      updatedTimeline.push({
        status: 'dikirim' as OrderPaymentStatus,
        title: 'Pesanan Dalam Pengiriman Kurir',
        description: `Nomor resi diinput: ${resi}`,
        timestamp: new Date().toISOString(),
        completed: true
      });
      return {
        ...o,
        resi_number: resi,
        payment_status: 'dikirim' as OrderPaymentStatus,
        tracking_timeline: updatedTimeline
      };
    }));
  };

  const updateSettings = (updated: Partial<StoreSettings>) => {
    setSettings(prev => ({ ...prev, ...updated }));
    showToast('⚙️ Pengaturan website berhasil disimpan!');
  };

  // Cart Actions
  const addToCart = (product: Product, qty: number, color?: string, size?: string, note?: string) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(item => 
        item.product_id === product.id && 
        item.selected_color === color && 
        item.selected_size === size
      );
      if (existingIndex > -1) {
        const copy = [...prev];
        copy[existingIndex].qty += qty;
        if (note) copy[existingIndex].buyer_note = note;
        return copy;
      }
      return [...prev, {
        id: `cart-${Date.now()}`,
        product_id: product.id,
        product,
        qty,
        selected_color: color,
        selected_size: size,
        buyer_note: note
      }];
    });
    showToast(`🛒 ${qty}x "${product.name.substring(0, 25)}..." masuk keranjang!`);
  };

  const updateCartQty = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart(prev => prev.map(item => item.id === cartItemId ? { ...item, qty: newQty } : item));
  };

  const removeFromCart = (cartItemId: string) => {
    setCart(prev => prev.filter(item => item.id !== cartItemId));
    showToast('🗑️ Produk dihapus dari keranjang');
  };

  const clearCart = () => {
    setCart([]);
    setAppliedVoucher(null);
  };

  const applyVoucher = (code: string) => {
    const found = vouchers.find(v => v.code.toUpperCase() === code.toUpperCase() && v.active);
    if (!found) {
      return { success: false, message: 'Kode voucher tidak valid atau sudah kadaluarsa.' };
    }
    
    // Check min spend
    const subtotal = cart.reduce((acc, item) => {
      const price = item.product.discount_price || item.product.price;
      return acc + (price * item.qty);
    }, 0);
    
    if (subtotal < found.min_spend) {
      return { 
        success: false, 
        message: `Minimal belanja Rp ${found.min_spend.toLocaleString('id-ID')} untuk menggunakan voucher ini.` 
      };
    }
    
    setAppliedVoucher(found);
    showToast(`🎟️ Voucher "${found.code}" berhasil dipasang!`);
    return { success: true, message: `Voucher "${found.code}" berhasil diterapkan!` };
  };

  const removeVoucher = () => {
    setAppliedVoucher(null);
    showToast('🎟️ Voucher dilepas');
  };

  const toggleWishlist = (productId: string) => {
    setWishlistIds(prev => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('❤️ Dihapus dari Wishlist');
        return prev.filter(id => id !== productId);
      } else {
        showToast('❤️ Ditambahkan ke Wishlist favorit!');
        return [...prev, productId];
      }
    });
  };

  return (
    <StoreContext.Provider value={{
      currentView, view: currentView, setView,
      selectedProductId, setSelectedProductId,
      selectedOrderId, setSelectedOrderId,
      selectedBlogId, setSelectedBlogId,
      searchQuery, setSearchQuery,
      selectedCategorySlug, setSelectedCategorySlug,
      isSearchModalOpen, setIsSearchModalOpen,
      currentUser, setCurrentUser, allUsers, users: allUsers, updateUserRole,
      products, addProduct, updateProduct, deleteProduct,
      categories, addCategory, updateCategory, deleteCategory,
      brands, addBrand, updateBrand, deleteBrand,
      banners, addBanner, updateBanner, deleteBanner,
      vouchers, addVoucher, deleteVoucher, removeVoucherAdmin: deleteVoucher, toggleVoucherStatus,
      reviews, addReview, approveReview, rejectReview, replyReview,
      blogs, addBlog, deleteBlog,
      orders, addOrder, updateOrderStatus, updateOrderResi,
      settings, updateSettings,
      cart, addToCart, updateCartQty, removeFromCart, clearCart,
      appliedVoucher, applyVoucher, removeVoucher,
      wishlistIds, toggleWishlist,
      toastMessage, showToast
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within a StoreProvider');
  return context;
};
