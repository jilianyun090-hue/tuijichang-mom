import { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, Search, ShieldAlert } from 'lucide-react';
import type { ProviderRecord } from '@/types/atlas';
import ProviderBadge from './ProviderBadge';
import { trackProviderAction } from '@/lib/analytics';

interface HomeMasterTableProps {
  providers: ProviderRecord[];
}

type FilterKey = 'all' | 'dedicated' | 'budget' | 'payg' | 'coupon';

function getMonthlyPlan(p: ProviderRecord) {
  if (!p.plans || p.plans.length === 0) return null;
  return (
    p.plans
      .filter((pl) => pl.billingCycle === '月付' && pl.price !== null)
      .sort((a, b) => (a.price ?? 9999) - (b.price ?? 9999))[0] ?? null
  );
}

function getAnnualPlan(p: ProviderRecord) {
  if (!p.plans || p.plans.length === 0) return null;
  return (
    p.plans
      .filter((pl) => pl.billingCycle === '年付' && pl.price !== null)
      .sort((a, b) => (a.price ?? 9999) - (b.price ?? 9999))[0] ?? null
  );
}

function getPaygPlan(p: ProviderRecord) {
  if (!p.plans || p.plans.length === 0) return null;
  return p.plans.find((pl) => pl.billingCycle === '不限时' && pl.price !== null) ?? null;
}

function getUnitPriceText(p: ProviderRecord): string {
  const m = getMonthlyPlan(p);
  if (!m || m.price === null || !m.trafficGB || m.trafficGB <= 0) return '待核实';
  return `¥${(m.price / m.trafficGB).toFixed(2)}/GB`;
}

export default function HomeMasterTable({ providers }: HomeMasterTableProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [query, setQuery] = useState('');
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const counts = useMemo(() => {
    return {
      all: providers.length,
      dedicated: providers.filter((p) => p.lineTypes?.some((lt) => /IPLC|IEPL|专线/i.test(lt))).length,
      budget: providers.filter((p) => {
        const m = getMonthlyPlan(p);
        return m && m.price !== null && m.price <= 20;
      }).length,
      payg: providers.filter((p) => Boolean(getPaygPlan(p))).length,
      coupon: providers.filter((p) => Boolean(p.couponCode)).length,
    };
  }, [providers]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return providers.filter((p) => {
      if (filter === 'dedicated' && !p.lineTypes?.some((lt) => /IPLC|IEPL|专线/i.test(lt))) {
        return false;
      }
      if (filter === 'budget') {
        const m = getMonthlyPlan(p);
        if (!m || m.price === null || m.price > 20) return false;
      }
      if (filter === 'payg' && !getPaygPlan(p)) {
        return false;
      }
      if (filter === 'coupon' && !p.couponCode) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        p.name,
        p.slug,
        ...(p.aliases || []),
        ...(p.lineTypes || []),
        ...(p.protocols || []),
        p.couponCode || '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [providers, filter, query]);

  const handleCopy = async (slug: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedSlug(slug);
      setTimeout(() => {
        setCopiedSlug((prev) => (prev === slug ? null : prev));
      }, 1800);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  };

  const tabs: { key: FilterKey; label: string; count: number }[] = [
    { key: 'all', label: '全部公开', count: counts.all },
    { key: 'dedicated', label: 'IPLC/IEPL 专线', count: counts.dedicated },
    { key: 'budget', label: '月付 ≤ ¥20', count: counts.budget },
    { key: 'payg', label: '按量不限时', count: counts.payg },
    { key: 'coupon', label: '含优惠码', count: counts.coupon },
  ];

  return (
    <div className="space-y-4">
      {/* 筛选栏 + 搜索 */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="按场景筛选机场梯子">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setFilter(t.key)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors border ${
                filter === t.key
                  ? 'bg-[var(--accent-electric)] text-white border-[var(--accent-electric)]'
                  : 'bg-[var(--bg-primary)]/80 text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span>{t.label}</span>
              <span className={`font-mono-tech text-[10px] ${filter === t.key ? 'text-white/85' : 'text-[var(--text-muted)]'}`}>
                {t.count}
              </span>
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索机场/梯子名称、专线或优惠码..."
            aria-label="筛选对比表服务商"
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] pl-8 pr-3 py-1.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--border-strong)]"
          />
        </div>
      </div>

      {/* 完整公开对比表（SSR 直出全量表格，利好 Bing 收录与摘要提取） */}
      <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)]">
        <table className="w-full min-w-[820px] text-left border-collapse text-xs">
          <caption className="sr-only">
            2026-2027 机场推荐与梯子推荐 {providers.length} 家公开对比总表：含月付入门价、年付最低价、每 GB 成本、专线协议与优惠码
          </caption>
          <thead className="bg-[var(--bg-primary)]/90 text-[var(--text-muted)] border-b border-[var(--border-subtle)]">
            <tr>
              <th scope="col" className="py-3 px-3.5 font-semibold">排名 / 品牌</th>
              <th scope="col" className="py-3 px-3.5 font-semibold">线路与协议特点</th>
              <th scope="col" className="py-3 px-3.5 font-semibold">月付入门价</th>
              <th scope="col" className="py-3 px-3.5 font-semibold">年付最低价</th>
              <th scope="col" className="py-3 px-3.5 font-semibold">月付每 GB</th>
              <th scope="col" className="py-3 px-3.5 font-semibold">优惠码 / 兼容提示</th>
              <th scope="col" className="py-3 px-3.5 font-semibold text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 text-center text-[var(--text-muted)]">
                  没有匹配「{query}」的公开服务商，请清空搜索词或切换分类标签。
                </td>
              </tr>
            ) : (
              filtered.map((p) => {
                const monthly = getMonthlyPlan(p);
                const annual = getAnnualPlan(p);
                const payg = getPaygPlan(p);
                const isCopied = copiedSlug === p.slug;

                return (
                  <tr key={p.id} className="hover:bg-[var(--bg-primary)]/50 transition-colors">
                    <td className="py-3 px-3.5 whitespace-nowrap">
                      <div className="flex items-center gap-2.5">
                        <ProviderBadge
                          name={p.name}
                          size="sm"
                          accent={p.relationship === 'featured' ? 'electric' : 'neutral'}
                        />
                        <div>
                          <a
                            href={`/providers/${p.slug}/`}
                            className="font-bold text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
                          >
                            #{p.displayOrder} {p.name}
                          </a>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            {p.relationship === 'featured' && (
                              <span className="rounded bg-[var(--tone-electric-bg)] px-1.5 py-0.2 text-[10px] text-[var(--tone-electric-text)]">
                                重点评测
                              </span>
                            )}
                            {payg && (
                              <span className="rounded bg-[var(--bg-primary)] border border-[var(--border-subtle)] px-1.5 py-0.2 text-[10px] text-[var(--accent-cyan)]">
                                含不限时
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-3.5 text-[var(--text-secondary)] max-w-[220px]">
                      <div className="truncate">
                        {p.lineTypes && p.lineTypes.length > 0 ? p.lineTypes.slice(0, 2).join(' · ') : '待核实'}
                      </div>
                      {p.protocols && p.protocols.length > 0 && (
                        <div className="text-[10px] font-mono-tech text-[var(--text-muted)] truncate mt-0.5">
                          {p.protocols.slice(0, 3).join(' / ')}
                        </div>
                      )}
                    </td>

                    <td className="py-3 px-3.5 font-mono-tech text-[var(--accent-cyan)] whitespace-nowrap">
                      {monthly && monthly.price !== null
                        ? `¥${monthly.price}/月 (${monthly.trafficGB ?? '?'}GB)`
                        : payg && payg.price !== null
                          ? `不限时 ¥${payg.price} (${payg.trafficGB ?? '?'}GB)`
                          : '待核实'}
                    </td>

                    <td className="py-3 px-3.5 font-mono-tech text-[var(--text-primary)] whitespace-nowrap">
                      {annual && annual.price !== null
                        ? `¥${annual.price}/年 (${annual.trafficGB ?? '?'}GB/月)`
                        : '待核实'}
                    </td>

                    <td className="py-3 px-3.5 font-mono-tech text-[var(--text-secondary)] whitespace-nowrap">
                      {getUnitPriceText(p)}
                    </td>

                    <td className="py-3 px-3.5 text-[var(--text-muted)]">
                      {p.couponCode ? (
                        <button
                          type="button"
                          onClick={() => handleCopy(p.slug, p.couponCode!)}
                          title={`点击复制优惠码 ${p.couponCode}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#5271FF]/35 bg-[var(--tone-electric-bg)] px-2 py-1 font-mono-tech text-[11px] text-[var(--tone-electric-text)] hover:opacity-90"
                        >
                          <span>{p.couponCode}</span>
                          {isCopied ? (
                            <Check className="w-3 h-3 text-[var(--accent-cyan)]" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      ) : p.slug === 'guangnianti' ? (
                        <span className="inline-flex items-center gap-1 text-[11px] text-[var(--tone-warning-text)]">
                          <ShieldAlert className="w-3 h-3 shrink-0" />
                          存在 Clash 限制线索
                        </span>
                      ) : p.couponNote ? (
                        <span>{p.couponNote}</span>
                      ) : (
                        <span>—</span>
                      )}
                    </td>

                    <td className="py-3 px-3.5 whitespace-nowrap text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <a
                          href={`/providers/${p.slug}/`}
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                        >
                          档案
                        </a>
                        <a
                          href={`/compare/?ids=${p.slug}`}
                          className="rounded-lg border border-[var(--border-subtle)] px-2 py-1 text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        >
                          对比
                        </a>
                        {p.publishLink && (
                          <a
                            href={p.registrationUrl}
                            target="_blank"
                            rel="nofollow noopener noreferrer"
                            onClick={() =>
                              trackProviderAction({
                                provider_id: p.id,
                                placement: p.relationship,
                                page_type: 'home_table',
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent-electric)] px-2.5 py-1 text-[11px] font-semibold text-white hover:opacity-95"
                          >
                            <span>官网</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
