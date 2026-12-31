import type { Viewport } from 'next';
import '../globals.css';
import './home.css';
import { SharedHead, fontClasses, siteMetadata } from '@/lib/site-shell';
import { CartProvider } from '@/context/CartContext';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { Footer } from '@/components/layout/Footer';

export const metadata = siteMetadata;
export const viewport: Viewport = { viewportFit: 'cover', themeColor: '#241433' };

// The 3D page adds "is-3d" or "no-3d" to <html> itself, hence suppressHydrationWarning.
export default function HomeLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fontClasses} antialiased`} suppressHydrationWarning>
      <head>
        <SharedHead />
      </head>
      <body>
        <CartProvider>
          {children}
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
