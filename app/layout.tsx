import type { Metadata, Viewport } from 'next';
import './globals.css';

const SITE = 'https://ctrlbuild.vercel.app';
const DESCRIPTION =
  'CTRL Build is a one-day commerce hackathon in Toronto, hosted by RCEO, RCIG and RCVC at Rotman Commerce. February 2027, 10:00 to 20:00. No code required.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: 'CTRL Build: Build boldly',
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE,
    title: 'CTRL Build: Build boldly',
    description: 'A one-day commerce hackathon in Toronto. February 2027, 10:00 to 20:00. No code required.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'CTRL Build. Build it. Pitch it.' }],
  },
  twitter: { card: 'summary_large_image', images: ['/og-image.png'] },
};

export const viewport: Viewport = {
  themeColor: '#EEF3F8',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;600&family=Schibsted+Grotesk:wght@400..900&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
