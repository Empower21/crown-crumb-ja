import type { Metadata } from 'next';
import './globals.css';
import { fontClasses } from '@/lib/site-shell';

export const metadata: Metadata = { title: 'Page not found | Crown Crumb JA' };

// The site has two root layouts, so an unknown address needs a page of its own.
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${fontClasses} h-full antialiased`}>
      <body className="flex min-h-full flex-col items-center justify-center gap-6 bg-crown-dark px-6 text-center text-crown-white">
        <h1 className="font-heading text-5xl">Page not found</h1>
        <p className="max-w-md">That page moved or never set up shop here.</p>
        <div className="flex flex-wrap justify-center gap-6 font-bold underline">
          {/* Plain links: each of these loads a different root layout. */}
          {[['/', 'Home'], ['/products', 'Products'], ['/contact', 'Contact']].map(([href, label]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </div>
      </body>
    </html>
  );
}
