import type { Metadata } from 'next';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource-variable/manrope';
import './globals.css';
import { Footer, Navigation } from '@/components/chrome';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Toco Strong Media 868 | Website Concept', template: '%s | Toco Strong Media 868' },
  description: 'From mas on the road to the crowd at the lime. Photography and videography across Trinidad and Tobago.',
  openGraph: {
    type: 'website', locale: 'en_TT', siteName: 'Toco Strong Media 868 Website Concept',
    title: 'Toco Strong Media 868', description: 'Carnival photo albums and event reels from Trinidad and Tobago.',
    images: [{ url: '/media/branding/social.webp', width: 1200, height: 630, alt: 'Toco Strong Media 868 website concept' }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: false, follow: false },
  icons: { icon: '/media/branding/icon.svg' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-TT"><body>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation />
    <main id="main" tabIndex={-1}>{children}</main>
    <Footer />
  </body></html>;
}
