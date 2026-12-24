import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Maximize2 } from 'lucide-react';
import { getAllReviews } from '@/utils/reviewStore';
import { ReviewLightbox } from '@/components/ReviewLightbox';

export function TestimonialsSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const allReviews = useMemo(() => getAllReviews('newest'), []);
  const latestReviews = useMemo(() => allReviews.slice(0, 8), [allReviews]);

  return (
    <section id="testimoni" className="scroll-mt-20 bg-white/70 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-soft px-4 py-1 text-xs font-bold tracking-wide text-pink uppercase">
            <Heart className="h-3 w-3 fill-pink" />
            Real Customer Moments
            <Heart className="h-3 w-3 fill-pink" />
          </span>
          <h2 className="font-display mt-3 text-2xl font-bold text-cocoa sm:text-4xl">
            8 Bukti Pengiriman &amp; Testimoni Terbaru
          </h2>
          <p className="mt-2 text-sm text-cocoa-muted sm:text-base">
            Geser atau ketuk foto untuk membaca chat kepuasan pelanggan Ms.LiyuGo.
          </p>
        </div>

        {/* Mobile-first horizontal snap carousel, 4-col grid on lg+ */}
        <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:pb-0">
          {latestReviews.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative flex w-[72vw] max-w-[260px] shrink-0 snap-center flex-col overflow-hidden rounded-3xl border border-pink-border bg-white text-left shadow-xs transition-all hover:-translate-y-1 hover:border-pink hover:shadow-md sm:w-[240px] lg:w-auto lg:max-w-none"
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
                  <span className="inline-block rounded-full bg-yellow-soft px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                    {item.tag}
                  </span>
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

        <div className="mt-8 text-center">
          <Link
            to="/reviews"
            className="inline-flex items-center gap-2 rounded-full border border-pink-border bg-white px-6 py-3 text-sm font-bold text-pink shadow-xs transition-all hover:-translate-y-0.5 hover:bg-pink hover:text-white"
          >
            Lihat Semua Review ({allReviews.length})
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <ReviewLightbox
        items={latestReviews}
        selectedIndex={selectedIndex}
        onSelect={setSelectedIndex}
      />
    </section>
  );
}
