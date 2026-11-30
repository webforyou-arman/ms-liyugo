import { useState } from 'react';
import { Download, Maximize2, QrCode, ShieldCheck, X } from 'lucide-react';

export function QrisCard() {
  const [zoomed, setZoomed] = useState(false);

  return (
    <section className="rounded-3xl border border-pink-border bg-white p-6 shadow-xs sm:p-8">
      <div className="grid items-center gap-8 md:grid-cols-12">
        {/* Info */}
        <div className="space-y-4 md:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-soft px-3.5 py-1 text-xs font-bold text-amber-800">
            <QrCode className="h-3.5 w-3.5" />
            Metode Pembayaran Resmi
          </span>
          <h2 className="font-display text-2xl font-bold text-cocoa sm:text-3xl">
            Bayar Praktis Pakai QRIS Resmi MS.LIYUGO
          </h2>
          <p className="text-sm leading-relaxed text-cocoa-muted sm:text-base">
            Mendukung pembayaran dari e-wallet &amp; bank Indonesia (GoPay, BCA, Mandiri,
            BNI, BRI, dll) serta aplikasi lintas negara yang mendukung QRIS seperti{' '}
            <strong className="text-cocoa">Maybank2u / DuitNow QR (Malaysia)</strong>.
          </p>

          <div className="rounded-2xl border border-pink-border/70 bg-cream-soft p-4 text-xs leading-relaxed text-cocoa-muted">
            <p className="flex items-start gap-2">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-pink" />
              <span>
                Pastikan nama merchant tertera{' '}
                <strong className="text-cocoa">MS.LIYUGO</strong> (NMID:
                ID1026625559293). Lakukan pembayaran hanya setelah total tagihan
                dikonfirmasi via WhatsApp, lalu kirimkan bukti transfernya.
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href="/qris-ms-liyugo.webp"
              download="QRIS-MS-LIYUGO.webp"
              className="inline-flex items-center gap-2 rounded-full bg-pink px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-all hover:bg-pink-hover sm:text-sm"
            >
              <Download className="h-4 w-4" />
              Simpan Gambar QRIS
            </a>
            <button
              type="button"
              onClick={() => setZoomed(true)}
              className="inline-flex items-center gap-2 rounded-full border border-pink-border bg-cream-soft px-5 py-2.5 text-xs font-semibold text-cocoa transition-colors hover:bg-pink-soft hover:text-pink sm:text-sm"
            >
              <Maximize2 className="h-4 w-4" />
              Perbesar QRIS
            </button>
          </div>
        </div>

        {/* QRIS Preview */}
        <div className="mx-auto w-full max-w-[260px] md:col-span-5">
          <button
            type="button"
            onClick={() => setZoomed(true)}
            className="group relative block w-full overflow-hidden rounded-3xl border-2 border-pink-border bg-cream-soft p-2 shadow-sm transition-all hover:-translate-y-0.5 hover:border-pink hover:shadow-md"
          >
            <img
              src="/qris-ms-liyugo.webp"
              alt="QRIS Resmi MS.LIYUGO"
              loading="lazy"
              className="w-full rounded-2xl object-contain"
            />
            <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-pink shadow-sm">
              <Maximize2 className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>

      {/* Zoom Modal */}
      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomed(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-pink-border bg-white p-3 shadow-2xl"
          >
            <div className="mb-2 flex items-center justify-between px-2 pt-1">
              <span className="font-display text-sm font-bold text-cocoa">
                QRIS Resmi MS.LIYUGO
              </span>
              <button
                type="button"
                onClick={() => setZoomed(false)}
                aria-label="Tutup QRIS"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-cocoa hover:bg-pink-soft hover:text-pink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src="/qris-ms-liyugo.webp"
              alt="QRIS Resmi MS.LIYUGO"
              className="max-h-[75vh] w-full rounded-2xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
