import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Mail, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-cc-plum text-cc-lav border-t-[4px] border-cc-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/flexicon.webp"
                alt="Crown Crumb JA"
                width={42}
                height={42}
                className="rounded-[10px] border-2 border-cc-lav"
              />
              <span className="font-heading text-lg text-cc-lime">Crown Crumb JA</span>
            </div>
            <p className="text-sm font-medium leading-relaxed max-w-[300px]">
              Equipping Jamaica&apos;s bakers and pop-up dreamers with premium supplies,
              packaging, and display solutions.
            </p>
            <p className="text-xs font-semibold">
              All prices in <span className="text-cc-lime font-bold">JMD (J$)</span> 🇯🇲
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-heading text-sm text-cc-lime uppercase tracking-wider mb-4">
              Products
            </h3>
            <ul className="space-y-2">
              {[
                { href: '/products', label: 'All Products' },
                { href: '/vendor-kits', label: 'Vendor Kits' },
                { href: '/checklist', label: 'Free Checklist' },
                { href: '/products?category=packaging', label: 'Packaging' },
                { href: '/products?category=display-signage', label: 'Display & Signage' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium hover:text-cc-lime transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-heading text-sm text-cc-lime uppercase tracking-wider mb-4">
              Company
            </h3>
            <ul className="space-y-2">
              {[
                { href: '/about', label: "Danielle's Story" },
                { href: '/events', label: 'Upcoming Events' },
                { href: '/contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium hover:text-cc-lime transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-heading text-sm text-cc-lime uppercase tracking-wider mb-4">
              Talk to us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm font-medium">
                <MapPin size={16} className="text-cc-lime shrink-0" />
                Kingston, Jamaica
              </li>
              <li>
                <a
                  href="mailto:crowncrumb@outlook.com"
                  className="flex items-center gap-2 text-sm font-medium hover:text-cc-lime transition-colors"
                >
                  <Mail size={16} className="text-cc-lime shrink-0" />
                  crowncrumb@outlook.com
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/crowncrumbja"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-medium hover:text-cc-lime transition-colors"
                >
                  <Instagram size={16} className="text-cc-lime shrink-0" />
                  @crowncrumbja
                </a>
              </li>
            </ul>
            <div className="mt-4 p-3 bg-cc-plum-2 rounded-xl border-2 border-cc-lav-deep/40">
              <p className="text-xs">
                <span className="font-bold text-cc-lime">Payment:</span> Cash on Delivery
                &bull; Online Payment
              </p>
              <p className="text-xs mt-1">
                <span className="font-bold text-cc-lime">Delivery:</span> Islandwide across
                Jamaica
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t-2 border-cc-plum-2 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs font-semibold">
          <p>&copy; {new Date().getFullYear()} Crown Crumb JA · Kingston</p>
          <p>
            Founded by <span className="text-cc-lime">Danielle Lawrence</span> in Kingston,
            Jamaica
          </p>
        </div>
      </div>
    </footer>
  );
}
