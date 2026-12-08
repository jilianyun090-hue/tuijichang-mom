import type { ArticleMeta } from '@/types/atlas';
import { conversionArticles } from './articles/conversion';
import { brandArticles } from './articles/brands';
import { clientArticles } from './articles/clients';
import { techArticles } from './articles/tech';

export const articles: ArticleMeta[] = [
  ...conversionArticles,
  ...brandArticles,
  ...clientArticles,
  ...techArticles,
];

export function getArticleBySlug(slug: string): ArticleMeta | undefined {
  return articles.find((a) => a.slug === slug);
}
