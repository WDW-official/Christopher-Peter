import { siteOrigin } from '@/lib/site-url';
import type { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteOrigin();
  return [
    '/',
    '/about-us',
    '/our-programs',
    '/gallery',
    '/get-involved',
    '/who-we-serve',
    '/transparency-partnerships',
    '/contact-us',
    '/privacy-policy',
    '/terms-and-conditions',
  ].map((path) => ({
    url: base + path,
    changeFrequency: 'monthly' as const,
    priority: path === '/' ? 1 : 0.7,
  }));
}
