import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Menu,
  Moon,
  Search,
  Sun,
  X,
  Compass,
  Cpu,
  Globe,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';

interface NavGroup {
  id: string;
  code: string;
  label: string;
  tagline: string;
  desc: string;
  accent: string;
  items: { title: string; href: string; note: string; badge?: string }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'explore',
    code: '01',
    label: '机场探索',
    tagline: '导航 · 榜单 · 比对',
    desc: '结合编辑精选评测与客观数据榜，支持多维横向比对与按需匹配。',
    accent: 'from-[#5271FF] to-[#20D9B5]',
    items: [
      { title: '排行榜 / 天梯榜', href: '/rankings/', note: '精选评测与客观数据双轨切换', badge: '双轨' },
      { title: '深度测评档案', href: '/reviews/', note: '测试方法、证据来源与局限披露' },
      { title: '按需选购器', href: '/recommend/', note: '按预算、系统与线路偏好匹配' },
      { title: '机场梯子横向对比', href: '/compare/', note: '最多 4 家横向比对每 GB 成本', badge: '交互' },
      { title: '优惠与试用核验', href: '/coupons/', note: '有效期、限制与防坑核查' },
      { title: '57 家品牌档案索引', href: '/providers/', note: '极连云 / 光年梯 / 快狸 / 大佬云实体页', badge: '57家' },
    ],
  },
  {
    id: 'institute',
    code: '02',
    label: '技术研究院',
    tagline: '协议 · 客户端 · 排障',
    desc: '客户端内核演进、IPLC/IEPL 专线拓扑、原生 IP 风控与 189 问知识库。',
    accent: 'from-[#8B5CF6] to-[#5271FF]',
    items: [
      { title: '客户端矩阵', href: '/clients/', note: 'Clash Verge Rev / 小火箭 / sing-box', badge: '6大端' },
      { title: '专线与线路原理', href: '/learn/iplc-vs-iepl/', note: 'IPLC、IEPL、BGP 与直连差异' },
      { title: 'VPN 与代理辨析', href: '/recommend/vpn/', note: 'VPN、机场订阅与 SOCKS5 区别' },
      { title: 'IP 百科与风控', href: '/learn/proxy-ip-types/', note: '原生 IP、住宅 IP 与机房 IP' },
      { title: '技术教程与排障', href: '/learn/', note: '晚高峰排查、订阅泄露应急' },
      { title: '189 问 FAQ 问题库', href: '/faq/', note: '14 大主题聚类与直接答案', badge: '189问' },
    ],
  },
  {
    id: 'resources',
    code: '03',
    label: '全球资源库',
    tagline: 'AI · 网站 · 检测',
    desc: '合规收录常用 AI 工具、效率网站、官方开源客户端与 IP 泄露检测入口。',
    accent: 'from-[#20D9B5] to-[#8B5CF6]',
    items: [
      { title: 'AI 工具导航', href: '/resources/ai/', note: 'ChatGPT、Claude、Gemini、Cursor', badge: 'AI' },
      { title: '精选网站索引', href: '/resources/websites/', note: '搜索、知识、开发与协作入口' },
      { title: '客户端与 APP', href: '/resources/apps/', note: '官方开源仓库与安全下载核对' },
      { title: 'IP 与网络检测工具', href: '/resources/tools/', note: 'IPinfo、WebRTC 泄露与测速', badge: '自检' },
    ],
  },
];

export default function HeaderNav() {
  const [activeGroup, setActiveGroup] = useState<string | null>(null);
  const [hoveredGroup, setHoveredGroup] = useState<string | null>(null);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('light');

  const navRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const saved = document.documentElement.getAttribute('data-theme');
    if (saved === 'light' || saved === 'dark') {
      setTheme(saved);
    }

    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const targetId = activeGroup || hoveredGroup;
    if (!targetId || !trackRef.current) {
      setPillStyle((prev) => ({ ...prev, opacity: 0 }));
      return;
    }
    const btn = btnRefs.current[targetId];
    if (btn) {
      setPillStyle({
        left: btn.offsetLeft,
        width: btn.offsetWidth,
        opacity: 1,
      });
    }
  }, [activeGroup, hoveredGroup]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveGroup(null);
        setHoveredGroup(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveGroup(null);
        setHoveredGroup(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('atlas-theme', next);
    } catch {
      // ignore storage errors
    }
  };

  const openSearch = () => {
    window.dispatchEvent(new CustomEvent('atlas:open-search'));
  };

  const currentGroup = NAV_GROUPS.find((g) => g.id === activeGroup) || null;

  const getIcon = (id: string) => {
    if (id === 'explore') return <Compass className="w-4 h-4 text-[#20D9B5]" />;
    if (id === 'institute') return <Cpu className="w-4 h-4 text-[#8B5CF6]" />;
    return <Globe className="w-4 h-4 text-[#5271FF]" />;
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-2' : 'py-3'
      }`}
    >
      <div className="atlas-container relative">
        {/* 悬浮轨道胶囊栏 */}
        <div
          className={`relative flex h-14 sm:h-16 items-center justify-between gap-3 rounded-2xl border px-3 sm:px-5 transition-all duration-300 ${
            scrolled
              ? 'border-[var(--border-strong)] bg-[var(--bg-secondary)]/90 backdrop-blur-xl shadow-[0_12px_40px_-12px_rgba(8,12,22,0.75)]'
              : 'border-[var(--border-subtle)] bg-[var(--surface-nebula)]/75 backdrop-blur-md'
          }`}
        >
          {/* 顶部流光细线 */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#5271FF]/60 to-transparent"
          />

          {/* Brand */}
          <a
            href="/"
            className="flex items-center gap-2.5 text-[var(--text-primary)] font-semibold tracking-tight shrink-0 group"
          >
            <img
              src="/favicon.svg"
              alt="机场推 Logo"
              width={36}
              height={36}
              className="h-9 w-9 rounded-xl shadow-md transition-transform duration-200 group-hover:scale-105"
            />
            <span className="flex flex-col leading-none">
              <span className="text-sm sm:text-base font-bold flex items-center gap-1.5">
                机场推
                <span className="hidden xl:inline-block h-1.5 w-1.5 rounded-full bg-[#20D9B5]" />
              </span>
              <span className="text-[11px] text-[var(--text-muted)] font-mono-tech font-normal">jichangtui.mom</span>
            </span>
          </a>

          {/* 桌面端三区轨道导航 + 共享滑动极光指示器 */}
          <nav
            ref={trackRef}
            onMouseLeave={() => setHoveredGroup(null)}
            className="relative hidden lg:flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-1"
            aria-label="三区主导航"
          >
            {/* 共享滑动极光指示器 */}
            <span
              aria-hidden="true"
              style={{
                transform: `translateX(${pillStyle.left - 4}px)`,
                width: `${pillStyle.width}px`,
                opacity: pillStyle.opacity,
              }}
              className="pointer-events-none absolute top-1 bottom-1 left-1 rounded-lg bg-gradient-to-r from-[#5271FF]/25 via-[#8B5CF6]/25 to-[#20D9B5]/20 border border-[#5271FF]/40 transition-all duration-200 ease-out"
            />

            {NAV_GROUPS.map((group) => {
              const isOpen = activeGroup === group.id;
              return (
                <button
                  key={group.id}
                  ref={(el) => {
                    btnRefs.current[group.id] = el;
                  }}
                  type="button"
                  aria-expanded={isOpen}
                  onMouseEnter={() => {
                    setHoveredGroup(group.id);
                    setActiveGroup(group.id);
                  }}
                  onClick={() => setActiveGroup(group.id)}
                  className={`relative z-10 flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isOpen ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span className="font-mono-tech text-[11px] font-bold text-[var(--accent-cyan)]">
                    {group.code}
                  </span>
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[var(--accent-cyan)]' : ''
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* 右侧工具区 */}
          <div className="flex items-center gap-2">
            <a
              href="/providers/jilianyun/"
              className="hidden xl:inline-flex items-center gap-1.5 rounded-xl border border-[#5271FF]/35 bg-[var(--tone-electric-bg)] px-3 py-1.5 text-xs font-medium text-[var(--tone-electric-text)] hover:opacity-90 transition-opacity"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#20D9B5]" />
              <span>极连云档案</span>
            </a>

            <button
              type="button"
              onClick={openSearch}
              className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/75 px-3 py-1.5 text-xs sm:text-sm text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
              aria-label="全局搜索"
            >
              <Search className="w-4 h-4 text-[var(--accent-cyan)]" />
              <span className="hidden sm:inline">全局检索</span>
              <kbd className="hidden md:inline-block rounded bg-[var(--surface-nebula)] px-1.5 py-0.5 font-mono-tech text-[10px] text-[var(--text-muted)] border border-[var(--border-subtle)]">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? '切换到浅色模式' : '切换到深空暗色模式'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/75 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-label="打开移动端菜单"
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/75 text-[var(--text-primary)]"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu Panel（绝对定位浮层，不推移下方页面内容） */}
        {currentGroup && (
          <div
            onMouseLeave={() => {
              setActiveGroup(null);
              setHoveredGroup(null);
            }}
            className="hidden lg:block absolute left-4 right-4 md:left-8 md:right-8 top-full mt-2 z-50 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-secondary)]/98 backdrop-blur-2xl shadow-[0_24px_60px_-15px_rgba(8,12,22,0.88)] overflow-hidden atlas-mega-enter"
          >
            <div className={`h-1 w-full bg-gradient-to-r ${currentGroup.accent}`} />
            <div className="p-6 grid grid-cols-12 gap-6 items-start">
              {/* 左侧区域概览 */}
              <div className="col-span-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-5 space-y-3">
                <div className="flex items-center gap-2">
                  {getIcon(currentGroup.id)}
                  <span className="font-mono-tech text-xs text-[var(--accent-cyan)]">{currentGroup.code}</span>
                  <span className="text-base font-bold text-[var(--text-primary)]">{currentGroup.label}</span>
                </div>
                <div className="text-xs font-mono-tech text-[var(--text-muted)]">{currentGroup.tagline}</div>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{currentGroup.desc}</p>
                <div className="pt-2 flex items-center justify-between text-[11px] text-[var(--text-muted)] border-t border-[var(--border-subtle)]">
                  <span>支持键盘方向与 Tab 切换</span>
                  <button
                    type="button"
                    onClick={() => setActiveGroup(null)}
                    className="font-mono-tech text-[var(--accent-cyan)] hover:underline"
                  >
                    ESC 关闭
                  </button>
                </div>
              </div>

              {/* 右侧子项矩阵 */}
              <div className="col-span-8 grid grid-cols-2 gap-3">
                {currentGroup.items.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="group flex items-start justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-nebula)]/80 p-3.5 hover:border-[var(--border-strong)] hover:bg-[var(--surface-elevated)] transition-all"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)] transition-colors">
                          {item.title}
                        </span>
                        {item.badge && (
                          <span className="rounded-md bg-[var(--bg-primary)] px-1.5 py-0.5 font-mono-tech text-[10px] text-[var(--accent-cyan)] border border-[var(--border-subtle)]">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <div className="mt-1 text-xs text-[var(--text-muted)]">{item.note}</div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-cyan)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 mt-0.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden mt-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-secondary)]/98 backdrop-blur-xl max-h-[78vh] overflow-y-auto p-4 space-y-5 shadow-2xl atlas-mega-enter">
            {NAV_GROUPS.map((group) => (
              <div key={group.id} className="space-y-2.5">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
                    {getIcon(group.id)}
                    <span className="font-mono-tech text-[var(--accent-cyan)]">{group.code}</span>
                    <span>{group.label}</span>
                  </div>
                  <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">{group.tagline}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {group.items.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-nebula)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
                    >
                      <div className="font-medium flex items-center justify-between">
                        <span>{item.title}</span>
                        {item.badge && (
                          <span className="font-mono-tech text-[10px] text-[var(--accent-cyan)]">{item.badge}</span>
                        )}
                      </div>
                      <div className="text-xs text-[var(--text-muted)] mt-0.5">{item.note}</div>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
