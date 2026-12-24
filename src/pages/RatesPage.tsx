import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronDown,
  MessageCircle,
  Sparkles,
  Tag,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CATEGORIES,
  FAQS,
  RATE_CARDS,
} from '@/data/liyugoData';
import { QrisCard } from '@/components/QrisCard';
import { usePageMeta } from '@/utils/usePageMeta';

export function RatesPage() {
  usePageMeta({
    title: 'Kategori Produk, Biaya Repacking & Pembayaran QRIS — Ms.LiyuGo',
    description:
      'Cek kategori jastip produk Indonesia (parfum HMNS, Mykonos, Velixir, kebaya, pashmina, skincare, snack), biaya repacking Jakarta mulai Rp 1.000, serta pembayaran QRIS resmi Ms.LiyuGo.',
    path: '/rates',
  });
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-soft px-4 py-1 text-xs font-bold text-pink">
            <Tag className="h-3.5 w-3.5" />
            Kategori & Skema Biaya
          </span>
          <h1 className="font-display mt-3 text-3xl font-bold text-cocoa sm:text-5xl">
            Titip Apa Aja dari Indonesia, Biayanya Jelas di Awal
          </h1>
          <p className="mt-4 text-base leading-relaxed text-cocoa-muted">
            Pilih kategori produk incaranmu atau cek skema layanan Ms.LiyuGo. Semua
            rincian harga & ongkir diinformasikan transparan sebelum pembayaran.
          </p>
        </div>

        {/* Kategori Produk */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-cocoa sm:text-3xl">
                Kategori Produk Populer
              </h2>
              <p className="mt-1 text-sm text-cocoa-muted">
                Klik kategori untuk langsung konsultasi atau kirim link produk via WhatsApp.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((cat) => {
              const waUrl = buildWhatsAppUrl(
                `Halo Ms.LiyuGo! Saya mau titip belanja kategori ${cat.name}.`
              );
              return (
                <div
                  key={cat.id}
                  className="flex flex-col justify-between rounded-3xl border border-pink-border bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          cat.badgeColor === 'pink'
                            ? 'bg-pink-soft text-pink'
                            : 'bg-yellow-soft text-amber-800'
                        }`}
                      >
                        {cat.englishLabel}
                      </span>
                      <Sparkles className="h-4 w-4 text-amber-400" />
                    </div>
                    <h3 className="font-display mt-4 text-xl font-bold text-cocoa">
                      {cat.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-cocoa-muted">
                      {cat.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {cat.examples.map((ex) => (
                        <span
                          key={ex}
                          className="rounded-full bg-cream px-2.5 py-1 text-[11px] font-medium text-cocoa-muted"
                        >
                          {ex}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-pink-border bg-cream-soft px-4 py-2.5 text-xs font-bold text-pink transition-colors hover:bg-pink hover:text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Titip {cat.englishLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              );
            })}
          </div>
        </section>

        {/* Skema Biaya */}
        <section>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-2xl font-bold text-cocoa sm:text-3xl">
              Skema Biaya Layanan & Pengiriman
            </h2>
            <p className="mt-2 text-sm text-cocoa-muted">
              Biaya disesuaikan dengan jenis layanan dan berat final paket setelah
              repacking. Tanpa biaya tersembunyi!
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {RATE_CARDS.map((card) => (
              <div
                key={card.id}
                className={`flex flex-col justify-between rounded-3xl border p-6 shadow-xs sm:p-7 ${
                  card.highlight
                    ? 'border-pink bg-gradient-to-br from-white to-pink-soft/50'
                    : 'border-pink-border bg-white'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-bold text-cocoa">
                        {card.title}
                      </h3>
                      <p className="mt-1 text-xs text-cocoa-muted">{card.subtitle}</p>
                    </div>
                    <span className="rounded-full bg-yellow-soft px-3.5 py-1 text-xs font-bold text-amber-800">
                      {card.priceLabel}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {card.details.map((detail, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-cocoa-muted"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-pink" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildWhatsAppUrl(card.waPrompt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-all ${
                    card.highlight
                      ? 'bg-pink text-white hover:bg-pink-hover'
                      : 'border border-pink-border bg-cream-soft text-cocoa hover:bg-pink-soft hover:text-pink'
                  }`}
                >
                  <MessageCircle className="h-4 w-4" />
                  Tanya Rate via WhatsApp
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Metode Pembayaran QRIS */}
        <QrisCard />

        {/* FAQ */}
        <section className="mx-auto max-w-3xl">
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold text-cocoa sm:text-3xl">
              Pertanyaan yang Sering Ditanyakan (FAQ)
            </h2>
          </div>

          <div className="mt-6 space-y-3">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-2xl border border-pink-border bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-cocoa transition-colors hover:bg-cream-soft"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-pink transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-pink-border/50 bg-cream-soft/60 px-5 py-4 text-sm leading-relaxed text-cocoa-muted">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-pink px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-pink-hover"
            >
              Lanjut ke Form Order & Alamat Warehouse
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
