import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Space_Grotesk, Space_Mono } from 'next/font/google';
import LoadingScreen from '@/app/LoadingScreen';
import TapStars from '@/app/TapStars';
import './globals.css';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', display: 'swap', weight: ['700', '800'] });
const body = Space_Grotesk({ subsets: ['latin'], variable: '--font-body', display: 'swap', weight: ['400', '500'] });
const mono = Space_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap', weight: ['400', '700'] });

const TITLE = 'Rafa Inamdar, computer engineer';
const DESCRIPTION = 'Computer engineer and ERP consultant.';

// Link previews (WhatsApp, LinkedIn, Slack, iMessage, X...) read these tags.
// The preview image itself is app/opengraph-image.tsx, generated at build time.
export const metadata: Metadata = {
  metadataBase: new URL('https://www.rafainamdar.com'),
  title: TITLE,
  description: DESCRIPTION,
  icons: { icon: '/favicon.svg' },
  alternates: { canonical: '/' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/',
    siteName: 'Rafa Inamdar',
    type: 'website',
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#050507' },
    { media: '(prefers-color-scheme: light)', color: '#f2f0ea' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <LoadingScreen />
        {children}
        <TapStars />
      </body>
    </html>
  );
}
