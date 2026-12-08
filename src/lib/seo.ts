export const SITE_NAME = '机场推 · jichangtui.mom';
export const SITE_SHORT = '机场推';
export const SITE_DESCRIPTION =
  '机场推（jichangtui.mom）专注 2026机场推荐、机场排行天梯榜、梯子推荐与 VPN推荐深度评测。坚持编辑精选与客观实测对照、未知参数透明披露。';

export function getSiteUrl(site?: URL): string {
  return (site?.toString() || import.meta.env.PUBLIC_SITE_URL || 'https://jichangtui.mom').replace(/\/$/, '');
}

export function buildWebSiteSchema(siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    alternateName: SITE_SHORT,
    url: siteUrl,
    inLanguage: 'zh-CN',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteUrl}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildOrganizationSchema(siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    alternateName: SITE_SHORT,
    url: siteUrl,
    logo: `${siteUrl}/favicon.svg`,
    description: SITE_DESCRIPTION,
  };
}

export function buildBreadcrumbSchema(
  siteUrl: string,
  items: { name: string; path: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function buildArticleSchema(params: {
  siteUrl: string;
  title: string;
  description: string;
  path: string;
  dateModified: string;
  datePublished?: string;
  author: string;
}) {
  const url = `${params.siteUrl}${params.path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: params.title,
    description: params.description,
    url,
    mainEntityOfPage: url,
    image: `${params.siteUrl}/og-cover.png`,
    datePublished: params.datePublished || params.dateModified,
    dateModified: params.dateModified,
    inLanguage: 'zh-CN',
    author: {
      '@type': 'Organization',
      name: params.author,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${params.siteUrl}/favicon.svg`,
      },
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', '.atlas-tldr'],
    },
  };
}

export function buildItemListSchema(
  siteUrl: string,
  name: string,
  items: { name: string; path: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: `${siteUrl}${item.path}`,
    })),
  };
}

export function buildFaqSchema(faqs: { q: string; a: string }[]) {
  if (!faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}
