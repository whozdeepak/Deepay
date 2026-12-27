import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Providers } from '@/components/Providers';
import CookieConsent from '@/components/CookieConsent';
import { BRAND_DOMAIN, BRAND_NAME, BRAND_TAGLINE } from '@/lib/constants';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || `https://${BRAND_DOMAIN}`).replace(/\/$/, '');

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: `${BRAND_NAME} — ${BRAND_TAGLINE}`,
  description:
    'Remember every birthday, create personalized wishes, design digital cards and social stories, and preserve private birthday memories.',
  keywords: [
    'birthday reminder app',
    'birthday wishes generator',
    '9:16 birthday story maker',
    'birthday countdown',
    'Deepay',
  ],
  openGraph: {
    type: 'website',
    title: `${BRAND_NAME} — ${BRAND_TAGLINE}`,
    description:
      'Smart birthday countdowns, personalized wishes, 9:16 social stories, and private celebration memories.',
    url: siteUrl,
    siteName: BRAND_NAME,
    images: [{ url: '/hero-birthday.jpg', alt: `${BRAND_NAME} Birthday Celebration` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND_NAME} — ${BRAND_TAGLINE}`,
    description:
      'Smart birthday countdowns, personalized wishes, 9:16 social stories, and private celebration memories.',
    images: ['/hero-birthday.jpg'],
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/logo2.png', type: 'image/png' },
    ],
    shortcut: '/logo2.png',
    apple: '/logo2.png',
  },
};

export const viewport = {
  themeColor: '#ff6f00',
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('deepay_theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (saved === 'light') {
      document.documentElement.classList.remove('dark');
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {adsenseId ? (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
            crossOrigin="anonymous"
          />
        ) : null}
      </head>
      <body className="font-sans">
        <ThemeProvider>
          <Providers>
            {children}
            <CookieConsent />
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
