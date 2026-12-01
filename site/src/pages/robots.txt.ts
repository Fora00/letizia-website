import type { APIRoute } from 'astro';
import { absoluteUrl, robotsTxt } from '@factory/common';
import { site } from '../site.config';
import { isDemo, url } from '../lib/path';

// From the factory (AI crawlers named and allowed, sitemap index), plus the
// image sitemap: the studio photos are not discoverable from sitemap-index.xml.
// A preview build is closed to every crawler. No trailing slash on this route:
// Astro 7 404s `/robots.txt/`.
export const GET: APIRoute = () => {
  const body = isDemo
    ? 'User-agent: *\nDisallow: /\n'
    : robotsTxt(site, { sitemapPath: url('/sitemap-index.xml') }) +
      `Sitemap: ${absoluteUrl(site, url('/sitemap-images.xml'))}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
