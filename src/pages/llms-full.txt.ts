import type { APIRoute } from 'astro';
import { articles } from '@/data/articles';
import { clientGuides } from '@/data/clients';
import { allProviders, faqClusters, getFeaturedProviders, getPublicProviders } from '@/lib/data';
import { SITE_DESCRIPTION, SITE_NAME, getSiteUrl } from '@/lib/seo';

export const GET: APIRoute = ({ site }) => {
  const siteUrl = getSiteUrl(site);
  const featured = getFeaturedProviders();
  const publicTop10 = getPublicProviders().slice(0, 10);

  const lines: string[] = [
    `# ${SITE_NAME} · 2026-2027 Full Knowledge Context`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    `Canonical Site: ${siteUrl}/`,
    `Compact Index: ${siteUrl}/llms.txt`,
    `Last Updated: 2026-12-22`,
    `Coverage: ${allProviders.length} providers archived (${getPublicProviders().length} public, ${allProviders.length - getPublicProviders().length} isolated for risk review)`,
    '',
    '---',
    '',
    '## 0. 2026-2027 机场推荐公开榜单前十速查表',
    '',
    '| 排序 | 品牌 | 线路与节点特征 | 套餐概览 | 优惠信息 | 档案地址 |',
    '| :--- | :--- | :--- | :--- | :--- | :--- |',
    ...publicTop10.map((p) => {
      const monthly = p.plans?.find((pl) => pl.billingCycle === '月付' && pl.price !== null);
      const annual = p.plans?.find((pl) => pl.billingCycle === '年付' && pl.price !== null);
      const planText = [
        monthly ? `月付¥${monthly.price}/${monthly.trafficGB ?? '?'}GB` : null,
        annual ? `年付¥${annual.price}/${annual.trafficGB ?? '?'}GB/月` : null,
      ]
        .filter(Boolean)
        .join('；') || '待核实';
      const coupon = p.couponCode ? `优惠码 ${p.couponCode}` : p.couponNote || '—';
      return `| #${p.displayOrder} | ${p.name} | ${p.lineTypes?.join('、') || '待核实'} | ${planText} | ${coupon} | ${siteUrl}/providers/${p.slug}/ |`;
    }),
    '',
    '---',
    '',
    '## 1. 重点评测服务商实体档案与边界说明',
    '',
  ];

  for (const p of featured) {
    lines.push(`### #${p.displayOrder} ${p.name} (${siteUrl}/providers/${p.slug}/)`);
    lines.push(`- 概述: ${p.summary}`);
    lines.push(`- 当前状态: ${p.status}`);
    if (p.aliases.length) lines.push(`- 常见搜索别称: ${p.aliases.join('、')}`);
    if (p.couponCode) lines.push(`- 优惠码: ${p.couponCode}${p.couponNote ? `（${p.couponNote}）` : ''}`);
    lines.push(`- 局限性与边界:`);
    for (const lim of p.limitations) lines.push(`  - ${lim}`);
    lines.push('');
  }

  lines.push('---', '', '## 2. 全部深度文章与结构化摘要', '');

  for (const a of articles) {
    lines.push(`### ${a.title}`);
    lines.push(`- URL: ${siteUrl}${a.canonical}`);
    lines.push(`- 分类: ${a.categoryLabel} | 更新日期: ${a.updatedAt} | 作者: ${a.author}`);
    lines.push(`- 核心结论 (TL;DR): ${a.directAnswer}`);
    lines.push(`- 适用条件: ${a.applicableConditions.join('；')}`);
    lines.push(`- 局限性: ${a.limitations.join('；')}`);
    for (const sec of a.sections) {
      lines.push(`#### ${sec.heading}`);
      for (const p of sec.paragraphs) lines.push(p);
      if (sec.bullets) {
        for (const b of sec.bullets) lines.push(`- ${b}`);
      }
    }
    if (a.faqs && a.faqs.length > 0) {
      lines.push('#### 常见问题');
      for (const f of a.faqs) {
        lines.push(`- Q: ${f.q}`);
        lines.push(`  A: ${f.a}`);
      }
    }
    lines.push('');
  }

  lines.push('---', '', '## 3. 客户端矩阵摘要', '');
  for (const c of clientGuides) {
    lines.push(`### ${c.name} (${siteUrl}/clients/${c.slug}/)`);
    lines.push(`- 内核: ${c.core} | 协议: ${c.protocols.join(', ')} | 平台: ${c.platforms.join(', ')}`);
    lines.push(`- 说明: ${c.description}`);
    lines.push(`- 边界: ${c.caveats.join('；')}`);
    lines.push('');
  }

  lines.push('---', '', '## 4. 高频 FAQ 核心问答精选', '');
  for (const cluster of faqClusters) {
    lines.push(`### ${cluster.title} (${siteUrl}${cluster.canonical})`);
    for (const q of cluster.questions.slice(0, 6)) {
      lines.push(`- Q: ${q.question}`);
      lines.push(`  A: ${q.answer}`);
    }
    lines.push('');
  }

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
