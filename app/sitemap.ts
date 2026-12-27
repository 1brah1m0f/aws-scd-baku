import type { MetadataRoute } from 'next';
import { EVENT } from '@/lib/event';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/rules'].map((path) => ({ url: `${EVENT.url}${path}` }));
}
