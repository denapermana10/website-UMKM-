export type UserRole = 'super_admin' | 'admin' | 'staff' | 'customer';

export interface User {
  id: string;
  fullname: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar: string;
  created_at: string;
  total_spent?: number;
  orders_count?: number;
}

export interface ProductVariation {
  colors: string[];
  sizes: string[];
}

export interface Product {
  id: string;
  category_id: string;
  brand_id: string;
  name: string;
  slug: string;
  sku: string;
  barcode: string;
  description: string;
  price: number;
  discount_price?: number;
  weight: number; // in grams
  stock: number;
  status: 'active' | 'draft' | 'out_of_stock';
  featured: boolean;
  created_at: string;
  images: string[];
  video_url?: string;
  specs?: Record<string, string>;
  variations?: ProductVariation;
  rating: number;
  review_count: number;
  sold_count: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description?: string;
  banner?: string;
  sort_order: number;
  product_count?: number;
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  description?: string;
  product_count?: number;
}

export interface CartItem {
  id: string;
  product_id: string;
  product: Product;
  qty: number;
  selected_color?: string;
  selected_size?: string;
  buyer_note?: string;
}

export interface ShippingAddress {
  recipient_name: string;
  phone: string;
  province: string;
  city: string;
  district: string; // Kecamatan
  village: string;  // Kelurahan
  postal_code: string;
  address: string;
}

export type OrderPaymentStatus = 'menunggu_pembayaran' | 'dibayar' | 'diproses' | 'dikirim' | 'selesai' | 'dibatalkan';

export interface OrderItem {
  id: string;
  product_id: string;
  product_name: string;
  product_image: string;
  qty: number;
  price: number;
  selected_color?: string;
  selected_size?: string;
}

export interface TrackingStep {
  status: OrderPaymentStatus;
  title: string;
  description: string;
  timestamp: string;
  completed: boolean;
}

export interface Order {
  id: string;
  invoice_number: string;
  user_id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  items: OrderItem[];
  total: number;
  shipping_cost: number;
  discount: number;
  grand_total: number;
  payment_status: OrderPaymentStatus;
  payment_method: string;
  shipping_courier: string;
  shipping_service: string;
  shipping_address: ShippingAddress;
  created_at: string;
  tracking_timeline: TrackingStep[];
  resi_number?: string;
  voucher_code?: string;
}

export interface Review {
  id: string;
  product_id: string;
  user_id: string;
  user_name: string;
  user_avatar: string;
  rating: number;
  review: string;
  created_at: string;
  status: 'approved' | 'pending' | 'rejected';
  admin_reply?: string;
  reply_at?: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
  link: string;
  type: 'slider' | 'promo' | 'popup';
  active: boolean;
  button_text?: string;
}

export interface Voucher {
  id: string;
  code: string;
  type: 'nominal' | 'percentage';
  value: number; // nominal amount or percentage
  min_spend: number;
  max_discount?: number;
  expired_at: string;
  active: boolean;
  description: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  thumbnail: string;
  category: string;
  tags: string[];
  author: string;
  created_at: string;
  views: number;
}

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  type: 'image' | 'video' | 'pdf';
  size_kb: number;
  folder: string;
  uploaded_at: string;
}

export interface StoreSettings {
  logo: string;
  favicon: string;
  store_name: string;
  tagline: string;
  description: string;
  whatsapp: string;
  email: string;
  address: string;
  operational_hours: string;
  social_media: {
    instagram: string;
    facebook: string;
    tiktok: string;
  };
  payment_gateways: {
    midtrans_enabled: boolean;
    midtrans_client_key: string;
    xendit_enabled: boolean;
    xendit_api_key: string;
    manual_transfer_enabled: boolean;
    cod_enabled: boolean;
  };
  shipping_integrations: {
    rajaongkir_enabled: boolean;
    rajaongkir_api_key: string;
    biteship_enabled: boolean;
    biteship_api_key: string;
  };
  seo: {
    meta_title: string;
    meta_description: string;
    open_graph_image: string;
  };
  supabase: {
    url: string;
    anon_key: string;
    connected: boolean;
  };
}

export type ViewMode = 
  | 'home'
  | 'catalog'
  | 'product-detail'
  | 'cart'
  | 'checkout'
  | 'payment'
  | 'account'
  | 'blog'
  | 'blog-detail'
  | 'order-tracking'
  | 'admin-dashboard'
  | 'admin-products'
  | 'admin-categories'
  | 'admin-brands'
  | 'admin-banners'
  | 'admin-vouchers'
  | 'admin-orders'
  | 'admin-customers'
  | 'admin-reviews'
  | 'admin-blogs'
  | 'admin-media'
  | 'admin-settings';
