import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd, { orgJsonLd, websiteJsonLd } from '@/components/JsonLd';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://falcon-tv-iptv.com'),
  title: {
    default: 'Falcon TV IPTV | 57,000+ Channels in 4K',
    template: '%s | Falcon TV IPTV',
  },
  description:
    'Premium IPTV in the USA: 57,000+ live channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League, HBO, Showtime, Starz. Free 24-hour trial.',
  keywords: ['falcon tv iptv', 'falcon tv', 'falcon tv review', 'iptv usa', 'iptv 4k 8k usa', 'iptv free trial', 'falcon tv price'],
  alternates: {
    canonical: 'https://falcon-tv-iptv.com/',
    languages: { en: 'https://falcon-tv-iptv.com/' },
  },
  other: { 'msvalidate.01': 'E37583D7AAC066138F23618DBD2D9E87' },
  openGraph: {
    type: 'website',
    url: 'https://falcon-tv-iptv.com/',
    siteName: 'Falcon TV IPTV',
    title: 'Falcon TV IPTV | 57,000+ Channels in 4K',
    description: '57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League. Free 24-hour trial.',
    images: [{ url: '/hero-falcon.jpg', width: 1600, height: 900, alt: 'Watch premium IPTV in 4K at home in the USA' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Falcon TV IPTV | 57,000+ Channels in 4K',
    description: '57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. Free 24-hour trial.',
    images: ['/hero-falcon.jpg'],
  },
  icons: { icon: [{ url: '/favicon.ico' }, { url: '/logo-falcon.svg', type: 'image/svg+xml' }], apple: '/logo-falcon.svg' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={[orgJsonLd(), websiteJsonLd()]} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
