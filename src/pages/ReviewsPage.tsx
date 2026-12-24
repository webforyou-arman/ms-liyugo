import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpDown, Heart, Maximize2, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '@/data/liyugoData';
import { getAllReviews, type ReviewSortOrder } from '@/utils/reviewStore';
import { ReviewLightbox } from '@/components/ReviewLightbox';
import { usePageMeta } from '@/utils/usePageMeta';

const SORT_OPTIONS: { value: ReviewSortOrder; label: string }[] = [
  { value: 'newest', label: 'Terbaru' },
  { value: 'oldest', label: 'Terlama' },
  { value: 'name', label: 'Nama (A–Z)' },
];

export function ReviewsPage() {
  usePageMeta({
    title: 'Testimoni & Bukti Pengiriman Jastip Indonesia — Ms.LiyuGo',
    description:
      'Lihat galeri bukti pengiriman paket dan testimoni asli pelanggan jastip Ms.LiyuGo dari Malaysia, Singapura, dan berbagai negara lainnya.',
    path: '/reviews',
  });
  const [sortOrder, setSortOrder] = useState<ReviewSortOrder>('newest');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const reviews = useMemo(() => getAllReviews(sortOrder), [sortOrder]);
  const waUrl = buildWhatsAppUrl(
    'Halo Ms.LiyuGo! Saya tertarik order setelah melihat review pelanggan.'
  );

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-soft px-4 py-1 text-xs font-bold tracking-wide text-pink uppercase">
            <Heart className="h-3 w-3 fill-pink" />
            All Customer Reviews
            <Heart className="h-3 w-3 fill-pink" />
          </span>
          <h1 className="font-display mt-3 text-3xl font-bold text-cocoa sm:text-5xl">
            Galeri Bukti Pengiriman &amp; Testimoni
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-cocoa-muted sm:text-base">
            Total <strong className="text-cocoa">{reviews.length} testimoni asli</strong>{' '}
            dari pelanggan Indonesia, Malaysia, Singapura, &amp; negara lainnya.
          </p>
        </div>

        {/* Sort Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-pink-border bg-white px-4 py-3 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-bold text-cocoa sm:text-sm">
            <ArrowUpDown className="h-4 w-4 text-pink" />
            <span>Urutkan:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  setSortOrder(opt.value);
                  setSelectedIndex(null);
                }}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                  sortOrder === opt.value
                    ? 'bg-pink text-white shadow-xs'
                    : 'bg-cream-soft text-cocoa-muted hover:bg-pink-soft hover:text-pink'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-pink-border bg-white text-left shadow-xs transition-all hover:-translate-y-1 hover:border-pink hover:shadow-md"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-cream-soft">
                <img
                  src={item.image}
                  alt={`Testimoni ${item.customer}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-pink shadow-sm backdrop-blur-xs">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-block rounded-full bg-yellow-soft px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                      {item.tag}
                    </span>
                    <span className="text-[11px] font-medium text-cocoa-muted">
                      {item.createdAt}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-cocoa-muted">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <p className="mt-3 font-display text-xs font-bold text-cocoa">
                  {item.customer}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 rounded-3xl border border-pink-border bg-pink-soft/50 p-6 text-center">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-pink px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-pink-hover"
          >
            <MessageCircle className="h-4 w-4" />
            Mau Titip Sekarang? Chat WA
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-pink-border bg-white px-6 py-3 text-sm font-semibold text-cocoa hover:bg-cream-soft"
          >
            Isi Form Order Cepat
          </Link>
        </div>
      </div>

      <ReviewLightbox
        items={reviews}
        selectedIndex={selectedIndex}
        onSelect={setSelectedIndex}
      />
    </div>
  );
}
