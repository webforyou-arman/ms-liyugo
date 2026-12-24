import { useState, type FormEvent } from 'react';
import { MessageCircle, Package, Send, Sparkles } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/data/liyugoData';
import { WarehouseCard } from '@/components/WarehouseCard';
import { MarketplaceAddressGuide } from '@/components/MarketplaceAddressGuide';
import { usePageMeta } from '@/utils/usePageMeta';

const SERVICE_OPTIONS = [
  'Jastip Produk Indonesia',
  'Checkout Marketplace (Shopee / Tokopedia / TikTok)',
  'Drop Paket ke Warehouse Jakarta & Repacking',
  'Tanya Estimasi Ongkir Internasional',
];

const CATEGORY_OPTIONS = [
  'Parfum',
  'Fashion',
  'Skincare & Beauty',
  'Makanan & Oleh-Oleh',
  'Lainnya / Custom Request',
];

export function ContactPage() {
  usePageMeta({
    title: 'Order Jastip, Alamat Warehouse Jakarta & Panduan Shopee — Ms.LiyuGo',
    description:
      'Kirim request jastip via WhatsApp, salin alamat drop paket Warehouse Jakarta Barat Ms.LiyuGo, dan lihat panduan setting alamat di Shopee, TikTok Shop, & Tokopedia.',
    path: '/contact',
  });
  const [name, setName] = useState('');
  const [destination, setDestination] = useState('Singapore');
  const [serviceType, setServiceType] = useState(SERVICE_OPTIONS[0]);
  const [category, setCategory] = useState(CATEGORY_OPTIONS[0]);
  const [details, setDetails] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `Halo Ms.LiyuGo! Saya ingin konsultasi / order:`,
      `- Nama: ${name.trim() || '-'}`,
      `- Negara / Kota Tujuan: ${destination.trim() || '-'}`,
      `- Layanan: ${serviceType}`,
      `- Kategori Produk: ${category}`,
      `- Detail / Link Produk: ${details.trim() || '-'}`,
    ];
    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-soft px-4 py-1 text-xs font-bold text-pink">
            <Sparkles className="h-3.5 w-3.5" />
            Order & Warehouse
          </span>
          <h1 className="font-display mt-3 text-3xl font-bold text-cocoa sm:text-5xl">
            Kirim Requestmu ke Ms.LiyuGo
          </h1>
          <p className="mt-3 text-base text-cocoa-muted">
            Isi form singkat di bawah ini, lalu klik kirim untuk langsung terhubung ke
            WhatsApp kami ({BRAND.whatsappDisplay}).
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Form Order -> WhatsApp */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-3xl border border-pink-border bg-white p-6 shadow-sm sm:p-8 lg:col-span-7"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-pink-soft text-pink">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-xl font-bold text-cocoa">
                  Form Order / Konsultasi Cepat
                </h2>
                <p className="text-xs text-cocoa-muted">
                  Otomatis menyusun format chat WhatsApp yang rapi
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-cocoa">
                  Nama Kamu
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Aisyah"
                  className="w-full rounded-2xl border border-pink-border bg-cream-soft px-4 py-3 text-sm text-cocoa outline-none focus:border-pink focus:ring-2 focus:ring-pink-soft"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-cocoa">
                  Negara / Kota Tujuan
                </label>
                <input
                  type="text"
                  required
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Contoh: Singapore / Johor Bahru"
                  className="w-full rounded-2xl border border-pink-border bg-cream-soft px-4 py-3 text-sm text-cocoa outline-none focus:border-pink focus:ring-2 focus:ring-pink-soft"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-cocoa">
                  Jenis Layanan
                </label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full rounded-2xl border border-pink-border bg-cream-soft px-4 py-3 text-sm text-cocoa outline-none focus:border-pink focus:ring-2 focus:ring-pink-soft"
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-cocoa">
                  Kategori Barang
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-2xl border border-pink-border bg-cream-soft px-4 py-3 text-sm text-cocoa outline-none focus:border-pink focus:ring-2 focus:ring-pink-soft"
                >
                  {CATEGORY_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-cocoa">
                Nama Barang / Link Produk / Catatan
              </label>
              <textarea
                rows={4}
                required
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Tempel link Shopee/Tokopedia atau tulis nama barang, varian, dan jumlah yang ingin dititip..."
                className="w-full rounded-2xl border border-pink-border bg-cream-soft px-4 py-3 text-sm text-cocoa outline-none focus:border-pink focus:ring-2 focus:ring-pink-soft"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-pink px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-pink-hover"
            >
              <Send className="h-4 w-4" />
              Kirim via WhatsApp Sekarang
            </button>
          </form>

          {/* Right Column: Warehouse & Drop-Off Guide */}
          <div className="space-y-6 lg:col-span-5">
            <WarehouseCard compact />

            <div className="rounded-3xl border border-amber-200 bg-yellow-soft/60 p-6">
              <div className="flex items-center gap-2.5">
                <Package className="h-5 w-5 text-amber-700" />
                <h3 className="font-display text-lg font-bold text-cocoa">
                  Tips Drop Paket ke Warehouse
                </h3>
              </div>
              <ol className="mt-4 space-y-2.5 text-sm text-cocoa-muted">
                <li>
                  1. Salin alamat warehouse di atas dan pastikan tertulis{' '}
                  <strong className="text-cocoa">Up: Ms.Liyu (nama kakak)</strong>.
                </li>
                <li>
                  2. Cantumkan nama pemesan di catatan/label paket agar mudah dicocokkan.
                </li>
                <li>
                  3. Kirimkan foto resi kurir lokal ke WhatsApp kami setelah checkout atau
                  drop paket.
                </li>
              </ol>
            </div>
          </div>
        </div>

        {/* Panduan Setting Alamat Shopee / TikTok / Tokopedia */}
        <MarketplaceAddressGuide />
      </div>
    </div>
  );
}
