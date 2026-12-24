import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { TestimonialItem } from '@/data/testimonialsData';

interface ReviewLightboxProps {
  items: TestimonialItem[];
  selectedIndex: number | null;
  onSelect: (index: number | null) => void;
}

export function ReviewLightbox({
  items,
  selectedIndex,
  onSelect,
}: ReviewLightboxProps) {
  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelect(null);
      if (e.key === 'ArrowRight') {
        onSelect((selectedIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onSelect((selectedIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, items.length, onSelect]);

  if (selectedIndex === null || !items[selectedIndex]) return null;
  const activeItem = items[selectedIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={() => onSelect(null)}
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
            onClick={() => onSelect(null)}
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
            onClick={() => onSelect((selectedIndex - 1 + items.length) % items.length)}
            className="inline-flex items-center gap-1 rounded-full border border-pink-border px-3 py-1.5 text-xs font-semibold text-cocoa hover:bg-pink-soft hover:text-pink"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Prev
          </button>
          <span className="text-xs font-medium text-cocoa-muted">
            {selectedIndex + 1} / {items.length}
          </span>
          <button
            type="button"
            onClick={() => onSelect((selectedIndex + 1) % items.length)}
            className="inline-flex items-center gap-1 rounded-full border border-pink-border px-3 py-1.5 text-xs font-semibold text-cocoa hover:bg-pink-soft hover:text-pink"
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
