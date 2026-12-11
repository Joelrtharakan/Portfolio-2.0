import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans, Syne } from 'next/font/google';
import './globals.css';
import { site } from '@/lib/site';
import { introInitScript, themeInitScript } from '@/lib/theme-script';
import { cn } from '@/lib/utils';
import Providers from '@/components/providers';
import Header from '@/components/header';
import Footer from '@/components/footer';
import Intro from '@/components/intro';
import Cursor from '@/components/motion/cursor';
import AmbientCanvas from '@/components/3d/ambient-canvas';

// Self-hosted at build time by next/font: no render-blocking request to Google.
const display = Syne({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-display', display: 'swap' });
const editorial = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-editorial', display: 'swap' });
const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

const title = `${site.name} — ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: site.url,
    siteName: site.name,
    title,
    description: site.description,
    locale: 'en_US',
    // TODO(asset): add /og.png (1200×630) in Phase 5.
  },
  twitter: { card: 'summary', title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F5F4F0' },
    { media: '(prefers-color-scheme: dark)', color: '#050507' },
  ],
  colorScheme: 'light dark',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn('dark', display.variable, editorial.variable, sans.variable, mono.variable)}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript + introInitScript }} />
        {/* Without JavaScript, scroll-reveal content must still be visible. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="grain min-h-screen">
        <a
          href="#main"
          className="fixed left-4 top-4 z-skip -translate-y-24 rounded-full bg-foreground px-4 py-2 text-sm text-background transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Intro />
        <Providers>
          <AmbientCanvas />
          <Cursor />
          <Header />
          <main id="main" tabIndex={-1} className="relative z-10 overflow-x-clip outline-none">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
