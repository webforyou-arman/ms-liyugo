import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, Maximize2, X } from 'lucide-react';
import { TESTIMONIALS } from '@/data/testimonialsData';

export function TestimonialsSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % TESTIMONIALS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? TESTIMONIALS[selectedIndex] : null;

  return (
    <section className="bg-white/70 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-soft px-4 py-1 text-xs font-bold tracking-wide text-pink uppercase">
            <Heart className="h-3 w-3 fill-pink" />
            Real Customer Moments
            <Heart className="h-3 w-3 fill-pink" />
          </span>
          <h2 className="font-display mt-3 text-2xl font-bold text-cocoa sm:text-4xl">
            Bukti Pengiriman & Testimoni Asli
          </h2>
          <p className="mt-2 text-sm text-cocoa-muted sm:text-base">
            Geser atau ketuk foto untuk membaca chat kepuasan pelanggan Ms.LiyuGo.
          </p>
        </div>

        {/* Mobile-first horizontal snap carousel, 4-col grid on lg+ */}
        <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:pb-0">
          {TESTIMONIALS.map((item, idx) => (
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
      </div>

      {/* Lightbox Modal */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-pink-border bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-pink-border/60 px-4 py-3">
              <div>
                <p className="font-display text-sm font-bold text-cocoa">
                  {activeItem.customer}
                </p>
                <p className="text-[11px] font-medium text-pink">{activeItem.tag}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Tutup preview"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-cocoa hover:bg-pink-soft hover:text-pink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex-1 overflow-y-auto bg-cream-soft p-2">
              <img
                src={activeItem.image}
                alt={`Testimoni ${activeItem.customer}`}
                className="mx-auto max-h-[68vh] w-auto rounded-2xl object-contain"
              />
            </div>

            <div className="flex items-center justify-between border-t border-pink-border/60 bg-white px-4 py-2.5">
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                  )
                }
                className="inline-flex items-center gap-1 rounded-full border border-pink-border px-3 py-1.5 text-xs font-semibold text-cocoa hover:bg-pink-soft hover:text-pink"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </button>
              <span className="text-xs font-medium text-cocoa-muted">
                {selectedIndex + 1} / {TESTIMONIALS.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % TESTIMONIALS.length)
                }
                className="inline-flex items-center gap-1 rounded-full border border-pink-border px-3 py-1.5 text-xs font-semibold text-cocoa hover:bg-pink-soft hover:text-pink"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
