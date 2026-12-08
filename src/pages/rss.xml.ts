import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { articles } from '@/data/articles';
import { SITE_DESCRIPTION, SITE_NAME, getSiteUrl } from '@/lib/seo';

export const GET: APIRoute = ({ site }) => {
  const siteUrl = getSiteUrl(site);
  return rss({
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    site: siteUrl,
    items: articles.map((a) => ({
      title: a.title,
      description: a.description,
      pubDate: new Date(a.updatedAt),
      link: a.canonical,
    })),
    customData: '<language>zh-CN</language>',
  });
};
