import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Space_Grotesk, Space_Mono } from 'next/font/google';
import PixelCursor from '@/app/PixelCursor';
import './globals.css';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', display: 'swap', weight: ['700', '800'] });
const body = Space_Grotesk({ subsets: ['latin'], variable: '--font-body', display: 'swap', weight: ['400', '500'] });
const mono = Space_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap', weight: ['400', '700'] });

const TITLE = 'Rafa Inamdar, computer engineer';
const DESCRIPTION = 'Rafa Inamdar is a computer engineer who builds things that predict, and then tests how far to trust them.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  icons: { icon: '/favicon.svg' },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website' },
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
        {children}
        <PixelCursor />
      </body>
    </html>
  );
}
