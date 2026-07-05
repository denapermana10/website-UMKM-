import { 
  Product, Category, Brand, Banner, Voucher, BlogArticle, 
  Review, Order, User, StoreSettings, MediaItem 
} from '../types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'Makanan & Minuman', slug: 'makanan-minuman', icon: 'Coffee', sort_order: 1, product_count: 12 },
  { id: 'cat-2', name: 'Fashion & Batik', slug: 'fashion-batik', icon: 'Shirt', sort_order: 2, product_count: 18 },
  { id: 'cat-3', name: 'Kerajinan & Seni', slug: 'kerajinan-seni', icon: 'Palette', sort_order: 3, product_count: 9 },
  { id: 'cat-4', name: 'Perawatan Natural', slug: 'perawatan-natural', icon: 'Sparkles', sort_order: 4, product_count: 8 },
  { id: 'cat-5', name: 'Aksesoris & Kayu', slug: 'aksesoris-kayu', icon: 'Watch', sort_order: 5, product_count: 6 },
  { id: 'cat-6', name: 'Dekorasi Rumah', slug: 'dekorasi-rumah', icon: 'Home', sort_order: 6, product_count: 7 },
];

export const INITIAL_BRANDS: Brand[] = [
  { id: 'br-1', name: 'Nusantara Craft', logo: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=150&auto=format&fit=crop&q=80', product_count: 8 },
  { id: 'br-2', name: 'Garut Leather Asli', logo: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=150&auto=format&fit=crop&q=80', product_count: 5 },
  { id: 'br-3', name: 'Kopi Gayo Lestari', logo: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=150&auto=format&fit=crop&q=80', product_count: 6 },
  { id: 'br-4', name: 'Bali Rattan Eco', logo: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=150&auto=format&fit=crop&q=80', product_count: 7 },
  { id: 'br-5', name: 'Pekalongan Heritage', logo: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=150&auto=format&fit=crop&q=80', product_count: 9 },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    category_id: 'cat-1',
    brand_id: 'br-3',
    name: 'Kopi Arabica Gayo Aceh Specialty 250gr - Roasting Medium',
    slug: 'kopi-arabica-gayo-aceh-specialty-250gr',
    sku: 'KOP-GAYO-001',
    barcode: '8991002003001',
    description: 'Kopi Arabika Gayo Aceh asli dipetik dari dataran tinggi Takengon pada ketinggian 1.400 mdpl. Diproses secara natural wine dengan aroma floral, citrus, dan body yang tebal serta aftertaste manis yang memikat. Sangat cocok untuk metode V60, Espresso, maupun Tubruk tradisional.',
    price: 95000,
    discount_price: 75000,
    weight: 280,
    stock: 145,
    status: 'active',
    featured: true,
    created_at: '2026-06-15T10:00:00Z',
    images: [
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop&q=80'
    ],
    video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    specs: {
      'Asal Daerah': 'Takengon, Aceh Tengah',
      'Ketinggian': '1.400 - 1.600 MDPL',
      'Varietas': 'Tim Tim & Ateng Super',
      'Proses': 'Natural Wine / Washed',
      'Tingkat Roasting': 'Medium to Dark',
      'Sertifikasi': 'Halal MUI & P-IRT'
    },
    variations: {
      colors: [],
      sizes: ['Biji Utuh (Whole Bean)', 'Giling Halus (Espresso)', 'Giling Sedang (V60)', 'Giling Kasar (French Press)']
    },
    rating: 4.9,
    review_count: 128,
    sold_count: 430
  },
  {
    id: 'prod-2',
    category_id: 'cat-2',
    brand_id: 'br-5',
    name: 'Kemeja Batik Cap Pekalongan Motif Mega Mendung Premium',
    slug: 'kemeja-batik-cap-pekalongan-motif-mega-mendung',
    sku: 'BTK-PEK-002',
    barcode: '8991002003002',
    description: 'Kemeja Batik Pria lengan panjang dengan teknik cap tradisional asli pengrajin Pekalongan. Menggunakan bahan Katun Primisima Grade A yang sangat adem, menyerap keringat, dan tidak luntur. Dilengkapi furing halus dan jahitan rapi kualitas butik.',
    price: 320000,
    discount_price: 249000,
    weight: 350,
    stock: 42,
    status: 'active',
    featured: true,
    created_at: '2026-06-18T11:30:00Z',
    images: [
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=800&auto=format&fit=crop&q=80'
    ],
    specs: {
      'Bahan': 'Katun Primisima Grade A',
      'Teknik': 'Batik Cap Tradisional',
      'Lapisan Dalam': 'Furing Katun Halus',
      'Perawatan': 'Cuci terpisah, jangan gunakan pemutih'
    },
    variations: {
      colors: ['Biru Indigo', 'Sogan Cokelat', 'Maroon Elegan'],
      sizes: ['M (LD 104cm)', 'L (LD 108cm)', 'XL (LD 112cm)', 'XXL (LD 118cm)']
    },
    rating: 4.8,
    review_count: 85,
    sold_count: 210
  },
  {
    id: 'prod-3',
    category_id: 'cat-3',
    brand_id: 'br-4',
    name: 'Tas Anyaman Rotan Bali Model Bulat Bohemian - Lapis Kain Batik',
    slug: 'tas-anyaman-rotan-bali-model-bulat-bohemian',
    sku: 'ROT-BALI-003',
    barcode: '8991002003003',
    description: 'Tas selempang rotan alami asli buatan tangan pengrajin Desa Tenganan, Bali. Dioven secara khusus menggunakan asap sabut kelapa sehingga awet dan anti rayap. Tali kulit sapi asli dengan lapisan dalam kain batik bermotif unik.',
    price: 185000,
    discount_price: 135000,
    weight: 400,
    stock: 60,
    status: 'active',
    featured: true,
    created_at: '2026-06-20T09:15:00Z',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&auto=format&fit=crop&q=80'
    ],
    specs: {
      'Diameter': '20 cm x Tebal 7 cm',
      'Material Utama': 'Rotan Ata Bali Asli',
      'Tali Selempang': 'Kulit Sapi Asli (Panjang 120cm)',
      'Penutup': 'Klip Pita Rotan / Kancing Besi'
    },
    variations: {
      colors: ['Natural Tan', 'Dark Brown Roasted', 'Putih Bohemian'],
      sizes: ['Diameter 18cm', 'Diameter 20cm (Standard)', 'Diameter 22cm']
    },
    rating: 4.9,
    review_count: 94,
    sold_count: 340
  },
  {
    id: 'prod-4',
    category_id: 'cat-2',
    brand_id: 'br-2',
    name: 'Sepatu Boots Kulit Sapi Asli Garut - Handmade Tough Edition',
    slug: 'sepatu-boots-kulit-sapi-asli-garut',
    sku: 'KUL-GRT-004',
    barcode: '8991002003004',
    description: 'Sepatu boots pria berkelas yang dikerjakan oleh master pengrajin kulit Sukaregang, Garut. Menggunakan kulit sapi jenis Pull-Up Leather kualitas ekspor dengan sol karet anti slip yang dijahit tembus (Goodyear Welted Style) untuk keawetan puluhan tahun.',
    price: 650000,
    discount_price: 499000,
    weight: 1200,
    stock: 28,
    status: 'active',
    featured: true,
    created_at: '2026-06-22T14:20:00Z',
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=800&auto=format&fit=crop&q=80'
    ],
    specs: {
      'Material': 'Kulit Sapi Pull-Up Asli',
      'Outsole': 'Rubber Anti Slip Oil Resistant',
      'Insole': 'Ergonomic Memory Foam Lapis Kulit',
      'Konstruksi': 'Stitch Down & Cemented'
    },
    variations: {
      colors: ['Tan Brown', 'Dark Mahogany', 'Black Gothic'],
      sizes: ['39', '40', '41', '42', '43', '44']
    },
    rating: 5.0,
    review_count: 62,
    sold_count: 155
  },
  {
    id: 'prod-5',
    category_id: 'cat-1',
    brand_id: 'br-1',
    name: 'Keripik Pisang Lumer Cokelat Belgia & Keju Cheddar 200gr',
    slug: 'keripik-pisang-lumer-cokelat-belgia',
    sku: 'KRP-PSG-005',
    barcode: '8991002003005',
    description: 'Keripik pisang kepok khas Lampung yang renyah berpadu dengan siraman lelehan cokelat dark premium dan taburan keju melimpah. Bebas pengawet kimia dan dikemas dengan ziplock aluminium foil untuk menjaga kerenyahan maksimal.',
    price: 35000,
    weight: 220,
    stock: 250,
    status: 'active',
    featured: false,
    created_at: '2026-06-25T08:00:00Z',
    images: [
      'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=800&auto=format&fit=crop&q=80'
    ],
    specs: {
      'Komposisi': 'Pisang Kepok, Cokelat Premium, Keju Cheddar, Minyak Nabati',
      'Masa Simpan': '6 Bulan dalam kemasan tertutup',
      'Sertifikasi': 'P-IRT & Halal MUI'
    },
    variations: {
      colors: [],
      sizes: ['Cokelat Lumer', 'Keju Cheddar Supreme', 'Green Tea Matcha', 'Tiramisu Cream']
    },
    rating: 4.7,
    review_count: 189,
    sold_count: 890
  },
  {
    id: 'prod-6',
    category_id: 'cat-5',
    brand_id: 'br-1',
    name: 'Jam Tangan Kayu Eboni & Maple Yogyakarta - Kronograf Klasik',
    slug: 'jam-tangan-kayu-eboni-maple-yogyakarta',
    sku: 'JAM-KYU-006',
    barcode: '8991002003006',
    description: 'Jam tangan eksklusif berbingkai kayu Eboni hitam Sulawesi dan kayu Maple putih yang ringan serta ramah lingkungan. Digerakkan oleh mesin Japanese Miyota Quartz yang sangat presisi dan tahan air cipratan ringan (3 ATM).',
    price: 480000,
    discount_price: 389000,
    weight: 180,
    stock: 35,
    status: 'active',
    featured: true,
    created_at: '2026-06-26T12:00:00Z',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1508615039623-a25605d2b022?w=800&auto=format&fit=crop&q=80'
    ],
    specs: {
      'Material': 'Kayu Eboni & Maple Alami',
      'Mesin': 'Japanese Miyota 2035 Quartz Movement',
      'Kaca': 'Hardlex Crystal Scratch Resistant',
      'Water Resistance': '3 ATM (Splash Proof)'
    },
    variations: {
      colors: ['Ebony Black Wood', 'Maple Light Wood', 'Dual Tone Combo'],
      sizes: ['Strap 20mm (Pria/Unisex)', 'Strap 16mm (Wanita)']
    },
    rating: 4.9,
    review_count: 73,
    sold_count: 180
  },
  {
    id: 'prod-7',
    category_id: 'cat-4',
    brand_id: 'br-1',
    name: 'Lulur Mandi Rempah Keraton Jawa Asli - Scrub Alami Mencerahkan',
    slug: 'lulur-mandi-rempah-keraton-jawa',
    sku: 'SKN-JWA-007',
    barcode: '8991002003007',
    description: 'Ramuan rahasia perawatan kecantikan putri Keraton Yogyakarta yang terbuat dari kunyit organik, temugiring, beras merah alami, dan minyak cendana. Mampu mengangkat sel kulit mati, mencerahkan, serta mengharumkan tubuh.',
    price: 65000,
    discount_price: 49000,
    weight: 250,
    stock: 120,
    status: 'active',
    featured: false,
    created_at: '2026-06-28T10:00:00Z',
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&auto=format&fit=crop&q=80'
    ],
    specs: {
      'Bahan Aktif': 'Kunyit, Temugiring, Beras Merah, Minyak Cendana',
      'Cara Pakai': 'Campurkan dengan air mawar, gosok lembut saat setengah kering',
      'Sertifikasi': 'BPOM RI & Halal MUI'
    },
    variations: {
      colors: [],
      sizes: ['Jar 150gr', 'Jar 250gr (Hemat)', 'Refill Pouch 500gr']
    },
    rating: 4.8,
    review_count: 110,
    sold_count: 520
  },
  {
    id: 'prod-8',
    category_id: 'cat-6',
    brand_id: 'br-1',
    name: 'Lampu Gantung Hias Tembaga & Kuningan Khas Tumang Boyolali',
    slug: 'lampu-gantung-hias-tembaga-tumang-boyolali',
    sku: 'DEK-TEM-008',
    barcode: '8991002003008',
    description: 'Lampu hias gantung artistik hasil pahatan tangan pengrajin logam Tumang, Boyolali. Memberikan kesan mewah, hangat, dan kontemporer untuk ruang tamu, kafe, maupun restoran bergaya industrial minimalis.',
    price: 850000,
    discount_price: 699000,
    weight: 2500,
    stock: 15,
    status: 'active',
    featured: true,
    created_at: '2026-06-30T15:00:00Z',
    images: [
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=800&auto=format&fit=crop&q=80'
    ],
    specs: {
      'Material': 'Tembaga Asli (Copper) & Kuningan',
      'Finishing': 'Oxidized Green / Antique Brass & Clear Coat Protection',
      'Dimensi': 'Diameter 35cm x Tinggi 30cm',
      'Fitting Lampu': 'Standard E27 (Lampu LED kompatibel)'
    },
    variations: {
      colors: ['Rose Gold Copper', 'Antique Brass Kuningan', 'Matte Black Outer'],
      sizes: ['Diameter 30cm', 'Diameter 35cm', 'Diameter 45cm']
    },
    rating: 5.0,
    review_count: 34,
    sold_count: 88
  }
];

export const INITIAL_BANNERS: Banner[] = [
  {
    id: 'ban-1',
    title: 'Pesta Diskon UMKM Nusantara Raya',
    subtitle: 'Dukung Karya Pengrajin Lokal dengan Diskon Hingga 50% + Gratis Ongkir Seluruh Indonesia!',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&auto=format&fit=crop&q=80',
    link: '/catalog',
    type: 'slider',
    active: true,
    button_text: 'Belanja Sekarang'
  },
  {
    id: 'ban-2',
    title: 'Koleksi Batik & Tenun Warisan Budaya',
    subtitle: 'Kain pilihan kualitas ekspor langsung dari pengrajin Pekalongan, Solo, dan Bali.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&auto=format&fit=crop&q=80',
    link: '/catalog?category=fashion-batik',
    type: 'slider',
    active: true,
    button_text: 'Lihat Koleksi Batik'
  },
  {
    id: 'ban-3',
    title: 'Citarasa Kopi Nusantara Asli',
    subtitle: 'Nikmati aroma kopi Arabika Gayo, Toraja, dan Bali Kintamani bersertifikasi Halal & P-IRT.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&auto=format&fit=crop&q=80',
    link: '/catalog?category=makanan-minuman',
    type: 'slider',
    active: true,
    button_text: 'Borong Kopi Favorit'
  }
];

export const INITIAL_VOUCHERS: Voucher[] = [
  {
    id: 'vou-1',
    code: 'UMKMBERKARYA',
    type: 'percentage',
    value: 15,
    min_spend: 100000,
    max_discount: 50000,
    expired_at: '2026-12-31T23:59:59Z',
    active: true,
    description: 'Diskon 15% maksimal Rp 50.000 untuk minimal belanja Rp 100.000 (Semua Produk)'
  },
  {
    id: 'vou-2',
    code: 'GRATISONGKIR20',
    type: 'nominal',
    value: 20000,
    min_spend: 150000,
    expired_at: '2026-12-31T23:59:59Z',
    active: true,
    description: 'Potongan Ongkos Kirim Rp 20.000 ke Seluruh Indonesia (Min. Belanja Rp 150.000)'
  },
  {
    id: 'vou-3',
    code: 'NEWCUSTOMER50',
    type: 'nominal',
    value: 50000,
    min_spend: 250000,
    expired_at: '2026-12-31T23:59:59Z',
    active: true,
    description: 'Diskon Langsung Rp 50.000 khusus pembeli pertama (Min. Belanja Rp 250.000)'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    product_id: 'prod-1',
    user_id: 'usr-2',
    user_name: 'Budi Santoso',
    user_avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    rating: 5,
    review: 'Kopi Arabica Gayo dari toko ini benar-benar juara! Aroma floralnya harum banget pas diseduh V60, aftertaste manis dan ga bikin asam lambung naik. Roastingannya juga sangat merata. Pasti bakal repeat order lagi!',
    created_at: '2026-06-29T14:12:00Z',
    status: 'approved',
    admin_reply: 'Terima kasih Kak Budi atas ulasan positifnya! Kami selalu menjaga kualitas biji kopi pilihan langsung dari petani Gayo. Ditunggu pesanan berikutnya ya Kak!',
    reply_at: '2026-06-29T16:00:00Z'
  },
  {
    id: 'rev-2',
    product_id: 'prod-2',
    user_id: 'usr-3',
    user_name: 'Siti Aminah',
    user_avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80',
    rating: 5,
    review: 'Batiknya bagus sekali, kain katun primisimanya halus dan adem dipakai acara kantor seharian. Motif Mega Mendungnya tajam dan warna tidak luntur saat dicuci pertama kali. Pengiriman juga super cepat!',
    created_at: '2026-06-28T09:30:00Z',
    status: 'approved'
  },
  {
    id: 'rev-3',
    product_id: 'prod-3',
    user_id: 'usr-4',
    user_name: 'Diana Putri',
    user_avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
    rating: 5,
    review: 'Tas rotannya sangat estetik dan rapi anyamannya! Aroma asap sabut kelapanya wangi khas rotan Bali. Lapis batiknya juga cantik banget. Teman-teman kantor langsung nanyain beli di mana!',
    created_at: '2026-06-27T11:45:00Z',
    status: 'approved',
    admin_reply: 'Alhamdulillah, terima kasih Kak Diana! Senang sekali tas rotan pengrajin Tenganan kami disukai. Sehat selalu dan sukses terus ya Kak!'
  }
];

export const INITIAL_BLOGS: BlogArticle[] = [
  {
    id: 'blog-1',
    title: '5 Tips Sukses Memulai Bisnis UMKM Online dari Nol hingga Ribuan Order',
    slug: '5-tips-sukses-memulai-bisnis-umkm-online',
    content: `Memulai bisnis UMKM di era digital memiliki peluang yang sangat besar. Berikut adalah 5 langkah krusial bagi pemula:
    
1. **Fokus pada Kualitas Produk & Foto yang Menarik**: Customer online tidak bisa menyentuh produk Anda secara langsung, oleh karena itu foto produk dengan pencahayaan terang dan deskripsi spesifikasi yang detail adalah kunci utama konversi.
2. **Manfaatkan Fitur Promo & Free Ongkir**: Konsumen Indonesia sangat menyukai promo gratis ongkir. Integrasikan toko Anda dengan ekspedisi seperti JNE, J&T, atau SiCepat melalui API ongkir otomatis.
3. **Bangun Kepercayaan dengan Review Jujur**: Dorong pembeli untuk meninggalkan ulasan bintang 5 dengan memberikan pelayanan ramah, packing aman, serta bonus kecil atau kartu ucapan terima kasih.
4. **Kelola Keuangan dengan Rapi & Pisahkan Rekening**: Jangan pernah mencampur uang pribadi dan uang bisnis. Gunakan payment gateway seperti Midtrans atau Xendit agar pencatatan otomatis masuk ke dashboard.
5. **Manfaatkan Media Sosial & Video Short**: Promosikan proses pembuatan produk (handmade storytelling) lewat TikTok atau Instagram Reels untuk menarik simpati dan antusiasme pembeli.`,
    excerpt: 'Pelajari strategi jitu membangun brand UMKM lokal agar mampu bersaing di kancah nasional dengan pemasaran digital modern.',
    thumbnail: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&auto=format&fit=crop&q=80',
    category: 'Edukasi Bisnis',
    tags: ['UMKM', 'Bisnis Online', 'Marketing', 'Digitalisasi'],
    author: 'Tim Redaksi UMKM Store',
    created_at: '2026-06-20T10:00:00Z',
    views: 1420
  },
  {
    id: 'blog-2',
    title: 'Mengenal Kopi Gayo: Warisan Citarasa Indonesia yang Mendunia',
    slug: 'mengenal-kopi-gayo-warisan-citarasa-indonesia',
    content: `Dataran tinggi Gayo di Aceh Tengah merupakan salah satu penghasil kopi Arabika terbaik di dunia. Tumbuh di tanah vulkanik yang subur dengan ketinggian di atas 1.400 meter dari permukaan laut, Kopi Gayo memiliki karakteristik unik yang sulit ditiru daerah lain.

**Mengapa Kopi Gayo Sangat Spesial?**
Keunggulan utama Kopi Gayo terletak pada aroma floralnya yang harum, tingkat keasaman (acidity) yang seimbang, serta body yang tebal dengan sentuhan rasa rempah dan rempah manis (sweet aftertaste). Di UMKM Store, kami berkolaborasi langsung dengan kelompok tani lokal untuk menghadirkan biji kopi segar yang diproses secara etis (fair trade) sehingga meningkatkan kesejahteraan petani kita.`,
    excerpt: 'Menelusuri jejak aroma dan rahasia kelezatan Kopi Arabika Gayo Aceh yang menjadi incaran barista internasional.',
    thumbnail: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop&q=80',
    category: 'Inspirasi Produk',
    tags: ['Kopi Nusantara', 'Kuliner', 'Petani Lokal', 'Aceh'],
    author: 'Ahmad Barista',
    created_at: '2026-06-25T14:30:00Z',
    views: 890
  }
];

export const INITIAL_USERS: User[] = [
  {
    id: 'usr-1',
    fullname: 'Ir. Hendra Permana (Super Admin)',
    email: 'admin@umkmstore.id',
    phone: '081234567890',
    role: 'super_admin',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    created_at: '2026-01-01T00:00:00Z',
    total_spent: 0,
    orders_count: 0
  },
  {
    id: 'usr-2',
    fullname: 'Budi Santoso (Customer VIP)',
    email: 'budi.santoso@gmail.com',
    phone: '081398765432',
    role: 'customer',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    created_at: '2026-03-15T10:00:00Z',
    total_spent: 1250000,
    orders_count: 4
  },
  {
    id: 'usr-3',
    fullname: 'Siti Aminah (Reseller)',
    email: 'siti.aminah@yahoo.com',
    phone: '085712345678',
    role: 'customer',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    created_at: '2026-04-10T11:20:00Z',
    total_spent: 3400000,
    orders_count: 8
  },
  {
    id: 'usr-4',
    fullname: 'Rina Staff Admin',
    email: 'staff@umkmstore.id',
    phone: '081987654321',
    role: 'staff',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    created_at: '2026-02-01T08:00:00Z'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-1001',
    invoice_number: 'INV/202607/UMKM/1001',
    user_id: 'usr-2',
    customer_name: 'Budi Santoso',
    customer_email: 'budi.santoso@gmail.com',
    customer_phone: '081398765432',
    items: [
      {
        id: 'item-1',
        product_id: 'prod-1',
        product_name: 'Kopi Arabica Gayo Aceh Specialty 250gr',
        product_image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&auto=format&fit=crop&q=80',
        qty: 2,
        price: 75000,
        selected_size: 'Giling Sedang (V60)'
      },
      {
        id: 'item-2',
        product_id: 'prod-5',
        product_name: 'Keripik Pisang Lumer Cokelat Belgia 200gr',
        product_image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&auto=format&fit=crop&q=80',
        qty: 3,
        price: 35000,
        selected_size: 'Cokelat Lumer'
      }
    ],
    total: 255000,
    shipping_cost: 15000,
    discount: 20000,
    grand_total: 250000,
    payment_status: 'dikirim',
    payment_method: 'QRIS (GoPay/OVO/Dana)',
    shipping_courier: 'JNE',
    shipping_service: 'Reguler (REG) - 2-3 Hari',
    shipping_address: {
      recipient_name: 'Budi Santoso',
      phone: '081398765432',
      province: 'Jawa Barat',
      city: 'Bandung',
      district: 'Coblong',
      village: 'Dago',
      postal_code: '40135',
      address: 'Jl. Ir. H. Juanda No. 123, RT 04 / RW 02, Dekat Simpang Dago'
    },
    created_at: '2026-07-02T14:30:00Z',
    resi_number: 'JNE-88291029301',
    voucher_code: 'GRATISONGKIR20',
    tracking_timeline: [
      { status: 'menunggu_pembayaran', title: 'Pesanan Dibuat', description: 'Menunggu konfirmasi pembayaran via QRIS Midtrans', timestamp: '2026-07-02T14:30:00Z', completed: true },
      { status: 'dibayar', title: 'Pembayaran Diterima', description: 'Pembayaran sebesar Rp 250.000 berhasil verifikasi sistem', timestamp: '2026-07-02T14:35:00Z', completed: true },
      { status: 'diproses', title: 'Sedang Dikemas', description: 'Admin sedang mengemas produk dan menyiapkan label resi', timestamp: '2026-07-02T16:00:00Z', completed: true },
      { status: 'dikirim', title: 'Paket Diserahkan ke Kurir', description: 'Paket dalam perjalanan dengan kurir JNE (Resi: JNE-88291029301)', timestamp: '2026-07-03T09:15:00Z', completed: true },
      { status: 'selesai', title: 'Paket Diterima Pembeli', description: 'Paket sampai di tujuan rumah pembeli', timestamp: '', completed: false }
    ]
  },
  {
    id: 'ord-1002',
    invoice_number: 'INV/202607/UMKM/1002',
    user_id: 'usr-3',
    customer_name: 'Siti Aminah',
    customer_email: 'siti.aminah@yahoo.com',
    customer_phone: '085712345678',
    items: [
      {
        id: 'item-3',
        product_id: 'prod-2',
        product_name: 'Kemeja Batik Cap Pekalongan Motif Mega Mendung Premium',
        product_image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800&auto=format&fit=crop&q=80',
        qty: 1,
        price: 249000,
        selected_color: 'Biru Indigo',
        selected_size: 'L (LD 108cm)'
      }
    ],
    total: 249000,
    shipping_cost: 12000,
    discount: 0,
    grand_total: 261000,
    payment_status: 'dibayar',
    payment_method: 'Virtual Account BCA (Xendit)',
    shipping_courier: 'J&T',
    shipping_service: 'Express (EZ)',
    shipping_address: {
      recipient_name: 'Siti Aminah',
      phone: '085712345678',
      province: 'DKI Jakarta',
      city: 'Jakarta Selatan',
      district: 'Kebayoran Baru',
      village: 'Senayan',
      postal_code: '12190',
      address: 'Jl. Senopati Raya No. 45, Lantai 2, Gedung Kantor'
    },
    created_at: '2026-07-04T08:10:00Z',
    tracking_timeline: [
      { status: 'menunggu_pembayaran', title: 'Pesanan Dibuat', description: 'Menunggu transfer Virtual Account BCA', timestamp: '2026-07-04T08:10:00Z', completed: true },
      { status: 'dibayar', title: 'Pembayaran Diterima', description: 'Pembayaran VA BCA berhasil verifikasi Xendit', timestamp: '2026-07-04T08:15:00Z', completed: true },
      { status: 'diproses', title: 'Sedang Dikemas', description: 'Produk dalam proses pengecekan Quality Control & packing', timestamp: '2026-07-04T08:30:00Z', completed: true },
      { status: 'dikirim', title: 'Dalam Pengiriman', description: 'Menunggu penjemputan kurir J&T Express', timestamp: '', completed: false }
    ]
  }
];

export const INITIAL_STORE_SETTINGS: StoreSettings = {
  logo: 'https://images.unsplash.com/photo-1556742049-0a67d55febc4?w=150&auto=format&fit=crop&q=80',
  favicon: '/favicon.ico',
  store_name: 'UMKM Store Nusantara',
  tagline: 'Pusat Produk Karya Pengrajin & UMKM Terpilih Indonesia',
  description: 'Toko online resmi persembahan UMKM Indonesia. Kami berkomitmen menghadirkan produk berkualitas tinggi mulai dari kuliner nusantara, fashion batik heritage, kerajinan rotan alami, hingga perawatan herbal tradisional dengan harga jujur langsung dari pengrajin.',
  whatsapp: '6281234567890',
  email: 'halo@umkmstore.id',
  address: 'Gedung Smesco Nusantara Lantai 3, Jl. Jend. Gatot Subroto Kav. 94, Pancoran, Jakarta Selatan, 12780',
  operational_hours: 'Senin - Sabtu (08:00 - 17:00 WIB)',
  social_media: {
    instagram: 'https://instagram.com/umkmstore.id',
    facebook: 'https://facebook.com/umkmstoreid',
    tiktok: 'https://tiktok.com/@umkmstore.id'
  },
  payment_gateways: {
    midtrans_enabled: true,
    midtrans_client_key: 'SB-Mid-client-UMKM-2026-ID',
    xendit_enabled: true,
    xendit_api_key: 'xnd_development_UMKM_2026_key',
    manual_transfer_enabled: true,
    cod_enabled: true
  },
  shipping_integrations: {
    rajaongkir_enabled: true,
    rajaongkir_api_key: 'rajaongkir_pro_api_key_2026',
    biteship_enabled: true,
    biteship_api_key: 'biteship_live_token_2026'
  },
  seo: {
    meta_title: 'UMKM Store - Toko Online Produk Lokal Terbaik & Terpercaya',
    meta_description: 'Beli Kopi Gayo, Batik Cap Pekalongan, Tas Anyaman Bali, dan Kerajinan Lokal langsung dari UMKM Nusantara. Pengiriman Cepat, Diskon Promo, & Bisa COD!',
    open_graph_image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&auto=format&fit=crop&q=80'
  },
  supabase: {
    url: 'https://xyzsupabase.supabase.co',
    anon_key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    connected: true
  }
};
