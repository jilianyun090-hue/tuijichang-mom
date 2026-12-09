import { useMemo, useState } from 'react';
import { ArrowUpDown, CheckSquare, ExternalLink, Scale, ShieldAlert, Sparkles } from 'lucide-react';
import type { ProviderRecord } from '@/types/atlas';
import ProviderBadge from './ProviderBadge';
import { trackProviderAction } from '@/lib/analytics';

interface RankingsBoardProps {
  providers: ProviderRecord[];
  pageType?: string;
}

export default function RankingsBoard({ providers, pageType = 'rankings' }: RankingsBoardProps) {
  const [mode, setMode] = useState<'featured' | 'objective'>('featured');
  const [objectiveSort, setObjectiveSort] = useState<'score' | 'name' | 'verified'>('score');
  const [statusFilter, setStatusFilter] = useState<'public' | 'all'>('public');
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(['jilianyun', 'guangnianti', 'kuaili']);

  const getEntryLabel = (p: ProviderRecord): string => {
    if (!p.plans || p.plans.length === 0) return '待核实';
    const monthly = p.plans
      .filter((pl) => pl.billingCycle === '月付' && pl.price !== null)
      .sort((a, b) => (a.price ?? 9999) - (b.price ?? 9999));
    const target = monthly[0] ?? p.plans[0];
    if (target.price === null) return '试用 / 待核实';
    const suffix = target.billingCycle === '月付' ? '/月' : target.billingCycle === '年付' ? '/年' : '';
    return `¥${target.price}${suffix}${target.trafficGB ? ` (${target.trafficGB}GB)` : ''}`;
  };

  const filteredList = useMemo(() => {
    const base = providers.filter((p) => {
      if (statusFilter === 'public') {
        return p.status !== 'review_required' && p.status !== 'suspended_reported';
      }
      return true;
    });

    if (mode === 'featured') {
      return base.slice().sort((a, b) => a.displayOrder - b.displayOrder);
    }

    // 客观数据榜：按用户所选指标排序
    return base.slice().sort((a, b) => {
      if (objectiveSort === 'score') {
        const sa = a.testReports?.score ?? -1;
        const sb = b.testReports?.score ?? -1;
        if (sa !== sb) return sb - sa;
        return a.name.localeCompare(b.name, 'zh-CN');
      }
      if (objectiveSort === 'verified') {
        const va = a.verifiedAt ? 1 : 0;
        const vb = b.verifiedAt ? 1 : 0;
        if (va !== vb) return vb - va;
        return a.name.localeCompare(b.name, 'zh-CN');
      }
      return a.name.localeCompare(b.name, 'zh-CN');
    });
  }, [providers, mode, objectiveSort, statusFilter]);

  const toggleCompare = (slug: string) => {
    setSelectedSlugs((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= 4) return prev;
      return [...prev, slug];
    });
  };

  return (
    <div className="space-y-6">
      {/* 双轨控制栏 */}
      <div className="atlas-card p-4 sm:p-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="榜单模式切换">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'featured'}
            onClick={() => setMode('featured')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
              mode === 'featured'
                ? 'bg-[var(--accent-electric)] text-white'
                : 'bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>编辑精选排序（重点评测）</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mode === 'objective'}
            onClick={() => setMode('objective')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
              mode === 'objective'
                ? 'bg-[var(--accent-cyan)] text-slate-950'
                : 'bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <ArrowUpDown className="w-4 h-4" />
            <span>客观数据榜（按实测指标）</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {mode === 'objective' && (
            <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
              <span>排序指标：</span>
              <select
                value={objectiveSort}
                onChange={(e) => setObjectiveSort(e.target.value as typeof objectiveSort)}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1.5 text-xs text-[var(--text-primary)]"
              >
                <option value="score">实测综合分（暂无样本按名称）</option>
                <option value="verified">核验完成度</option>
                <option value="name">品牌拼音/名称排序</option>
              </select>
            </label>
          )}

          <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <span>显示范围：</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1.5 text-xs text-[var(--text-primary)]"
            >
              <option value="public">已公开收录（{providers.filter((p) => p.status !== 'review_required' && p.status !== 'suspended_reported').length} 家）</option>
              <option value="all">含人工复核与停运提示（{providers.length} 家）</option>
            </select>
          </label>
        </div>
      </div>

      {/* 模式说明条 */}
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-nebula)]/60 px-4 py-3 text-xs text-[var(--text-secondary)]">
        {mode === 'featured' ? (
          <span>
            <strong className="text-[var(--accent-electric)]">编辑精选排序说明：</strong>
            前八位重点序列依次为极连云、光年梯、快狸、大佬云、速界、瞬云、环球梯、神行加速，其余服务商随机排列；存在异常线索或停运风险的条目默认隔离不公开。
          </span>
        ) : (
          <span>
            <strong className="text-[var(--accent-cyan)]">客观数据榜说明：</strong>
            本视图完全基于实测样本与核验指标独立排序。当前所有品牌尚处于实测样本采集期，综合分暂不打分（显示「待实测」）。
          </span>
        )}
      </div>

      {/* 列表 */}
      <div className="space-y-3">
        {filteredList.map((p, idx) => {
          const isFeatured = p.relationship === 'featured' && mode === 'featured';
          const inCompare = selectedSlugs.includes(p.slug);
          const isReview = p.status === 'review_required' || p.status === 'suspended_reported';

          return (
            <article
              key={p.id}
              className={`atlas-card atlas-card-glow p-4 sm:p-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between ${
                isFeatured ? 'border-[var(--border-strong)]' : ''
              }`}
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="flex flex-col items-center gap-1 shrink-0 pt-0.5">
                  <span className="font-mono-tech text-xs font-bold text-[var(--text-muted)]">
                    #{String(idx + 1).padStart(2, '0')}
                  </span>
                  <ProviderBadge
                    name={p.name}
                    size="md"
                    accent={isFeatured ? 'electric' : isReview ? 'neutral' : 'cyan'}
                  />
                </div>

                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`/providers/${p.slug}/`}
                      className="text-base font-bold text-[var(--text-primary)] hover:text-[var(--accent-cyan)] transition-colors"
                    >
                      {p.name}
                    </a>

                    {p.relationship === 'featured' && (
                      <span className="rounded-full bg-[var(--tone-electric-bg)] border border-[#5271FF]/40 px-2.5 py-0.5 text-[11px] font-medium text-[var(--tone-electric-text)]">
                        重点评测
                      </span>
                    )}

                    {p.status === 'suspended_reported' && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--tone-danger-bg)] border border-[var(--tone-danger-border)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--tone-danger-text)]">
                        <ShieldAlert className="w-3 h-3" />
                        第三方停运风险（暂不公开）
                      </span>
                    )}

                    {p.status === 'review_required' && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--tone-warning-bg)] border border-[var(--tone-warning-border)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--tone-warning-text)]">
                        <ShieldAlert className="w-3 h-3" />
                        人工复核队列
                      </span>
                    )}
                  </div>

                  <p className="text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-2">
                    {p.summary}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[var(--text-muted)] font-mono-tech">
                    <span>起步套餐: {getEntryLabel(p)}</span>
                    {p.couponCode && (
                      <span className="text-[var(--accent-cyan)]">优惠码: {p.couponCode}</span>
                    )}
                    <span>实测评分: {p.testReports?.score ?? '待实测 (样本不足)'}</span>
                    <span>核验状态: {p.verifiedAt ?? '待核验'}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleCompare(p.slug)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                    inCompare
                      ? 'border-[var(--accent-cyan)] bg-[var(--accent-cyan)]/15 text-[var(--accent-cyan)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <CheckSquare className="w-3.5 h-3.5" />
                  <span>{inCompare ? '已选对比' : '加入对比'}</span>
                </button>

                <a
                  href={`/providers/${p.slug}/`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <span>品牌档案</span>
                </a>

                {p.publishLink ? (
                  <a
                    href={p.registrationUrl}
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    onClick={() =>
                      trackProviderAction({
                        provider_id: p.id,
                        placement: mode === 'objective' ? 'objective' : p.relationship,
                        page_type: pageType,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-electric)] px-3 py-2 text-xs font-semibold text-white hover:opacity-95"
                  >
                    <span>参考注册入口</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span
                    title="待完成官方信息核验后开放"
                    className="inline-flex items-center gap-1 rounded-xl border border-dashed border-[var(--border-subtle)] px-3 py-2 text-[11px] text-[var(--text-muted)]"
                  >
                    入口待核验确认
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* 底部悬浮对比抽屉 */}
      {selectedSlugs.length > 0 && (
        <div className="sticky bottom-4 z-30 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-secondary)]/95 backdrop-blur-xl p-4 shadow-2xl flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Scale className="w-4 h-4 text-[var(--accent-cyan)]" />
            <span className="font-semibold text-[var(--text-primary)]">
              对比篮（{selectedSlugs.length}/4）：
            </span>
            {selectedSlugs.map((slug) => {
              const item = providers.find((p) => p.slug === slug);
              return (
                <button
                  key={slug}
                  type="button"
                  onClick={() => toggleCompare(slug)}
                  className="rounded-lg bg-[var(--surface-nebula)] border border-[var(--border-subtle)] px-2.5 py-1 text-xs text-[var(--text-primary)] hover:border-rose-400"
                >
                  {item?.name || slug} ×
                </button>
              );
            })}
          </div>

          <a
            href={`/compare/?ids=${selectedSlugs.join(',')}`}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-cyan)] px-4 py-2 text-xs font-bold text-slate-950 hover:opacity-95 shrink-0"
          >
            <span>进入横向对比</span>
          </a>
        </div>
      )}
    </div>
  );
}
