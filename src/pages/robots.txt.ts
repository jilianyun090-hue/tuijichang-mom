import type { APIRoute } from 'astro';
import { getSiteUrl } from '@/lib/seo';

const AI_CRAWLERS = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'PerplexityBot',
  'Claude-SearchBot',
  'ClaudeBot',
  'Google-Extended',
  'Applebot-Extended',
  'DuckAssistBot',
  'Amazonbot',
  'Meta-ExternalAgent',
];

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
        ...AI_CRAWLERS.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', 'Disallow: /*?ids=*', 'Disallow: /*?q=*', '']),
        `Sitemap: ${siteUrl}/sitemap-index.xml`,
        `# GEO / LLM Index: ${siteUrl}/llms.txt`,
        `# GEO / LLM Full Context: ${siteUrl}/llms-full.txt`,
        '',
      ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
