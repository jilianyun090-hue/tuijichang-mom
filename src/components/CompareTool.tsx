import { useEffect, useMemo, useState } from 'react';
import { Trash2, AlertTriangle } from 'lucide-react';
import type { ProviderRecord } from '@/types/atlas';
import ProviderBadge from './ProviderBadge';

interface CompareToolProps {
  providers: ProviderRecord[];
}

export default function CompareTool({ providers }: CompareToolProps) {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(['jilianyun', 'guangnianti', 'dalaoyun']);
  const [billingFilter, setBillingFilter] = useState<'all' | 'monthly' | 'yearly' | 'payg'>('all');
  const [clientFilter, setClientFilter] = useState<string>('all');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ids = params.get('ids');
    if (ids) {
      const valid = ids
        .split(',')
        .map((s) => s.trim())
        .filter((s) => providers.some((p) => p.slug === s))
        .slice(0, 4);
      if (valid.length > 0) setSelectedSlugs(valid);
    }
  }, [providers]);

  const compared = useMemo(
    () =>
      selectedSlugs
        .map((slug) => providers.find((p) => p.slug === slug))
        .filter((p): p is ProviderRecord => Boolean(p)),
    [selectedSlugs, providers]
  );

  const availableToAdd = useMemo(
    () => providers.filter((p) => !selectedSlugs.includes(p.slug) && p.status !== 'suspended_reported'),
    [providers, selectedSlugs]
  );

  const addProvider = (slug: string) => {
    if (!slug || selectedSlugs.includes(slug) || selectedSlugs.length >= 4) return;
    setSelectedSlugs((prev) => [...prev, slug]);
  };

  const removeProvider = (slug: string) => {
    setSelectedSlugs((prev) => prev.filter((s) => s !== slug));
  };

  const computeCostPerGB = (p: ProviderRecord) => {
    if (!p.plans || p.plans.length === 0) return '待核实';
    const first = p.plans[0];
    if (first.price === null || first.trafficGB === null || first.trafficGB === 0) return '待核实';
    return `¥${(first.price / first.trafficGB).toFixed(2)} / GB`;
  };

  const formatAnnualDisplay = (p: ProviderRecord) => {
    if (!p.plans || p.plans.length === 0) return '待核实';
    const yearly = p.plans.find((pl) => pl.billingCycle === '年付');
    if (!yearly || yearly.price === null) return '待核实';
    const monthlyEq = (yearly.price / 12).toFixed(2);
    return `折合 ¥${monthlyEq}/月（实际一次性支付 ¥${yearly.price}）`;
  };

  return (
    <div className="space-y-6">
      {/* 筛选与添加栏 */}
      <div className="atlas-card p-4 sm:p-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <span>添加对比（最多 4 家）：</span>
            <select
              aria-label="选择要添加的机场梯子"
              value=""
              disabled={selectedSlugs.length >= 4}
              onChange={(e) => addProvider(e.target.value)}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-xs text-[var(--text-primary)] disabled:opacity-50"
            >
              <option value="">
                {selectedSlugs.length >= 4 ? '已达上限（4 家）' : '+ 选择机场梯子...'}
              </option>
              {availableToAdd.map((p) => (
                <option key={p.id} value={p.slug}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <span>计费周期：</span>
            <select
              value={billingFilter}
              onChange={(e) => setBillingFilter(e.target.value as typeof billingFilter)}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-xs text-[var(--text-primary)]"
            >
              <option value="all">全部周期</option>
              <option value="monthly">月付</option>
              <option value="yearly">年付（含一次性实付）</option>
              <option value="payg">按量不限时</option>
            </select>
          </div>

          <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <span>客户端筛选：</span>
            <select
              value={clientFilter}
              onChange={(e) => setClientFilter(e.target.value)}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-xs text-[var(--text-primary)]"
            >
              <option value="all">全部客户端</option>
              <option value="Clash">Clash Verge Rev / Mihomo</option>
              <option value="Shadowrocket">Shadowrocket</option>
              <option value="v2rayN">v2rayN</option>
            </select>
          </div>
        </div>

        <div className="text-xs text-[var(--text-muted)]">
          当前已选 <strong className="text-[var(--text-primary)]">{compared.length}</strong> / 4 家
        </div>
      </div>

      {/* 横向对比表 */}
      <div className="atlas-card overflow-x-auto">
        <table className="w-full min-w-[680px] text-left border-collapse">
          <thead>
            <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70">
              <th className="p-4 text-xs font-semibold text-[var(--text-muted)] w-44">对比维度</th>
              {compared.map((p) => (
                <th key={p.id} className="p-4 align-top">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <ProviderBadge
                        name={p.name}
                        size="sm"
                        accent={p.relationship === 'featured' ? 'electric' : 'cyan'}
                      />
                      <div>
                        <a
                          href={`/providers/${p.slug}/`}
                          className="text-sm font-bold text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
                        >
                          {p.name}
                        </a>
                        <div className="text-[11px] text-[var(--text-muted)]">
                          {p.relationship === 'featured' ? '重点评测' : '常规收录'}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeProvider(p.slug)}
                      aria-label={`移除 ${p.name}`}
                      className="rounded-lg p-1 text-[var(--text-muted)] hover:text-rose-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--border-subtle)] text-xs">
            <tr>
              <td className="p-4 font-medium text-[var(--text-secondary)]">核验状态</td>
              {compared.map((p) => (
                <td key={p.id} className="p-4 text-[var(--text-primary)] font-mono-tech">
                  {p.verifiedAt ?? '待核验'}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-medium text-[var(--text-secondary)]">入门价格 / 流量</td>
              {compared.map((p) => (
                <td key={p.id} className="p-4 text-[var(--text-primary)]">
                  {p.plans?.[0]?.price ? `¥${p.plans[0].price} / ${p.plans[0].trafficGB ?? '?'} GB` : '待核实'}
                </td>
              ))}
            </tr>

            {(billingFilter === 'all' || billingFilter === 'yearly') && (
              <tr>
                <td className="p-4 font-medium text-[var(--text-secondary)]">年付折算（含一次性实付）</td>
                {compared.map((p) => (
                  <td key={p.id} className="p-4 text-[var(--text-secondary)]">
                    {formatAnnualDisplay(p)}
                  </td>
                ))}
              </tr>
            )}

            <tr>
              <td className="p-4 font-medium text-[var(--text-secondary)]">每 GB 成本</td>
              {compared.map((p) => (
                <td key={p.id} className="p-4 font-mono-tech text-[var(--text-primary)]">
                  {computeCostPerGB(p)}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-medium text-[var(--text-secondary)]">客户端兼容性</td>
              {compared.map((p) => {
                const list = p.clients?.filter((c) =>
                  clientFilter === 'all' ? true : c.name.toLowerCase().includes(clientFilter.toLowerCase())
                );
                return (
                  <td key={p.id} className="p-4 space-y-1">
                    {list && list.length > 0 ? (
                      list.map((c) => (
                        <div key={c.name} className="flex items-center gap-1.5">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              c.status === 'supported'
                                ? 'bg-emerald-400'
                                : c.status === 'conditional'
                                ? 'bg-amber-400'
                                : 'bg-slate-400'
                            }`}
                          />
                          <span className="text-[var(--text-primary)]">{c.name}</span>
                          <span className="text-[10px] text-[var(--text-muted)]">
                            ({c.status === 'conditional' ? '存在限制线索' : c.status === 'supported' ? '支持' : '待核实'})
                          </span>
                        </div>
                      ))
                    ) : (
                      <span className="text-[var(--text-muted)]">待核实</span>
                    )}
                  </td>
                );
              })}
            </tr>

            <tr>
              <td className="p-4 font-medium text-[var(--text-secondary)]">在线设备 / 退款政策</td>
              {compared.map((p) => (
                <td key={p.id} className="p-4 text-[var(--text-secondary)]">
                  <div>设备：{p.deviceLimit ?? '待核实'}</div>
                  <div className="mt-1">退款：{p.refundPolicy ?? '待核实'}</div>
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-medium text-[var(--text-secondary)]">本站实测评分</td>
              {compared.map((p) => (
                <td key={p.id} className="p-4 font-mono-tech text-[var(--text-muted)]">
                  {p.testReports?.score ?? '暂无足够样本（不打分）'}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-medium text-[var(--text-secondary)]">主要局限与风险提示</td>
              {compared.map((p) => (
                <td key={p.id} className="p-4 space-y-1 text-[var(--text-secondary)]">
                  {p.limitations.map((lim, i) => (
                    <div key={i} className="flex items-start gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{lim}</span>
                    </div>
                  ))}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
