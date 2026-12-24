import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  MessageCircle,
  Package,
  Plane,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Warehouse,
} from 'lucide-react';
import {
  BRAND,
  buildWhatsAppUrl,
  CATEGORIES,
  ORDER_FLOW,
  SERVICES,
  SHIPPING_FLOW,
  SHIPPING_ZONES,
  TARGET_CUSTOMERS,
  type ServiceItem,
} from '@/data/liyugoData';
import { WarehouseCard } from '@/components/WarehouseCard';
import { TestimonialsSection } from '@/components/TestimonialsSection';

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const cls = 'h-6 w-6';
  switch (name) {
    case 'shopping-cart':
      return <ShoppingCart className={cls} />;
    case 'shopping-bag':
      return <ShoppingBag className={cls} />;
    case 'warehouse':
      return <Warehouse className={cls} />;
    case 'package':
      return <Package className={cls} />;
    case 'plane':
      return <Plane className={cls} />;
  }
}

export function HomePage() {
  const [activeFlow, setActiveFlow] = useState<'order' | 'shipping'>('order');
  const heroWaUrl = buildWhatsAppUrl(
    'Halo Ms.LiyuGo! Saya mau tanya & titip belanja produk dari Indonesia.'
  );

  const subNavItems = [
    { href: '#layanan', label: 'Layanan' },
    { href: '#tentang', label: 'Tentang' },
    { href: '#cara-order', label: 'Cara Order' },
    { href: '#pengiriman', label: 'Pengiriman' },
    { href: '#testimoni', label: 'Testimoni' },
    { href: '#warehouse', label: 'Warehouse' },
  ];

  return (
    <div className="overflow-x-clip">
      {/* SUB-NAV JUMP TO SECTION */}
      <nav
        aria-label="Navigasi bagian halaman beranda"
        className="sticky top-[65px] z-30 border-b border-pink-border/60 bg-cream/90 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-4 py-2.5 sm:justify-center sm:px-6">
          {subNavItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 rounded-full border border-pink-border/70 bg-white px-3.5 py-1 text-xs font-semibold text-cocoa-muted transition-colors hover:border-pink hover:bg-pink-soft hover:text-pink"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* 1. HERO SECTION */}
      <section className="relative bg-cream pt-10 pb-16 sm:pt-14 sm:pb-24">
        {/* Soft Pastel Background Blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-pink-soft/80 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-12 right-0 h-80 w-80 rounded-full bg-yellow-soft/70 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-pink-border bg-white px-4 py-1.5 text-xs font-semibold text-pink shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              Jakarta-Based Personal Shopper &bull; Since {BRAND.since}
            </div>

            <h1 className="font-display text-3xl leading-[1.15] font-bold tracking-tight text-cocoa sm:text-5xl lg:text-[3.4rem]">
              {BRAND.heroHeadline}{' '}
              <span className="relative inline-block text-pink">
                {BRAND.heroHighlight}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-0 h-2.5 w-full -rotate-1 rounded-full bg-yellow/80 -z-10"
                />
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-cocoa-muted sm:text-lg">
              <strong className="font-semibold text-cocoa">{BRAND.slogan}</strong>{' '}
              Layanan jastip, checkout marketplace, warehouse Jakarta, repacking, hingga
              pengiriman ke Singapura, Malaysia, dan seluruh dunia.
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href={heroWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-pink px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-pink-hover hover:shadow-lg sm:w-auto sm:text-base"
              >
                <MessageCircle className="h-5 w-5" />
                Order via WhatsApp
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/rates"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-pink-border bg-white px-6 py-3.5 text-sm font-semibold text-cocoa transition-colors hover:bg-pink-soft hover:text-pink sm:w-auto sm:text-base"
              >
                Kategori & Biaya
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-cocoa-muted sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-pink" />
                100% Produk Original
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-pink" />
                Bisa Drop Paket Warehouse
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-pink" />
                Kirim SG, MY & Worldwide
              </span>
            </div>
          </motion.div>

          {/* Right Mascot Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative mx-auto w-full max-w-[300px] sm:max-w-md lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-[2.2rem] border-2 border-pink-border bg-cream-soft p-3 shadow-lg">
              <img
                src="/ms-liyu-hero.webp"
                alt="Ms.LiyuGo Personal Shopper Illustration"
                className="aspect-square w-full rounded-[1.7rem] object-cover"
              />
            </div>

            {/* Floating Pastel Badge */}
            <div className="absolute -bottom-4 left-4 flex items-center gap-2.5 rounded-2xl border border-amber-200 bg-yellow-soft px-4 py-2.5 shadow-md sm:-left-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-pink">
                <Heart className="h-4 w-4 fill-pink" />
              </span>
              <div className="leading-tight">
                <p className="text-xs font-bold text-cocoa">Jastip & Warehouse</p>
                <p className="text-[11px] font-medium text-cocoa-muted">
                  Jakarta Barat, Indonesia
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. OUR SERVICES */}
      <section id="layanan" className="scroll-mt-32 bg-white/70 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-soft px-4 py-1 text-xs font-bold tracking-wide text-pink uppercase">
              <Heart className="h-3 w-3 fill-pink" />
              Our Services
              <Heart className="h-3 w-3 fill-pink" />
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-cocoa sm:text-4xl">
              Semua Kebutuhan Belanja Indo dalam Satu Tempat
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICES.map((service, idx) => (
              <div
                key={service.id}
                className="group flex flex-col rounded-3xl border border-pink-border/80 bg-white p-5 shadow-xs transition-all hover:-translate-y-1 hover:border-pink hover:shadow-md"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                    idx % 2 === 0
                      ? 'bg-pink-soft text-pink'
                      : 'bg-yellow-soft text-amber-700'
                  }`}
                >
                  <ServiceIcon name={service.iconName} />
                </div>
                <h3 className="font-display mt-4 text-lg font-bold text-cocoa">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cocoa-muted">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT & TARGET PELANGGAN */}
      <section id="tentang" className="scroll-mt-32 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <span className="inline-block rounded-full bg-yellow-soft px-4 py-1 text-xs font-bold text-amber-800">
              Tentang Ms.LiyuGo
            </span>
            <h2 className="font-display text-3xl font-bold text-cocoa sm:text-4xl">
              Belanja dari Luar Negeri Jadi Lebih Mudah & Terpercaya
            </h2>
            <p className="text-base leading-relaxed text-cocoa-muted">
              <strong className="text-cocoa">Ms.LiyuGo</strong> adalah layanan jastip,
              checkout marketplace, warehouse, repacking, dan pengiriman internasional
              berbasis Jakarta, Indonesia. Kami membantu pelanggan di luar negeri
              mendapatkan produk dari Indonesia dengan lebih mudah, mulai dari proses
              pembelian hingga pengiriman ke negara tujuan.
            </p>
            <p className="text-base leading-relaxed text-cocoa-muted">
              Selain pengiriman internasional, Ms.LiyuGo juga melayani jastip lokal dan
              permintaan produk tertentu sesuai kebutuhan pelanggan.
            </p>

            {/* Quick Category Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  to="/rates"
                  className="rounded-full border border-pink-border bg-white px-3.5 py-1.5 text-xs font-semibold text-cocoa transition-colors hover:bg-pink-soft hover:text-pink"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-pink-border bg-white p-6 shadow-sm sm:p-8 lg:col-span-6">
            <h3 className="font-display text-xl font-bold text-cocoa">
              Cocok untuk Kamu yang:
            </h3>
            <ul className="mt-5 space-y-4">
              {TARGET_CUSTOMERS.map((point, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-pink-soft text-xs font-bold text-pink">
                    {index + 1}
                  </span>
                  <span className="text-sm leading-relaxed text-cocoa-muted sm:text-base">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-pink-border/60 pt-5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-sm font-bold text-pink hover:underline"
              >
                Kirim request produkmu sekarang
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW TO ORDER & SHIPPING FLOW */}
      <section id="cara-order" className="scroll-mt-32 bg-white/70 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-soft px-4 py-1 text-xs font-bold tracking-wide text-pink uppercase">
              <Heart className="h-3 w-3 fill-pink" />
              How to Order?
              <Heart className="h-3 w-3 fill-pink" />
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-cocoa sm:text-4xl">
              Alur Jelas dari Pesan Sampai Paket Tiba
            </h2>

            {/* Tab Switcher */}
            <div className="mt-6 inline-flex rounded-full border border-pink-border bg-cream p-1.5">
              <button
                type="button"
                onClick={() => setActiveFlow('order')}
                className={`rounded-full px-5 py-2 text-xs font-bold transition-all sm:text-sm ${
                  activeFlow === 'order'
                    ? 'bg-pink text-white shadow-xs'
                    : 'text-cocoa-muted hover:text-cocoa'
                }`}
              >
                1. Alur Order Barang
              </button>
              <button
                type="button"
                onClick={() => setActiveFlow('shipping')}
                className={`rounded-full px-5 py-2 text-xs font-bold transition-all sm:text-sm ${
                  activeFlow === 'shipping'
                    ? 'bg-pink text-white shadow-xs'
                    : 'text-cocoa-muted hover:text-cocoa'
                }`}
              >
                2. Alur Warehouse & Kirim
              </button>
            </div>
          </div>

          <div className="mt-10">
            {activeFlow === 'order' ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {ORDER_FLOW.map((item) => (
                  <div
                    key={item.step}
                    className="relative rounded-3xl border border-pink-border bg-white p-6 shadow-xs"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-pink-soft font-display text-base font-bold text-pink">
                      {item.step}
                    </span>
                    <h3 className="font-display mt-4 text-lg font-bold text-cocoa">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-cocoa-muted">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {SHIPPING_FLOW.map((item) => (
                  <div
                    key={item.step}
                    className="relative rounded-3xl border border-amber-200 bg-white p-5 shadow-xs"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-yellow-soft font-display text-base font-bold text-amber-800">
                      {item.step}
                    </span>
                    <h3 className="font-display mt-4 text-base font-bold text-cocoa">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-cocoa-muted">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. SHIPPING INFORMATION */}
      <section id="pengiriman" className="scroll-mt-32 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-[2rem] border border-pink-border bg-pink-soft/60 p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-pink shadow-xs">
                  <Plane className="h-3.5 w-3.5" />
                  Shipping Information
                </span>
                <h2 className="font-display mt-3 text-2xl font-bold text-cocoa sm:text-3xl">
                  Estimasi Pengiriman Internasional
                </h2>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-pink shadow-xs transition-colors hover:bg-pink hover:text-white"
              >
                Tanya Ongkir Negara Tujuan
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SHIPPING_ZONES.map((zone) => (
                <div
                  key={zone.id}
                  className="rounded-2xl border border-pink-border/70 bg-white p-5 shadow-xs"
                >
                  <div className="text-3xl">{zone.flag}</div>
                  <h3 className="font-display mt-3 text-lg font-bold text-cocoa">
                    {zone.region}
                  </h3>
                  <p className="mt-1 inline-block rounded-full bg-yellow-soft px-3 py-0.5 text-xs font-bold text-amber-800">
                    {zone.eta}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-cocoa-muted">
                    {zone.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. REAL CUSTOMER TESTIMONIALS */}
      <TestimonialsSection />

      {/* 7. WAREHOUSE & CLOSING CTA */}
      <section id="warehouse" className="scroll-mt-32 py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <WarehouseCard />
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-amber-200 bg-gradient-to-br from-yellow-soft via-cream-soft to-pink-soft p-6 shadow-sm sm:p-8 lg:col-span-6">
            <div className="space-y-4">
              <span className="font-script text-3xl font-bold text-pink">
                {BRAND.closingTagline}
              </span>
              <h2 className="font-display text-2xl font-bold text-cocoa sm:text-3xl">
                Punya Barang Incaran dari Indonesia?
              </h2>
              <p className="text-sm leading-relaxed text-cocoa-muted sm:text-base">
                Cukup kirim foto atau link produknya via WhatsApp. Ms.Liyu siap bantu
                carikan, checkout, repacking di warehouse Jakarta, hingga kirim aman ke
                rumahmu!
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={heroWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-pink px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-pink-hover"
              >
                <MessageCircle className="h-4 w-4" />
                Chat WhatsApp Sekarang
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-pink-border bg-white px-6 py-3.5 text-sm font-semibold text-cocoa transition-colors hover:bg-pink-soft hover:text-pink"
              >
                Isi Form Order Cepat
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
