import type {Metadata} from 'next';
import {Playfair_Display, Plus_Jakarta_Sans} from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Luxaura — Luxury Fragrances & Signature Scents',
  description:
    "Explore Luxaura's curated collection of luxury Eau de Parfum fragrances, best sellers, atelier story, and bespoke scent consultations.",
  openGraph: {
    title: 'Luxaura — Luxury Fragrances & Signature Scents',
    description:
      "Explore Luxaura's curated collection of luxury Eau de Parfum fragrances, best sellers, atelier story, and bespoke scent consultations.",
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Luxaura — Luxury Fragrances & Signature Scents',
    description:
      "Explore Luxaura's curated collection of luxury Eau de Parfum fragrances, best sellers, atelier story, and bespoke scent consultations.",
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/remixicon@4.5.0/fonts/remixicon.css"
        />
      </head>
      <body className="bg-[#f7f9fb] text-[#161b22] antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
