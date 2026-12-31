import '../globals.css';
import { SharedHead, fontClasses, siteMetadata } from '@/lib/site-shell';
import { Header } from '@/components/layout/Header';
import { Marquee } from '@/components/layout/Marquee';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppButton } from '@/components/layout/WhatsAppButton';
import { DeeDeeWidget } from '@/components/chat/DeeDeeWidget';
import { CartProvider } from '@/context/CartContext';
import { CartDrawer } from '@/components/cart/CartDrawer';

export const metadata = siteMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fontClasses} h-full antialiased`}
    >
      <head>
        <SharedHead />
      </head>
      <body className="min-h-full flex flex-col bg-crown-dark text-crown-white">
        <CartProvider>
          <Marquee />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
          <DeeDeeWidget />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
