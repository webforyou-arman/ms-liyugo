export const BRAND = {
  name: 'Ms.LiyuGo',
  slogan: 'Belanja dari Indonesia? Biar Ms.Liyu yang urus!',
  heroHeadline: 'Your Favourite Indonesian Finds,',
  heroHighlight: 'Delivered to You!',
  closingTagline: 'Shop It. Ship It. LiyuGo!',
  since: '2026',
  whatsappNumber: '6285776616162',
  whatsappDisplay: '0857-7661-6162',
  warehouse: {
    recipient: 'Up: Ms.Liyu (nama kakak)',
    street: 'Jalan Jati 1 RT002 / 012 No.40A',
    district: 'Kel. Cengkareng Timur, Kec. Cengkareng',
    city: 'Jakarta Barat 11730',
    note: '(Samping Masjid Almaarij / samping rumah KETUA RT002)',
    country: 'Indonesia',
    fullText:
      'Up: Ms.Liyu (nama kakak)\nJalan Jati 1 RT002 / 012 No.40A\nKel. Cengkareng Timur, Kec. Cengkareng\nJakarta Barat 11730\n(Samping Masjid Almaarij / samping rumah KETUA RT002)',
  },
  socials: {
    instagram: { label: '@ms.liyu', url: 'https://www.instagram.com/ms.liyu/' },
    threads: { label: '@ms.liyu', url: 'https://www.threads.com/@ms.liyu' },
    tiktokMain: { label: '@ms.liyugo', url: 'https://www.tiktok.com/@ms.liyugo' },
    tiktokAlt: { label: '@ms.liyu005', url: 'https://www.tiktok.com/@ms.liyu005' },
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: 'shopping-cart' | 'shopping-bag' | 'warehouse' | 'package' | 'plane';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'jastip',
    title: 'Jastip Produk Indo',
    description:
      'Titip beli produk brand lokal, oleh-oleh, hingga barang incaran di toko offline maupun online.',
    iconName: 'shopping-cart',
  },
  {
    id: 'checkout',
    title: 'Checkout Marketplace',
    description:
      'Bantu checkout Shopee, Tokopedia, TikTok Shop, atau website Indonesia tanpa ribet akun & pembayaran lokal.',
    iconName: 'shopping-bag',
  },
  {
    id: 'warehouse',
    title: 'Warehouse Jakarta',
    description:
      'Alamat penerimaan paket di Jakarta Barat untuk menampung & menggabungkan belanjaan dari berbagai toko.',
    iconName: 'warehouse',
  },
  {
    id: 'repacking',
    title: 'Repacking Aman',
    description:
      'Paket dicek, dirapikan, dan dikemas ulang agar aman & hemat ongkir. Mulai Rp 1.000–Rp 5.000 (Japan Rp 30.000).',
    iconName: 'package',
  },
  {
    id: 'shipping',
    title: 'International Shipping',
    description:
      'Pengiriman cepat ke Singapura, Malaysia, negara lain, serta layanan kirim lokal sesuai permintaan.',
    iconName: 'plane',
  },
];

export interface CategoryItem {
  id: string;
  name: string;
  englishLabel: string;
  description: string;
  examples: string[];
  badgeColor: 'pink' | 'yellow';
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'parfum',
    name: 'Parfum & Fragrance',
    englishLabel: 'Perfume',
    description:
      'Berbagai brand parfum lokal Indonesia yang sedang hits maupun fragrance pilihan sesuai request.',
    examples: ['HMNS', 'Mykonos', 'Saff & Co.', 'Alchemist', 'Velixir'],
    badgeColor: 'pink',
  },
  {
    id: 'fashion',
    name: 'Fashion & Aksesoris',
    englishLabel: 'Fashion',
    description:
      'Baju muslim, batik modern, kebaya, pashmina, tas lokal, hingga item fashion dari brand favoritmu.',
    examples: ['Buttonscarves', 'Kami.', 'Erigo', 'Kebaya', 'Pashmina', 'Tas & Sepatu Lokal'],
    badgeColor: 'yellow',
  },
  {
    id: 'skincare',
    name: 'Beauty & Skincare',
    englishLabel: 'Beauty',
    description:
      'Produk skincare, bodycare, dan kosmetik original Indonesia langsung dari official store.',
    examples: ['Skintific', 'Somethinc', 'Wardah', 'Make Over'],
    badgeColor: 'pink',
  },
  {
    id: 'makanan',
    name: 'Makanan & Oleh-Oleh',
    englishLabel: 'Snacks & Souvenirs',
    description:
      'Camilan kekinian, bumbu masakan Nusantara, kopi Indonesia, dan oleh-oleh khas yang tahan kirim.',
    examples: ['Sambal & Bumbu', 'Keripik & Kue Kering', 'Kopi Nusantara', 'Mi Instan'],
    badgeColor: 'yellow',
  },
  {
    id: 'custom',
    name: 'Custom Request',
    englishLabel: 'Anything Else',
    description:
      'Punya barang incaran lain seperti buku, perlengkapan rumah, atau titip beli dari brand tertentu? Bisa!',
    examples: ['Buku & Stationery', 'Home & Living', 'Merchandise', 'Produk Marketplace'],
    badgeColor: 'pink',
  },
];

export const TARGET_CUSTOMERS = [
  'Pelanggan Malaysia dan Singapura yang ingin berbelanja produk Indonesia.',
  'Pelanggan di negara lain yang membutuhkan bantuan pembelian dan pengiriman dari Indonesia.',
  'Pelanggan yang kesulitan melakukan checkout di marketplace Indonesia.',
  'Pelanggan yang ingin membeli oleh-oleh, makanan ringan, fashion, skincare, parfum, atau produk lainnya sesuai request.',
];

export interface FlowStep {
  step: string;
  title: string;
  description: string;
}

export const ORDER_FLOW: FlowStep[] = [
  {
    step: '01',
    title: 'Kirim Foto / Link via WA',
    description: 'Kirimkan foto produk, link marketplace, atau detail barang yang kamu cari.',
  },
  {
    step: '02',
    title: 'Cek Ketersediaan & Harga',
    description: 'Ms.Liyu cek stok, total harga barang, serta estimasi biaya layanan.',
  },
  {
    step: '03',
    title: 'Konfirmasi & Full Payment',
    description: 'Lakukan pembayaran penuh untuk harga barang agar pesanan segera diproses.',
  },
  {
    step: '04',
    title: 'Barang Langsung Dibelikan',
    description: 'Pesanan langsung dibeli / di-checkout dan dikirim menuju warehouse Jakarta.',
  },
];

export const SHIPPING_FLOW: FlowStep[] = [
  {
    step: '01',
    title: 'Barang Sampai Warehouse',
    description: 'Semua belanjaan (atau paket drop-off) diterima aman di warehouse Jakarta Barat.',
  },
  {
    step: '02',
    title: 'Proses Repacking',
    description: 'Barang dicek kondisinya lalu digabung & dikemas ulang supaya rapi dan hemat ruang.',
  },
  {
    step: '03',
    title: 'Info Berat & Biaya Ongkir',
    description: 'Kami timbang berat final dan infokan rincian ongkir ke negara tujuanmu.',
  },
  {
    step: '04',
    title: 'Full Payment Ongkir',
    description: 'Setelah ongkos kirim dilunasi, paket langsung dijadwalkan untuk pengiriman.',
  },
  {
    step: '05',
    title: 'Paket Langsung Dikirim',
    description: 'Resi pengiriman dibagikan dan paket meluncur ke alamat tujuanmu!',
  },
];

export interface ShippingZone {
  id: string;
  region: string;
  eta: string;
  flag: string;
  note: string;
}

export const SHIPPING_ZONES: ShippingZone[] = [
  {
    id: 'sg',
    region: 'Singapore',
    eta: '2–4 working days',
    flag: '🇸🇬',
    note: 'Pengiriman reguler cepat dari Jakarta.',
  },
  {
    id: 'my-west',
    region: 'West Malaysia',
    eta: '3–5 working days',
    flag: '🇲🇾',
    note: 'Kuala Lumpur, Selangor, Johor & sekitarnya.',
  },
  {
    id: 'my-east',
    region: 'East Malaysia',
    eta: '7–9 working days',
    flag: '🇲🇾',
    note: 'Sabah, Sarawak & area Malaysia Timur.',
  },
  {
    id: 'other',
    region: 'Other Countries & Local',
    eta: 'Chat with us!',
    flag: '🌏',
    note: 'Negara lain maupun jastip lokal Indonesia.',
  },
];

export interface RateCard {
  id: string;
  title: string;
  subtitle: string;
  priceLabel: string;
  details: string[];
  waPrompt: string;
  highlight?: boolean;
}

export const RATE_CARDS: RateCard[] = [
  {
    id: 'jastip-fee',
    title: 'Jastip & Pembelian Produk',
    subtitle: 'Titip beli barang offline / online store Indonesia',
    priceLabel: 'Cek Rate via WA',
    details: [
      'Berlaku untuk parfum, fashion, skincare, makanan, & custom request',
      'Transparan di awal sebelum pembayaran',
      '100% produk original dari toko resmi / terpercaya',
    ],
    waPrompt: 'Halo Ms.LiyuGo! Saya mau tanya rate fee jastip untuk pembelian produk Indonesia.',
    highlight: true,
  },
  {
    id: 'checkout-fee',
    title: 'Jasa Checkout Marketplace',
    subtitle: 'Shopee, Tokopedia, TikTok Shop, & web lokal',
    priceLabel: 'Cek Rate via WA',
    details: [
      'Cocok untuk kamu yang tidak punya akun/e-wallet Indonesia',
      'Bisa gabung beberapa toko sekaligus ke warehouse',
      'Bukti transaksi & tracking lokal dibagikan',
    ],
    waPrompt: 'Halo Ms.LiyuGo! Saya mau tanya biaya jasa checkout marketplace Indonesia.',
  },
  {
    id: 'warehouse-repack',
    title: 'Warehouse Jakarta & Repacking',
    subtitle: 'Drop paket sendiri ke alamat Jakarta Barat',
    priceLabel: 'Mulai Rp 1.000',
    details: [
      'Biaya repacking mulai dari Rp 1.000 – Rp 5.000',
      'Khusus tujuan Japan: biaya repacking Rp 30.000',
      'Penggabungan beberapa paket jadi 1 box & pengecekan fisik sebelum kirim',
    ],
    waPrompt: 'Halo Ms.LiyuGo! Saya mau tanya info drop paket ke Warehouse Jakarta & repacking.',
  },
  {
    id: 'intl-shipping',
    title: 'Ongkir Internasional',
    subtitle: 'Singapore, Malaysia, & negara tujuan lainnya',
    priceLabel: 'Sesuai Berat Final',
    details: [
      'Singapore: estimasi 2–4 hari kerja',
      'West Malaysia: 3–5 hari kerja | East Malaysia: 7–9 hari kerja',
      'Ditimbang jujur setelah proses repacking selesai',
    ],
    waPrompt: 'Halo Ms.LiyuGo! Saya mau cek estimasi ongkir internasional per kg ke negara saya.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'ori',
    question: 'Apakah produk yang dibelikan dijamin original?',
    answer:
      'Ya! Ms.LiyuGo hanya membeli produk dari official store, distributor resmi, atau toko terpercaya sesuai link/referensi yang kamu setujui.',
  },
  {
    id: 'payment',
    question: 'Bagaimana sistem pembayarannya?',
    answer:
      'Pembayaran dilakukan dalam 2 tahap yang jelas: (1) Full payment harga barang + fee layanan sebelum barang dibeli, dan (2) Full payment ongkos kirim setelah barang tiba di warehouse, di-repack, dan ditimbang berat finalnya.',
  },
  {
    id: 'drop',
    question: 'Boleh belanja sendiri di marketplace lalu kirim ke warehouse Ms.LiyuGo?',
    answer:
      'Boleh banget! Kamu tinggal pakai alamat warehouse Jakarta kami (cantumkan Up: Ms.Liyu) lalu konfirmasi resi pengiriman lokalnya via WhatsApp agar tim kami pantau.',
  },
  {
    id: 'food',
    question: 'Apakah bisa titip makanan, camilan, atau parfum cair?',
    answer:
      'Bisa untuk sebagian besar produk yang aman dikirim. Beberapa item cairan/parfum atau makanan tertentu memiliki aturan khusus maskapai/bea cukai negara tujuan—chat kami dulu ya untuk cek kelayakannya.',
  },
];
