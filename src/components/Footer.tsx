import { Link } from 'react-router-dom';
import { Heart, MapPin, MessageCircle, ShoppingBag } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/data/liyugoData';

export function Footer() {
  const waUrl = buildWhatsAppUrl('Halo Ms.LiyuGo! Saya ingin tanya seputar layanan jastip.');

  return (
    <footer className="border-t border-pink-border/70 bg-white/80">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-24 sm:px-6 sm:pb-12">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-pink-border bg-pink-soft text-pink">
                <ShoppingBag className="h-4 w-4" />
              </span>
              <span className="font-display text-xl font-bold text-cocoa">
                Ms.<span className="text-pink">LiyuGo</span>
              </span>
            </div>
            <p className="font-script text-2xl font-bold text-pink">
              {BRAND.closingTagline}
            </p>
            <p className="text-sm leading-relaxed text-cocoa-muted">
              Layanan jastip, checkout marketplace, warehouse Jakarta, repacking, dan
              pengiriman internasional berbasis di Jakarta, Indonesia sejak {BRAND.since}.
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-xs font-semibold">
              <a
                href={BRAND.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-pink-border bg-cream-soft px-3 py-1 text-cocoa hover:border-pink hover:text-pink"
              >
                IG {BRAND.socials.instagram.label}
              </a>
              <a
                href={BRAND.socials.threads.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-pink-border bg-cream-soft px-3 py-1 text-cocoa hover:border-pink hover:text-pink"
              >
                Threads {BRAND.socials.threads.label}
              </a>
              <a
                href={BRAND.socials.tiktokMain.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-pink-border bg-cream-soft px-3 py-1 text-cocoa hover:border-pink hover:text-pink"
              >
                TikTok {BRAND.socials.tiktokMain.label}
              </a>
              <a
                href={BRAND.socials.tiktokAlt.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-pink-border bg-cream-soft px-3 py-1 text-cocoa hover:border-pink hover:text-pink"
              >
                TikTok {BRAND.socials.tiktokAlt.label}
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <h3 className="font-display text-base font-semibold text-cocoa">Navigasi</h3>
            <ul className="space-y-2 text-sm text-cocoa-muted">
              <li>
                <Link to="/" className="transition-colors hover:text-pink">
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="transition-colors hover:text-pink">
                  Galeri Review Pelanggan
                </Link>
              </li>
              <li>
                <Link to="/rates" className="transition-colors hover:text-pink">
                  Kategori Produk &amp; Skema Biaya
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-pink">
                  Form Order &amp; Alamat Warehouse
                </Link>
              </li>
              <li>
                <Link to="/admin" className="transition-colors hover:text-pink">
                  Admin Upload Review
                </Link>
              </li>
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-pink hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp: {BRAND.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>

          {/* Warehouse */}
          <div className="space-y-3">
            <h3 className="font-display text-base font-semibold text-cocoa">
              Warehouse Drop-Off (Jakarta)
            </h3>
            <div className="flex items-start gap-2.5 rounded-2xl border border-pink-border/70 bg-cream-soft p-4 text-sm text-cocoa-muted">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-pink" />
              <div className="space-y-0.5 leading-relaxed">
                <p className="font-semibold text-cocoa">{BRAND.warehouse.recipient}</p>
                <p>{BRAND.warehouse.street}</p>
                <p>{BRAND.warehouse.district}</p>
                <p>{BRAND.warehouse.city}</p>
                <p className="pt-1 text-xs font-medium text-amber-800">
                  {BRAND.warehouse.note}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-pink-border/50 pt-6 text-xs text-cocoa-muted sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1">
            Crafted with <Heart className="h-3.5 w-3.5 fill-pink text-pink" /> for your Indonesian finds
          </p>
        </div>
      </div>
    </footer>
  );
}
