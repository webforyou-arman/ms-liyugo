import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Copy, MapPin, PackageCheck } from 'lucide-react';
import { BRAND } from '@/data/liyugoData';

interface WarehouseCardProps {
  compact?: boolean;
}

export function WarehouseCard({ compact = false }: WarehouseCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.warehouse.fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
      setCopied(false);
    }
  };

  return (
    <div
      className={`rounded-3xl border border-pink-border bg-white shadow-sm ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-yellow-soft text-amber-700">
            <MapPin className="h-5 w-5" />
          </span>
          <div>
            <span className="inline-block rounded-full bg-pink-soft px-3 py-0.5 text-xs font-semibold text-pink">
              Warehouse Jakarta
            </span>
            <h3 className="font-display mt-1 text-lg font-bold text-cocoa sm:text-xl">
              Alamat Drop Paket
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
            copied
              ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
              : 'border-pink-border bg-cream-soft text-cocoa hover:bg-pink-soft hover:text-pink'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Alamat Tersalin!
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Salin Alamat
            </>
          )}
        </button>
      </div>

      <div className="mt-5 rounded-2xl border border-dashed border-pink-border bg-cream-soft p-4 text-sm leading-relaxed text-cocoa sm:p-5">
        <p className="font-bold text-pink">{BRAND.warehouse.recipient}</p>
        <p className="font-medium">{BRAND.warehouse.street}</p>
        <p>{BRAND.warehouse.district}</p>
        <p>{BRAND.warehouse.city}</p>
        <p className="mt-1.5 text-xs font-semibold text-amber-800">
          {BRAND.warehouse.note}
        </p>
      </div>

      <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-cocoa-muted">
        <PackageCheck className="mt-0.5 h-4 w-4 shrink-0 text-pink" />
        <span>
          Pastikan mencantumkan <strong className="text-cocoa">{BRAND.warehouse.recipient}</strong>{' '}
          dan kirimkan nomor resi lokal ke WhatsApp setelah paket dikirim.
        </span>
      </p>

      {!compact && (
        <div className="mt-4 border-t border-pink-border/50 pt-3.5">
          <Link
            to="/contact#panduan-alamat"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-pink hover:underline"
          >
            Lihat panduan setting alamat di Shopee / TikTok / Tokopedia
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
