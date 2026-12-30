export const SITE_NAME = '机场推 · jichangtui.mom';
export const SITE_SHORT = '机场推';
export const SITE_DESCRIPTION =
  '2026-2027 机场推荐与梯子推荐指南（机场推 jichangtui.mom）：收录 57 家机场（47 家公开对比），覆盖稳定高速机场、手机电脑翻墙梯子、性价比月付、IEPL/IPLC 专线与 VPN 深度评测，12 月 30 日更新月付入门价与每 GB 单价。';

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

export function buildCollectionPageSchema(params: {
  siteUrl: string;
  name: string;
  description: string;
  path: string;
  dateModified?: string;
  speakableSelectors?: string[];
}) {
  const url = `${params.siteUrl}${params.path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: params.name,
    description: params.description,
    url,
    inLanguage: 'zh-CN',
    dateModified: params.dateModified || '2026-12-30',
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: params.siteUrl,
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: params.speakableSelectors || ['h1', '.atlas-tldr'],
    },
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

export function buildHowToSchema(params: {
  siteUrl: string;
  name: string;
  description: string;
  path: string;
  steps: { name: string; text: string }[];
}) {
  if (!params.steps.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: params.name,
    description: params.description,
    inLanguage: 'zh-CN',
    url: `${params.siteUrl}${params.path}`,
    step: params.steps.map((s, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

export function buildSoftwareApplicationSchema(params: {
  siteUrl: string;
  name: string;
  description: string;
  path: string;
  operatingSystem: string;
  applicationCategory?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: params.name,
    description: params.description,
    url: `${params.siteUrl}${params.path}`,
    operatingSystem: params.operatingSystem,
    applicationCategory: params.applicationCategory || 'UtilitiesApplication',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };
}

export function buildDefinedTermSetSchema(params: {
  siteUrl: string;
  name: string;
  description: string;
  path: string;
  terms: { name: string; description: string; path?: string }[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    name: params.name,
    description: params.description,
    url: `${params.siteUrl}${params.path}`,
    inLanguage: 'zh-CN',
    hasDefinedTerm: params.terms.map((t) => ({
      '@type': 'DefinedTerm',
      name: t.name,
      description: t.description,
      ...(t.path ? { url: `${params.siteUrl}${t.path}` } : {}),
    })),
  };
}
