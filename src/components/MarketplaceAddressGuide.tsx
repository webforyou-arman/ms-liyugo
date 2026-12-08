import { useEffect, useState } from 'react';
import { Check, Copy, MapPin, Maximize2, Smartphone, X } from 'lucide-react';
import formGuideImg from '@/assets/panduan-alamat-form.webp';
import mapGuideImg from '@/assets/panduan-alamat-map.webp';

interface AddressField {
  id: string;
  label: string;
  value: string;
}

const MARKETPLACE_FIELDS: AddressField[] = [
  {
    id: 'nama',
    label: 'Nama Lengkap',
    value: 'Ms.Liyu (nama Customer)',
  },
  {
    id: 'telp',
    label: 'Nomor Telepon',
    value: '(+62) 857-7661-6162',
  },
  {
    id: 'wilayah',
    label: 'Provinsi, Kota, Kecamatan, Kode Pos',
    value: 'DKI JAKARTA, KOTA JAKARTA BARAT, CENGKARENG, 11730',
  },
  {
    id: 'jalan',
    label: 'Nama Jalan, Gedung, No. Rumah',
    value:
      'Masjid Al Maarij, Jalan Jati I No. 40a, RT.2/RW.12, (samping masjid/samping rumah ketua rt002)',
  },
  {
    id: 'detail',
    label: 'Detail Lainnya (Blok / Unit No., Patokan)',
    value: 'Rumah tingkat putih',
  },
];

const GUIDE_IMAGES = [
  {
    id: 'form',
    title: '1. Contoh Isi Form Alamat',
    caption: 'Pastikan setiap kolom diisi sesuai contoh di atas.',
    src: formGuideImg,
    alt: 'Contoh pengisian alamat warehouse Ms.LiyuGo di marketplace',
  },
  {
    id: 'map',
    title: '2. Titik Pinpoint Peta',
    caption: 'Arahkan pin lokasi di Jl. Jati / Jl. Jati 1 (atas Jl. Jati Raya).',
    src: mapGuideImg,
    alt: 'Zoom titik lokasi pinpoint peta warehouse Ms.LiyuGo',
  },
];

export function MarketplaceAddressGuide() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [zoomedIndex, setZoomedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (zoomedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedIndex(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedIndex]);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const zoomedItem = zoomedIndex !== null ? GUIDE_IMAGES[zoomedIndex] : null;

  return (
    <section
      id="panduan-alamat"
      className="mt-12 rounded-3xl border border-pink-border bg-white p-5 shadow-sm sm:p-8"
    >
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-soft px-3.5 py-1 text-xs font-bold text-amber-800">
          <Smartphone className="h-3.5 w-3.5" />
          Panduan Checkout Mandiri
        </span>
        <h2 className="font-display mt-3 text-2xl font-bold text-cocoa sm:text-3xl">
          Cara Setting Alamat di Shopee, TikTok Shop, &amp; Tokopedia
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-cocoa-muted">
          Jika kamu checkout sendiri dari marketplace Indonesia ke warehouse Ms.LiyuGo,
          salin isian per kolom di bawah ini dan sesuaikan titik peta-nya.
        </p>
      </div>

      <div className="mt-7 grid gap-8 lg:grid-cols-12">
        {/* Field-by-field copyable list */}
        <div className="space-y-3 lg:col-span-6">
          {MARKETPLACE_FIELDS.map((field) => {
            const isCopied = copiedId === field.id;
            return (
              <div
                key={field.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-pink-border/70 bg-cream-soft p-3.5 sm:p-4"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold tracking-wide text-pink uppercase">
                    {field.label}
                  </p>
                  <p className="mt-1 break-words text-sm font-medium text-cocoa">
                    {field.value}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(field.id, field.value)}
                  aria-label={`Salin ${field.label}`}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isCopied
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                      : 'border-pink-border bg-white text-cocoa hover:bg-pink-soft hover:text-pink'
                  }`}
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Salin
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Visual screenshots with zoom */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
          {GUIDE_IMAGES.map((img, idx) => (
            <button
              key={img.id}
              type="button"
              onClick={() => setZoomedIndex(idx)}
              className="group flex flex-col overflow-hidden rounded-3xl border border-pink-border bg-cream-soft text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-pink hover:shadow-md"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-white">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute right-2.5 bottom-2.5 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-pink shadow-sm">
                  <Maximize2 className="h-3 w-3" />
                  Zoom
                </span>
              </div>
              <div className="p-3.5">
                <p className="font-display flex items-center gap-1.5 text-sm font-bold text-cocoa">
                  {idx === 1 && <MapPin className="h-3.5 w-3.5 shrink-0 text-pink" />}
                  {img.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-cocoa-muted">
                  {img.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Zoom Modal */}
      {zoomedItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomedIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-pink-border bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-pink-border/60 px-4 py-3">
              <div>
                <p className="font-display text-sm font-bold text-cocoa">
                  {zoomedItem.title}
                </p>
                <p className="text-[11px] text-cocoa-muted">{zoomedItem.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setZoomedIndex(null)}
                aria-label="Tutup preview"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-cocoa hover:bg-pink-soft hover:text-pink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto bg-cream-soft p-2">
              <img
                src={zoomedItem.src}
                alt={zoomedItem.alt}
                className="mx-auto max-h-[75vh] w-auto rounded-2xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
