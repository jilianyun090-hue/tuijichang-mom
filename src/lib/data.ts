import providersRaw from '@/data/providers.cleaned.json';
import reviewQueueRaw from '@/data/review-queue.json';
import faqClustersRaw from '@/data/faq-clusters.json';
import type { FaqCluster, ProviderRecord } from '@/types/atlas';

export const allProviders: ProviderRecord[] = providersRaw as ProviderRecord[];

export const reviewQueue = reviewQueueRaw as {
  id: string;
  name: string;
  slug: string;
  registrationUrl: string;
  status: string;
  reasons: string[];
}[];

export const faqClusters: FaqCluster[] = faqClustersRaw as FaqCluster[];

/** 前三位重点评测品牌 */
export function getFeaturedProviders(): ProviderRecord[] {
  return allProviders
    .filter((p) => p.relationship === 'featured')
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

/** 获取公开展示名单（排除核验失败/停运风险与待人工复核者） */
export function getPublicProviders(): ProviderRecord[] {
  return allProviders
    .filter((p) => p.status !== 'review_required' && p.status !== 'suspended_reported')
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

/** 获取客观数据榜排序列表（按用户自选指标排序，不受重点评测排序影响） */
export function getObjectiveProviders(): ProviderRecord[] {
  return allProviders
    .filter((p) => p.status !== 'suspended_reported')
    .slice()
    .sort((a, b) => {
      const scoreA = a.testReports?.score ?? -1;
      const scoreB = b.testReports?.score ?? -1;
      if (scoreA !== scoreB) return scoreB - scoreA;
      return a.name.localeCompare(b.name, 'zh-CN');
    });
}

export function getProviderBySlug(slug: string): ProviderRecord | undefined {
  return allProviders.find((p) => p.slug === slug);
}

/**
 * 判断服务商详情页是否应当设为 noindex（与 Sitemap 排除规则保持一致）：
 * - 停运风险或人工复核队列默认不收录
 * - 尚未补充任何套餐、实测数据的非重点占位档案暂不收录，避免产生批量薄页面（Thin Content）
 */
export function isProviderNoindex(provider: ProviderRecord): boolean {
  if (provider.status === 'suspended_reported' || provider.status === 'review_required') {
    return true;
  }
  return (
    provider.status === 'pending_verification' &&
    provider.relationship !== 'featured' &&
    !provider.plans &&
    !provider.testReports
  );
}

export function formatNullable(val: string | number | null | undefined, fallback = '待核实'): string {
  if (val === null || val === undefined || val === '') return fallback;
  return String(val);
}

export function getStatusBadge(status: ProviderRecord['status']): {
  label: string;
  tone: 'cyan' | 'electric' | 'amber' | 'rose';
} {
  switch (status) {
    case 'active_partner':
      return { label: '重点评测（资料核验中）', tone: 'electric' };
    case 'pending_verification':
      return { label: '收录待核验', tone: 'cyan' };
    case 'review_required':
      return { label: '人工复核队列', tone: 'amber' };
    case 'suspended_reported':
      return { label: '第三方停运风险（暂不公开）', tone: 'rose' };
  }
}

export function getReasonLabel(reason: string): string {
  const map: Record<string, string> = {
    http_protocol: '非 HTTPS 明文链接（HTTP）',
    bare_ip: '裸 IP 地址直连',
    non_standard_port: '非标准端口',
    duplicate_domain: '同域名多品牌复用线索',
    unnamed_link: '未命名链接',
    reported_shutdown: '第三方停运/跑路报告',
    suspected_related_shutdown_risk: '疑似关联停运主体风险',
  };
  return map[reason] || reason;
}
