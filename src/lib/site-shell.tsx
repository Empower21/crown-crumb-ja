// Fonts, metadata and head tags shared by the site's two root layouts:
// app/(home) is the 3D home page, app/(site) is every other page.
import type { Metadata } from 'next';
import { Archivo, Archivo_Black } from 'next/font/google';
import Script from 'next/script';

export const archivo = Archivo({
  variable: '--font-archivo',
  weight: ['500', '600', '700', '800'],
  subsets: ['latin'],
  display: 'swap',
});

export const archivoBlack = Archivo_Black({
  variable: '--font-archivo-black',
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
});

export const siteMetadata: Metadata = {
  title: {
    default:
      'Crown Crumb JA \u2014 Pop-Up Vendor Supplies & Baking Packaging | Kingston, Jamaica',
    template: '%s | Crown Crumb JA',
  },
  description:
    "Equipping Jamaica's bakers and pop-up dreamers. Premium packaging, display fixtures, digital tools, and curated vendor kits. Islandwide delivery. All prices in JMD.",
  keywords: [
    'pop-up supplies Jamaica',
    'baking packaging Kingston',
    'vendor kits Jamaica',
    'bakery supplies Jamaica',
    'food packaging Jamaica',
    'display stands Kingston',
    'Crown Crumb',
    'chalkboard stands Jamaica',
    'dome containers Jamaica',
    'digital signage vendor',
  ],
  authors: [{ name: 'Danielle Lawrence' }],
  creator: 'Crown Crumb JA',
  metadataBase: new URL('https://crown-crumb-ja.vercel.app'),
  openGraph: {
    title: 'Crown Crumb JA \u2014 Pop-Up Vendor Supplies & Baking Packaging',
    description:
      "Equipping Jamaica's bakers and pop-up dreamers with premium packaging, display fixtures, and curated vendor kits. Islandwide delivery.",
    url: '/',
    siteName: 'Crown Crumb JA',
    locale: 'en_JM',
    type: 'website',
    images: [
      {
        url: '/logo.png',
        width: 500,
        height: 500,
        alt: 'Crown Crumb JA Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Crown Crumb JA',
    description:
      'Pop-up vendor supplies and baking packaging in Kingston, Jamaica. All prices in JMD.',
  },
  icons: {
    icon: { url: '/bear-icon.png', type: 'image/png', sizes: '192x192' },
    apple: '/apple-touch-icon.png',
  },
};

const jsonLdString = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Crown Crumb JA',
  description:
    'Pop-up vendor supplies, baking packaging solutions, and display fixtures in Kingston, Jamaica.',
  url: 'https://crown-crumb-ja.vercel.app',
  logo: 'https://crown-crumb-ja.vercel.app/logo.png',
  email: 'crowncrumb@outlook.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Kingston',
    addressCountry: 'JM',
  },
  founder: {
    '@type': 'Person',
    name: 'Danielle Lawrence',
    jobTitle: 'Founder & Creative Director',
  },
  areaServed: 'Jamaica',
  priceCurrency: 'JMD',
  priceRange: '$$',
});

export const fontClasses = `${archivo.variable} ${archivoBlack.variable}`;

export function SharedHead() {
  return (
    <>
      <Script
        id="json-ld"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {jsonLdString}
      </Script>
      <script
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2551705530484163"
        crossOrigin="anonymous"
      />
    </>
  );
}
