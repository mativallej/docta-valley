import type { MetadataRoute } from 'next';
import { SITE } from 'src/config';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/startups', '/members'].map((path) => ({ url: `https://${SITE.origin}${path}` }));
}
