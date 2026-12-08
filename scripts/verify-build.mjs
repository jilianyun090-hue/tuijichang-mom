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
if (!guangniantiHtml.includes('不默认其无条件支持所有 Clash 客户端')) {
  console.error('[FAIL] guangnianti page missing Clash compatibility caveat');
  errors++;
}

const jilianyunHtml = fs.readFileSync(path.join(DIST, 'providers/jilianyun/index.html'), 'utf-8');
if (!jilianyunHtml.includes('极连云加速VPN') || !jilianyunHtml.includes('不暗示其提供独立代理 IP')) {
  console.error('[FAIL] jilianyun page missing entity clarification');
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
