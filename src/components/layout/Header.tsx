'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ShoppingBag, ChevronDown } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { CurrencySelector } from '@/components/layout/CurrencySelector';
import { whatsappLink } from '@/lib/utils';

type NavItem = {
  href: string;
  label: string;
  children?: { href: string; label: string }[];
};

/* 4 top-level tabs. "Vendor Kits" + "Free Checklist" nest under Products;
   "Upcoming Events" nests under About. Routes are unchanged — only the
   navigation grouping changed. */
const navItems: NavItem[] = [
  { href: '/', label: 'Home' },
  {
    href: '/products',
    label: 'Products',
    children: [
      { href: '/products', label: 'All Products' },
      { href: '/christmas', label: 'Christmas Tins' },
      { href: '/vendor-kits', label: 'Vendor Kits' },
      { href: '/checklist', label: 'Free Checklist' },
    ],
  },
  {
    href: '/about',
    label: 'About',
    children: [
      { href: '/about', label: 'Our Story' },
      { href: '/events', label: 'Upcoming Events' },
    ],
  },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  // Desktop dropdown open state — driven by hover, click/tap, and keyboard focus
  // so the menus are reachable on touch devices (not hover-only).
  const [desktopGroup, setDesktopGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const { totalItems, setIsOpen } = useCart();

  const closeMobile = () => {
    setMobileOpen(false);
    setOpenGroup(null);
  };

  // Close the desktop dropdown on outside click and on Escape.
  useEffect(() => {
    if (!desktopGroup) return;
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setDesktopGroup(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDesktopGroup(null);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [desktopGroup]);

  return (
    <header className="sticky top-0 z-50 bg-cc-cream/92 backdrop-blur-md border-b-[3px] border-cc-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[72px]">
          <Link href="/" className="flex items-center gap-3" onClick={closeMobile}>
            <Image
              src="/flexicon.webp"
              alt="Crown Crumb JA"
              width={46}
              height={46}
              className="rounded-[11px] border-2 border-cc-ink"
              priority
            />
            <span className="font-heading text-base sm:text-lg leading-[0.9] uppercase text-cc-ink hidden sm:block">
              Crown<br />Crumb
            </span>
          </Link>

          {/* Desktop nav */}
          <nav ref={navRef} className="hidden lg:flex items-center gap-1">
            {navItems.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setDesktopGroup(item.label)}
                  onMouseLeave={() => setDesktopGroup(null)}
                >
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={desktopGroup === item.label}
                    onClick={() =>
                      setDesktopGroup(
                        desktopGroup === item.label ? null : item.label
                      )
                    }
                    className="flex items-center gap-1 px-3 py-2 text-sm font-extrabold uppercase tracking-wide text-cc-ink hover:text-cc-pink transition-colors"
                  >
                    {item.label}
                    <ChevronDown
                      size={15}
                      className={`transition-transform ${
                        desktopGroup === item.label ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {/* Dropdown — opens on hover, click/tap, or keyboard focus */}
                  <div
                    role="menu"
                    aria-label={item.label}
                    className={`absolute left-0 top-full pt-2 transition-all duration-150 ${
                      desktopGroup === item.label
                        ? 'opacity-100 visible translate-y-0'
                        : 'opacity-0 invisible translate-y-1'
                    }`}
                  >
                    <div className="min-w-[210px] bg-cc-cream border-[3px] border-cc-ink rounded-2xl shadow-[6px_6px_0_var(--cc-ink)] overflow-hidden">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          role="menuitem"
                          tabIndex={desktopGroup === item.label ? 0 : -1}
                          onClick={() => setDesktopGroup(null)}
                          className="block px-4 py-3 text-sm font-bold uppercase text-cc-ink hover:bg-cc-lime focus:bg-cc-lime outline-none transition-colors border-b-2 border-cc-ink/10 last:border-0"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-2 text-sm font-extrabold uppercase tracking-wide text-cc-ink hover:text-cc-pink transition-colors"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <CurrencySelector />
            {/* Cart button */}
            <button
              onClick={() => setIsOpen(true)}
              className="relative p-2 text-cc-ink hover:text-cc-pink transition-colors"
              aria-label="Open cart"
            >
              <ShoppingBag size={22} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-cc-pink text-white text-xs font-bold rounded-full flex items-center justify-center border border-cc-ink">
                  {totalItems}
                </span>
              )}
            </button>

            {/* CTA — WhatsApp-first ordering */}
            <a
              href={whatsappLink("Hi Crown Crumb! I'm interested in your products.")}
              target="_blank"
              rel="noopener noreferrer"
              className="cc-btn cc-btn-wa hidden md:inline-flex !py-2.5 !px-5 !text-[13px]"
            >
              💬 Order pon WhatsApp
            </a>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-cc-ink hover:text-cc-pink transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu — accordion */}
      {mobileOpen && (
        <div className="lg:hidden bg-cc-cream border-t-[3px] border-cc-ink animate-fade-in-up">
          <nav className="px-4 py-4 space-y-1">
            {navItems.map((item) =>
              item.children ? (
                <div key={item.label} className="border-b-2 border-cc-ink/10 pb-1">
                  <button
                    onClick={() =>
                      setOpenGroup(openGroup === item.label ? null : item.label)
                    }
                    className="w-full flex items-center justify-between px-4 py-3 text-base font-extrabold uppercase text-cc-ink"
                    aria-expanded={openGroup === item.label}
                  >
                    {item.label}
                    <ChevronDown
                      size={18}
                      className={`transition-transform ${
                        openGroup === item.label ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openGroup === item.label && (
                    <div className="pl-3 pb-2 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={closeMobile}
                          className="block px-4 py-2.5 text-sm font-bold uppercase text-cc-ink/80 hover:text-cc-pink rounded-lg hover:bg-cc-lime/40 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMobile}
                  className="block px-4 py-3 text-base font-extrabold uppercase text-cc-ink hover:text-cc-pink hover:bg-cc-lime/40 rounded-lg transition-colors"
                >
                  {item.label}
                </Link>
              )
            )}
            <a
              href={whatsappLink("Hi Crown Crumb! I'm interested in your products.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobile}
              className="cc-btn cc-btn-wa w-full mt-3"
            >
              💬 Order pon WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
