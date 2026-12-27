import { BRAND_DOMAIN } from '@/lib/constants';

export default function robots() {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || `https://${BRAND_DOMAIN}`).replace(/\/$/, '');

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/guides', '/guides/', '/about', '/contact', '/privacy-policy', '/terms', '/ads.txt'],
        disallow: ['/api/', '/dashboard', '/birthdays', '/profile', '/settings'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
