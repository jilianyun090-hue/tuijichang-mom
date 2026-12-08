import type { APIRoute } from 'astro';
import { getSiteUrl } from '@/lib/seo';

export const GET: APIRoute = ({ site }) => {
  const siteUrl = getSiteUrl(site);
  const isPreview = import.meta.env.PUBLIC_IS_PREVIEW === 'true';

  const body = isPreview
    ? `User-agent: *\nDisallow: /\n`
    : [
        'User-agent: *',
        'Allow: /',
        'Disallow: /*?ids=*',
        'Disallow: /*?q=*',
        '',
        'User-agent: Bingbot',
        'Allow: /',
        '',
        'User-agent: Googlebot',
        'Allow: /',
        '',
        `Sitemap: ${siteUrl}/sitemap-index.xml`,
        '',
      ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
