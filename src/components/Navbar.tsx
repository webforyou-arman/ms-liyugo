import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/data/liyugoData';

const navLinks = [
  { to: '/', label: 'Beranda' },
  { to: '/reviews', label: 'Review' },
  { to: '/rates', label: 'Kategori & Biaya' },
  { to: '/contact', label: 'Kontak & Warehouse' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const waUrl = buildWhatsAppUrl('Halo Ms.LiyuGo! Saya mau tanya/order jastip produk Indonesia.');

  return (
    <header className="sticky top-0 z-40 border-b border-pink-border/70 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-2.5"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-pink-border bg-pink-soft text-pink shadow-xs transition-transform group-hover:scale-105">
            <ShoppingBag className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="font-display text-xl font-bold tracking-tight text-cocoa">
              Ms.<span className="text-pink">LiyuGo</span>
            </span>
            <p className="hidden text-[11px] font-medium text-cocoa-muted sm:block">
              Indonesian Personal Shopper
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-pink-soft text-pink'
                    : 'text-cocoa-muted hover:bg-white/80 hover:text-cocoa'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-pink px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-pink-hover hover:shadow-md"
          >
            <MessageCircle className="h-4 w-4" />
            Order via WA
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-pink-border bg-white text-cocoa lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-pink-border/60 bg-cream-soft px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-3 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-pink-soft text-pink'
                      : 'text-cocoa hover:bg-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-pink px-5 py-3 text-sm font-semibold text-white shadow-sm"
            >
              <MessageCircle className="h-4 w-4" />
              Order via WhatsApp ({BRAND.whatsappDisplay})
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
