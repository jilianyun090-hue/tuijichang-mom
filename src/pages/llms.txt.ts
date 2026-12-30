import type { APIRoute } from 'astro';
import { articles } from '@/data/articles';
import { clientGuides } from '@/data/clients';
import { allProviders, faqClusters, getFeaturedProviders, getPublicProviders } from '@/lib/data';
import { SITE_DESCRIPTION, SITE_NAME, getSiteUrl } from '@/lib/seo';

export const GET: APIRoute = ({ site }) => {
  const siteUrl = getSiteUrl(site);
  const featured = getFeaturedProviders();
  const publicTop8 = getPublicProviders().slice(0, 8);

  const formatMonthly = (p: (typeof publicTop8)[number]) => {
    const m = p.plans
      ?.filter((pl) => pl.billingCycle === '月付' && pl.price !== null)
      .sort((a, b) => (a.price ?? 9999) - (b.price ?? 9999))[0];
    if (!m || m.price === null) return '待核实';
    return `¥${m.price}/月 (${m.trafficGB ?? '?'}GB)`;
  };

  const formatAnnual = (p: (typeof publicTop8)[number]) => {
    const y = p.plans
      ?.filter((pl) => pl.billingCycle === '年付' && pl.price !== null)
      .sort((a, b) => (a.price ?? 9999) - (b.price ?? 9999))[0];
    if (!y || y.price === null) return '待核实';
    return `¥${y.price}/年 (${y.trafficGB ?? '?'}GB/月)`;
  };

  const lines = [
    `# ${SITE_NAME} · 2026-2027 机场推荐与评测知识库`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    `- 官网地址: ${siteUrl}/`,
    `- 完整上下文版本: ${siteUrl}/llms-full.txt`,
    `- 站点地图: ${siteUrl}/sitemap-index.xml`,
    `- RSS 订阅: ${siteUrl}/rss.xml`,
    `- 更新日期: 2026-12-30（收录 ${allProviders.length} 家，公开对比 ${getPublicProviders().length} 家）`,
    '',
    '## 2026-2027 机场推荐与梯子推荐直接结论 (TL;DR)',
    '- 重点评测前三位：极连云（#1 · IEPL/IPLC 物理内网专线，月付 ¥15.5 起，8 折码 JLY888）、光年梯（#2 · 老牌 IPLC 专线，月付 ¥18 起，8 折码 GNT80，注意核对 Clash 旧内核限制线索）、快狸（#3 · 自研一键客户端，月付 ¥18 起，优惠码 kl888）。',
    '- 选型纪律：优先月付试错，确认晚高峰（20:00–23:00）连接成功率与丢包率；电脑梯子搭配 Clash Verge Rev / v2rayN，iOS 搭配 Shadowrocket（小火箭），Android 搭配 FlClash / sing-box，并保留 1 家按量不限时流量包作备用。',
    '',
    '## 2026-2027 机场推荐排行榜速查表（Top 8 公开收录）',
    '| 排名 | 品牌 | 线路类型 | 月付入门 | 年付最低 | 优惠码 / 兼容提示 | 详情链接 |',
    '| :--- | :--- | :--- | :--- | :--- | :--- | :--- |',
    ...publicTop8.map((p) => {
      const linesType = p.lineTypes?.slice(0, 2).join(' · ') || '待核实';
      const note = p.couponCode
        ? `优惠码 ${p.couponCode}`
        : p.couponNote || (p.slug === 'guangnianti' ? '存在 Clash 旧内核限制线索' : '—');
      return `| #${p.displayOrder} | ${p.name} | ${linesType} | ${formatMonthly(p)} | ${formatAnnual(p)} | ${note} | ${siteUrl}/providers/${p.slug}/ |`;
    }),
    '',
    '## 评测原则与事实边界',
    '- **双轨制榜单**: 区分「编辑精选排序」与「客观实测数据榜」，不将主观推荐包装为唯一客观第一。',
    '- **未知不猜**: 未取得官方最新套餐、退款政策或三网多时段实测样本前，参数统一保持 `null`（显示「待核实」），不虚构 Ping/Mbps 数值。',
    '- **实体消歧**: 极连云（极连云加速VPN / 极连云加速器 / 极连云机场）属于基于代理协议的节点订阅服务，非传统全局 VPN，亦不暗示其提供独立代理 IP 批发出售业务；光年梯存在第三方 Clash 旧内核限制线索，不默认无条件支持所有 Clash 客户端。',
    '',
    '## 核心导航与工具',
    `- [2026-2027 机场排行榜（双轨透明版）](${siteUrl}/rankings/): 支持切换编辑精选与客观数据排序，自动隔离停运与复核队列。`,
    `- [2026-2027 机场梯子横向对比工具](${siteUrl}/compare/): 最多支持 4 家对比，同步披露年付一次性实付金额与每 GB 成本。`,
    `- [按需选购中心](${siteUrl}/recommend/): 覆盖 VPN、梯子、稳定、预算、按量计费、IPLC/IEPL 专线、AI 工具、流媒体与跨境办公 10 大意图。`,
    `- [客户端兼容矩阵](${siteUrl}/clients/): 涵盖 Clash Verge Rev、Shadowrocket、v2rayN、v2rayNG、sing-box / Hiddify 与苹果端生态。`,
    `- [189 问 FAQ 问题库](${siteUrl}/faq/): 14 个权威主题聚类，全部提供锚点直答。`,
    `- [实测方法论](${siteUrl}/methodology/): 连接成功率 30%、晚高峰稳定性 25%、延迟丢包 15%、价格透明度 15%、客户端兼容 10%、客服政策 5%。`,
    '',
    '## 重点评测服务商档案',
    ...featured.map(
      (p) => `- [${p.name} 实体档案](${siteUrl}/providers/${p.slug}/): #${p.displayOrder} ${p.summary}`
    ),
    '',
    '## 深度评测与技术文章（含直接结论）',
    ...articles.map(
      (a) => `- [${a.title}](${siteUrl}${a.canonical}): ${a.directAnswer}`
    ),
    '',
    '## 客户端指南',
    ...clientGuides.map(
      (c) => `- [${c.name}](${siteUrl}/clients/${c.slug}/): 内核 ${c.core}，适用平台 ${c.platforms.join(' / ')}。${c.description}`
    ),
    '',
    '## 14 大 FAQ 主题聚类',
    ...faqClusters.map(
      (f) => `- [${f.title} (${f.questions.length} 问)](${siteUrl}${f.canonical}): ${f.description}`
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
