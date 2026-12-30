import { useState } from 'react';
import { Activity, ShieldCheck, ArrowRight, Sparkles, Zap, Layers } from 'lucide-react';

interface NodeInfo {
  id: string;
  label: string;
  role: string;
  cx: number;
  cy: number;
  detail: string;
  lineType: string;
}

const NODES: NodeInfo[] = [
  {
    id: 'cn-entry',
    label: '本地入口（电信 / 联通 / 移动）',
    role: '用户端',
    cx: 68,
    cy: 135,
    detail: '客户端通过 Rule 分流规则判断：国内流量直连，跨境流量加密封装后发往入口节点。',
    lineType: 'Rule 分流起点',
  },
  {
    id: 'relay',
    label: 'IPLC / IEPL / BGP 中继枢纽',
    role: '传输层',
    cx: 225,
    cy: 74,
    detail: '公网 BGP 中转优化三网入口；IPLC/IEPL 专线则通过运营商内网点对点跨境，避开晚高峰公网拥堵。',
    lineType: '核心传输路由',
  },
  {
    id: 'hk-jp',
    label: '香港 / 日本 / 新加坡落地',
    role: '亚太枢纽',
    cx: 382,
    cy: 108,
    detail: '低延迟亚太枢纽，适合日常网页、开发文档与流媒体；出口 IP 归属决定平台风控表现。',
    lineType: '亚太低延迟',
  },
  {
    id: 'us-eu',
    label: '美西 / 欧洲原生落地',
    role: 'AI / 远端',
    cx: 382,
    cy: 205,
    detail: 'ChatGPT、Claude、Gemini 等 AI 工具常用落地地区，需核对出口 IP 类型（原生/住宅/机房）。',
    lineType: 'AI / 流媒体区域',
  },
];

type ModeKey = 'dedicated' | 'bgp' | 'direct';

const MODE_META: Record<
  ModeKey,
  { name: string; strokeColor: string; dash: string; stability: string; summary: string }
> = {
  dedicated: {
    name: 'IPLC / IEPL 专线示意',
    strokeColor: '#20D9B5',
    dash: '10 6',
    stability: '内网点对点 · 抗晚高峰拥堵',
    summary: '跨境段走运营商内网专线，不经过公网国际出口队列（注：仅作拓扑原理示意，非实时测速）。',
  },
  bgp: {
    name: 'BGP 多线中转示意',
    strokeColor: '#5271FF',
    dash: '6 6',
    stability: '三网优化入口 · 性价比均衡',
    summary: '先接入国内多线 BGP 入口服务器，再经优化路由转发至海外落地节点。',
  },
  direct: {
    name: '普通公网直连示意',
    strokeColor: '#8B5CF6',
    dash: '3 7',
    stability: '无中继转发 · 易受晚高峰波动',
    summary: '本地直接连接海外机房 IP，成本最低但晚高峰丢包与阻断风险显著升高。',
  },
};

export default function NetworkAtlasHero() {
  const [selectedId, setSelectedId] = useState<string>('relay');
  const [mode, setMode] = useState<ModeKey>('dedicated');

  const activeNode = NODES.find((n) => n.id === selectedId) || NODES[1];
  const modeInfo = MODE_META[mode];

  return (
    <section className="relative overflow-hidden border-b border-[var(--border-subtle)] atlas-grid-bg">
      <div className="atlas-container py-10 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* 左侧首屏核心 H1 与 CTA（清晰可读，不被动画遮挡） */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-nebula)]/90 px-3.5 py-1 text-xs font-medium text-[var(--accent-cyan)] shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>2026-2027 机场推荐 &amp; 梯子推荐 · 12 月 30 日更新</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.15]">
              机场推荐与梯子推荐 2026-2027：57 家稳定机场排行与价格对比
            </h1>

            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              拒绝盲盒测评与虚假测速图。我们坚持<strong className="text-[var(--text-primary)]">编辑精选评测</strong>与<strong className="text-[var(--text-primary)]">客观数据榜</strong>双轨对照，完整拆解月付入门价、每 GB 成本、IPLC/IEPL 专线、手机电脑梯子客户端（Clash Verge Rev / 小火箭 / sing-box）与防跑路原则。
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="/rankings/"
                className="atlas-shimmer-btn inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white"
              >
                <span>进入双轨排行榜</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/recommend/ladder/"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-nebula)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-elevated)] transition-colors"
              >
                <Zap className="w-4 h-4 text-[var(--accent-cyan)]" />
                <span>梯子推荐与客户端指南</span>
              </a>
              <a
                href="/compare/"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] px-4 py-3 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <span>4 家横向对比</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[var(--accent-cyan)]" />
                未知参数置 null（不猜测）
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-[var(--accent-aurora)]" />
                57 家品牌档案 · 189 问 FAQ
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[var(--accent-electric)]" />
                Bing &amp; GEO / AEO 结构化知识库
              </span>
            </div>
          </div>

          {/* 右侧交互拓扑实验室（带流动光束 + 模式切换，明确标注示意非实时数据） */}
          <div className="lg:col-span-6">
            <div className="atlas-card atlas-card-glow p-5 sm:p-6 bg-[var(--surface-nebula)]/92 backdrop-blur-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-cyan)]" />
                  <span className="text-xs font-semibold text-[var(--text-primary)]">
                    交互式传输拓扑图谱
                  </span>
                </div>
                <span className="rounded-md bg-[var(--bg-primary)] px-2 py-0.5 font-mono-tech text-[11px] text-[var(--text-muted)] border border-[var(--border-subtle)]">
                  架构示意 · 非实时监控数据
                </span>
              </div>

              {/* 传输模式切换器 */}
              <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="切换线路架构示意">
                {(['dedicated', 'bgp', 'direct'] as ModeKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setMode(key)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-all ${
                      mode === key
                        ? 'bg-[var(--accent-electric)] text-white shadow-sm'
                        : 'bg-[var(--bg-primary)] text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)]'
                    }`}
                  >
                    {MODE_META[key].name}
                  </button>
                ))}
              </div>

              <div className="mt-3 rounded-xl bg-[var(--bg-primary)]/95 border border-[var(--border-subtle)] p-3">
                <svg
                  viewBox="0 0 460 250"
                  className="w-full h-auto"
                  role="img"
                  aria-label="交互式代理传输拓扑示意图，点击节点查看说明"
                >
                  <defs>
                    <linearGradient id="atlasLine" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#5271FF" />
                      <stop offset="50%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#20D9B5" />
                    </linearGradient>
                  </defs>

                  {/* 静态底座轨道 */}
                  <path d="M 68 135 Q 145 85 225 74" fill="none" stroke="rgba(148,163,184,0.18)" strokeWidth="3" />
                  <path d="M 225 74 Q 305 80 382 108" fill="none" stroke="rgba(148,163,184,0.18)" strokeWidth="3" />
                  <path d="M 225 74 Q 300 155 382 205" fill="none" stroke="rgba(148,163,184,0.18)" strokeWidth="2.5" />
                  <path d="M 68 135 Q 220 190 382 205" fill="none" stroke="rgba(148,163,184,0.12)" strokeWidth="1.5" />

                  {/* 流动光束 */}
                  {mode !== 'direct' ? (
                    <>
                      <path
                        d="M 68 135 Q 145 85 225 74"
                        fill="none"
                        stroke="url(#atlasLine)"
                        strokeWidth="2.5"
                        strokeDasharray={modeInfo.dash}
                        className="atlas-flow-line"
                      />
                      <path
                        d="M 225 74 Q 305 80 382 108"
                        fill="none"
                        stroke={modeInfo.strokeColor}
                        strokeWidth="2.5"
                        strokeDasharray={modeInfo.dash}
                        className="atlas-flow-line"
                      />
                      <path
                        d="M 225 74 Q 300 155 382 205"
                        fill="none"
                        stroke="#8B5CF6"
                        strokeWidth="2"
                        strokeDasharray={modeInfo.dash}
                        className="atlas-flow-line"
                      />
                    </>
                  ) : (
                    <path
                      d="M 68 135 Q 220 190 382 205"
                      fill="none"
                      stroke={modeInfo.strokeColor}
                      strokeWidth="2.5"
                      strokeDasharray={modeInfo.dash}
                      className="atlas-flow-line"
                    />
                  )}

                  {/* 节点 */}
                  {NODES.map((node) => {
                    const isActive = node.id === selectedId;
                    return (
                      <g
                        key={node.id}
                        className="cursor-pointer"
                        onClick={() => setSelectedId(node.id)}
                        role="button"
                        tabIndex={0}
                        aria-label={`查看节点：${node.label}`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedId(node.id);
                          }
                        }}
                      >
                        {isActive && (
                          <circle
                            cx={node.cx}
                            cy={node.cy}
                            r="22"
                            fill="rgba(32, 217, 181, 0.16)"
                            className="atlas-node-ring"
                          />
                        )}
                        <circle
                          cx={node.cx}
                          cy={node.cy}
                          r={isActive ? 15 : 11}
                          fill={isActive ? '#3E5BFF' : 'var(--surface-nebula)'}
                          stroke={isActive ? '#20D9B5' : '#5271FF'}
                          strokeWidth={isActive ? 3 : 2}
                        />
                        <text
                          x={node.cx}
                          y={node.cy + 28}
                          textAnchor="middle"
                          className="text-[11px] font-medium fill-[var(--text-primary)]"
                        >
                          {node.role}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* 节点 + 线路详情面板 */}
              <div className="mt-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[var(--text-primary)]">
                    {activeNode.label}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[var(--accent-cyan)]">
                    {modeInfo.stability}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {activeNode.detail}
                </p>
                <div className="pt-1.5 border-t border-[var(--border-subtle)] text-[11px] text-[var(--text-muted)]">
                  当前示意：<strong className="text-[var(--text-primary)]">{modeInfo.name}</strong> — {modeInfo.summary}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
