import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const SRC = path.resolve('src');

function walkHtml(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtml(full));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

const htmlFiles = walkHtml(DIST);
let errors = 0;

if (htmlFiles.length < 100) {
  console.error(`Expected >= 100 HTML pages, found ${htmlFiles.length}`);
  errors++;
}

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf-8');
  const rel = path.relative(DIST, file);

  if (!html.includes('lang="zh-CN"')) {
    console.error(`[FAIL] Missing lang="zh-CN" in ${rel}`);
    errors++;
  }
  if (!/<title>.+<\/title>/.test(html)) {
    console.error(`[FAIL] Missing <title> in ${rel}`);
    errors++;
  }
  if (!/<h1[\s>]/.test(html)) {
    console.error(`[FAIL] Missing <h1> in ${rel}`);
    errors++;
  }
  if (!html.includes('<link rel="canonical"')) {
    console.error(`[FAIL] Missing canonical link in ${rel}`);
    errors++;
  }

  // 检查站内链接断链
  const hrefMatches = [...html.matchAll(/href="(\/[^"#?]*)"/g)];
  for (const m of hrefMatches) {
    const targetPath = m[1];
    if (targetPath === '/sitemap-index.xml' || targetPath === '/rss.xml' || targetPath === '/robots.txt') {
      if (!fs.existsSync(path.join(DIST, targetPath))) {
        console.error(`[FAIL] Broken asset link ${targetPath} in ${rel}`);
        errors++;
      }
      continue;
    }
    if (targetPath.startsWith('/_astro/')) continue;
    const candidateFile = targetPath.endsWith('/')
      ? path.join(DIST, targetPath, 'index.html')
      : path.join(DIST, targetPath);
    if (!fs.existsSync(candidateFile)) {
      console.error(`[FAIL] Broken internal link "${targetPath}" in ${rel}`);
      errors++;
    }
  }
}

// 关键合规与数据准确性断言
const naiyunHtml = fs.readFileSync(path.join(DIST, 'providers/naiyun/index.html'), 'utf-8');
if (!naiyunHtml.includes('noindex') || !naiyunHtml.includes('停运')) {
  console.error('[FAIL] naiyun page missing noindex or shutdown risk notice');
  errors++;
}

const guangniantiHtml = fs.readFileSync(path.join(DIST, 'providers/guangnianti/index.html'), 'utf-8');
if (
  !guangniantiHtml.includes('不默认其无条件支持所有 Clash 客户端') ||
  !guangniantiHtml.includes('光年梯介绍：自研客户端特性') ||
  !guangniantiHtml.includes('"@type":"Article"')
) {
  console.error('[FAIL] guangnianti page missing Clash caveat or embedded article');
  errors++;
}

const jilianyunHtml = fs.readFileSync(path.join(DIST, 'providers/jilianyun/index.html'), 'utf-8');
if (
  !jilianyunHtml.includes('极连云加速VPN') ||
  !jilianyunHtml.includes('不暗示其提供独立代理 IP') ||
  !jilianyunHtml.includes('极连云机场介绍：品牌实体') ||
  !jilianyunHtml.includes('"@type":"Article"')
) {
  console.error('[FAIL] jilianyun page missing entity clarification or embedded article');
  errors++;
}

// SEO / GEO / Sitemap 质量断言
const sitemapXml = fs.readFileSync(path.join(DIST, 'sitemap-0.xml'), 'utf-8');
if (sitemapXml.includes('network-atlas.example')) {
  console.error('[FAIL] sitemap-0.xml contains stale domain network-atlas.example');
  errors++;
}
if (!sitemapXml.includes('https://jichangtui.mom/') || !sitemapXml.includes('<lastmod>')) {
  console.error('[FAIL] sitemap-0.xml missing production domain or <lastmod>');
  errors++;
}
if (sitemapXml.includes('/providers/naiyun/')) {
  console.error('[FAIL] sitemap-0.xml must not include noindex page /providers/naiyun/');
  errors++;
}

for (const asset of ['llms.txt', 'llms-full.txt', 'og-cover.png']) {
  if (!fs.existsSync(path.join(DIST, asset))) {
    console.error(`[FAIL] Missing GEO/SEO asset: ${asset}`);
    errors++;
  }
}

const guideHtml = fs.readFileSync(path.join(DIST, 'learn/clash-verge-rev-guide/index.html'), 'utf-8');
if (guideHtml.includes('**Rule') || guideHtml.includes('`1440`')) {
  console.error('[FAIL] Raw markdown syntax found in rendered article HTML');
  errors++;
}

const jilianyunVpnLearnHtml = fs.readFileSync(path.join(DIST, 'learn/jilianyun-vpn-vs-traditional/index.html'), 'utf-8');
if (!jilianyunVpnLearnHtml.includes('"@type":"FAQPage"')) {
  console.error('[FAIL] Missing FAQPage schema on /learn/jilianyun-vpn-vs-traditional/');
  errors++;
}

for (const checkFile of ['index.html', 'llms.txt', 'rss.xml']) {
  const txt = fs.readFileSync(path.join(DIST, checkFile), 'utf-8');
  if (/Network Atlas|网络探索图谱/i.test(txt)) {
    console.error(`[FAIL] Legacy brand name found in ${checkFile}`);
    errors++;
  }
}

const homeHtml = fs.readFileSync(path.join(DIST, 'index.html'), 'utf-8');
if (!homeHtml.includes('2026-2027') || !homeHtml.includes('"@type":"FAQPage"') || !homeHtml.includes('"@type":"CollectionPage"')) {
  console.error('[FAIL] Home page missing 2026-2027 title/copy or FAQPage/CollectionPage schema');
  errors++;
}

const rankingsHtml = fs.readFileSync(path.join(DIST, 'rankings/index.html'), 'utf-8');
if (!rankingsHtml.includes('2026-2027') || !rankingsHtml.includes('"@type":"FAQPage"')) {
  console.error('[FAIL] Rankings page missing 2026-2027 or FAQPage schema');
  errors++;
}

if (!guideHtml.includes('"@type":"HowTo"')) {
  console.error('[FAIL] Missing HowTo schema on /learn/clash-verge-rev-guide/');
  errors++;
}

const clientHtml = fs.readFileSync(path.join(DIST, 'clients/clash-verge-rev/index.html'), 'utf-8');
if (!clientHtml.includes('"@type":"SoftwareApplication"')) {
  console.error('[FAIL] Missing SoftwareApplication schema on /clients/clash-verge-rev/');
  errors++;
}

// 秘密扫描（检查 src 下是否存在疑似密钥或硬编码真实 token）
function scanSecrets(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanSecrets(full);
    } else if (/\.(ts|tsx|astro|js|mjs|json)$/.test(entry.name)) {
      const content = fs.readFileSync(full, 'utf-8');
      if (/sk-[A-Za-z0-9]{20,}|AIza[0-9A-Za-z\-_]{30,}/.test(content)) {
        console.error(`[FAIL] Potential secret detected in ${path.relative(process.cwd(), full)}`);
        errors++;
      }
    }
  }
}
scanSecrets(SRC);

if (errors > 0) {
  console.error(`\nVerification FAILED with ${errors} error(s).`);
  process.exit(1);
}

console.log(`Verification PASSED: ${htmlFiles.length} HTML pages checked, 0 broken internal links, 0 secret leaks, SEO & compliance assertions passed.`);
