import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import './home.css';
import './pages.css';
import { Header } from '@/components/chrome';
import { Finale } from '@/components/finale';
import { RouteIris } from '@/components/route-iris';

const board = localFont({
  src: '../node_modules/@fontsource-variable/anybody/files/anybody-latin-standard-normal.woff2',
  variable: '--font-board', weight: '100 900', display: 'swap',
  declarations: [{ prop: 'font-stretch', value: '50% 150%' }],
});
const text = localFont({
  src: '../node_modules/@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2',
  variable: '--font-text', weight: '400 900', display: 'swap',
});

const description = 'Photography and videography for Carnival, J’ouvert and live events across Trinidad and Tobago.';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Toco Strong Media 868 | Website concept', template: '%s | Toco Strong Media 868' },
  description,
  openGraph: {
    type: 'website', locale: 'en_TT', siteName: 'Toco Strong Media 868', title: 'Toco Strong Media 868', description,
    images: [{ url: '/media/branding/social.webp', width: 1200, height: 630, alt: 'Toco Strong Media 868. The road don’t wait.' }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: false, follow: false },
  icons: { icon: '/media/branding/badge-96.png' },
};

export const viewport: Viewport = { themeColor: '#000000' };

// Decides before first paint whether the lens opening plays, so returning visitors never see it flash.
const introCheck = `try{var d=document.documentElement;if(location.pathname==='/'&&!location.hash&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&sessionStorage.getItem('toco-lens')!=='seen')d.dataset.intro='play'}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-TT" className={board.variable + ' ' + text.variable} suppressHydrationWarning><body>
    <script dangerouslySetInnerHTML={{ __html: introCheck }} />
    <a className="skip-link" href="#main">Skip to content</a>
    <Header />
    <main id="main" tabIndex={-1}>{children}</main>
    <Finale />
    <RouteIris />
  </body></html>;
}
