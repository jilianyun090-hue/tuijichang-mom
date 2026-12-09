import { useMemo, useState } from 'react';
import { SlidersHorizontal, AlertCircle, ArrowRight } from 'lucide-react';
import type { ProviderRecord } from '@/types/atlas';
import ProviderBadge from './ProviderBadge';

interface QuickMatcherProps {
  providers: ProviderRecord[];
}

export default function QuickMatcher({ providers }: QuickMatcherProps) {
  const [budget, setBudget] = useState<'low' | 'mid' | 'payg'>('mid');
  const [os, setOs] = useState<'windows' | 'macos' | 'ios' | 'android'>('windows');
  const [purpose, setPurpose] = useState<'ai' | 'streaming' | 'office' | 'backup'>('ai');
  const [linePref, setLinePref] = useState<'any' | 'dedicated' | 'transit'>('any');

  const advice = useMemo(() => {
    const clientMap: Record<string, string> = {
      windows: 'Clash Verge Rev / v2rayN',
      macos: 'Clash Verge Rev / Stash',
      ios: 'Shadowrocket (小火箭) / Stash',
      android: 'FlClash / v2rayNG / Hiddify',
    };
    const purposeNote: Record<string, string> = {
      ai: '使用 ChatGPT / Claude 时建议核对美西、日本或新加坡原生出口，并保持节点相对固定以减少风控。',
      streaming: '流媒体（Netflix / Disney+）并非永久解锁保证，建议优先短周期月付验证。',
      office: '跨境办公与开发建议关注晚高峰丢包率与连接成功率，优先 IPLC/IEPL 或多线 BGP。',
      backup: '应急备用建议选择按量计费、不限时流量包，避免月付浪费。',
    };

    return {
      recommendedClient: clientMap[os],
      note: purposeNote[purpose],
      guideHref:
        purpose === 'ai'
          ? '/recommend/ai-tools/'
          : purpose === 'streaming'
          ? '/recommend/streaming/'
          : budget === 'payg'
          ? '/recommend/pay-as-you-go/'
          : linePref === 'dedicated'
          ? '/recommend/dedicated-line/'
          : '/recommend/airport-2026/',
    };
  }, [budget, os, purpose, linePref]);

  const topCandidates = useMemo(() => {
    const eligible = providers
      .filter((p) => p.status !== 'review_required' && p.status !== 'suspended_reported' && p.plans && p.plans.length > 0)
      .filter((p) => {
        if (budget === 'payg') {
          return p.plans?.some((pl) => pl.billingCycle === '不限时');
        }
        if (budget === 'low') {
          return p.plans?.some((pl) => pl.billingCycle === '月付' && pl.price !== null && pl.price <= 16);
        }
        return true;
      })
      .filter((p) => {
        if (linePref === 'dedicated') {
          return p.lineTypes?.some((lt) => /IPLC|IEPL|专线/i.test(lt));
        }
        if (linePref === 'transit') {
          return p.lineTypes?.some((lt) => /BGP|中转/i.test(lt));
        }
        return true;
      })
      .sort((a, b) => a.displayOrder - b.displayOrder);

    const list = eligible.length >= 3 ? eligible : providers.filter((p) => p.status !== 'review_required' && p.status !== 'suspended_reported' && p.plans);
    return list.slice(0, 3);
  }, [providers, budget, linePref]);

  const verifiedPlanCount = useMemo(
    () => providers.filter((p) => p.plans && p.plans.length > 0).length,
    [providers]
  );

  const getCandidateSummary = (p: ProviderRecord) => {
    if (!p.plans || p.plans.length === 0) return '待核实参数';
    if (budget === 'payg') {
      const payg = p.plans.find((pl) => pl.billingCycle === '不限时');
      if (payg && payg.price !== null) return `不限时 ¥${payg.price} / ${payg.trafficGB ?? '?'}GB`;
    }
    const monthly = p.plans.find((pl) => pl.billingCycle === '月付' && pl.price !== null);
    if (monthly) return `¥${monthly.price}/月 · ${monthly.trafficGB ?? '?'}GB`;
    return `${p.plans.length} 档套餐已收录`;
  };

  return (
    <div className="atlas-card p-6 sm:p-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-[var(--border-subtle)] pb-4">
        <div className="flex items-center gap-2.5">
          <SlidersHorizontal className="w-5 h-5 text-[var(--accent-cyan)]" />
          <h2 className="text-xl font-bold text-[var(--text-primary)]">快速按需选购匹配器</h2>
        </div>
        <span className="text-xs text-[var(--text-muted)]">
          基于当前已核实资料与客户端生态生成建议 · 资料不足项已明确标注
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">计费与预算偏好</label>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value as typeof budget)}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2.5 text-sm text-[var(--text-primary)]"
          >
            <option value="low">经济月付（入门低门槛）</option>
            <option value="mid">均衡主力（稳定优先）</option>
            <option value="payg">按量不限时（低频备用）</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">主力设备系统</label>
          <select
            value={os}
            onChange={(e) => setOs(e.target.value as typeof os)}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2.5 text-sm text-[var(--text-primary)]"
          >
            <option value="windows">Windows 桌面端</option>
            <option value="macos">macOS 苹果电脑</option>
            <option value="ios">iOS (iPhone / iPad)</option>
            <option value="android">Android 安卓手机</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">核心使用场景</label>
          <select
            value={purpose}
            onChange={(e) => setPurpose(e.target.value as typeof purpose)}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2.5 text-sm text-[var(--text-primary)]"
          >
            <option value="ai">AI 工具（ChatGPT / Claude / Cursor）</option>
            <option value="streaming">海外流媒体（Netflix / Disney+）</option>
            <option value="office">跨境办公与开发协作</option>
            <option value="backup">防失联应急备用</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">传输线路倾向</label>
          <select
            value={linePref}
            onChange={(e) => setLinePref(e.target.value as typeof linePref)}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2.5 text-sm text-[var(--text-primary)]"
          >
            <option value="any">综合匹配（不限线路）</option>
            <option value="dedicated">IPLC / IEPL 专线优先</option>
            <option value="transit">BGP 公网中转性价比</option>
          </select>
        </div>
      </div>

      {/* 匹配结果与透明度说明 */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 p-4 space-y-2.5">
          <div className="text-xs font-mono-tech text-[var(--accent-cyan)]">推荐客户端组合</div>
          <div className="text-base font-semibold text-[var(--text-primary)]">{advice.recommendedClient}</div>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{advice.note}</p>
          <a
            href={advice.guideHref}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-electric)] hover:underline pt-1"
          >
            <span>阅读对应场景选购指南</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="lg:col-span-7 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono-tech text-[var(--accent-aurora)]">
              按当前筛选条件匹配的推荐档案（已补全 {verifiedPlanCount} 家套餐）
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {topCandidates.map((p) => (
              <a
                key={p.id}
                href={`/providers/${p.slug}/`}
                className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-nebula)] p-3 hover:border-[var(--border-strong)] transition-colors"
              >
                <ProviderBadge name={p.name} size="sm" accent={p.relationship === 'featured' ? 'electric' : 'cyan'} />
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-[var(--text-primary)]">{p.name}</div>
                  <div className="text-[11px] text-[var(--text-muted)] truncate">{getCandidateSummary(p)}</div>
                </div>
              </a>
            ))}
          </div>

          <div className="flex items-start gap-2 rounded-lg bg-[var(--tone-warning-bg)] border border-[var(--tone-warning-border)] px-3 py-2 text-xs text-[var(--tone-warning-text)]">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[var(--status-warning)]" />
            <span>
              透明说明：全库 {providers.length} 家服务商中已有 {verifiedPlanCount} 家补全套餐与线路资料；三网多时段独立测速样本仍在采集中，未实测前综合分保持「待实测」。
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
