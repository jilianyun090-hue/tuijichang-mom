import fs from 'node:fs';
import path from 'node:path';

function loadEnvKey() {
  if (process.env.INDEXNOW_KEY) return process.env.INDEXNOW_KEY.trim();
  const envPath = path.resolve('.env');
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, 'utf-8');
    const match = content.match(/^INDEXNOW_KEY=(.+)$/m);
    if (match) return match[1].trim().replace(/^['"]|['"]$/g, '');
  }
  return '';
}

function loadEnvSiteUrl() {
  if (process.env.PUBLIC_SITE_URL) return process.env.PUBLIC_SITE_URL.trim().replace(/\/$/, '');
  const envPath = path.resolve('.env');
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, 'utf-8');
    const match = content.match(/^PUBLIC_SITE_URL=(.+)$/m);
    if (match) return match[1].trim().replace(/^['"]|['"]$/g, '').replace(/\/$/, '');
  }
  return 'https://jichangtui.mom';
}

async function main() {
  const key = loadEnvKey();
  const siteUrl = loadEnvSiteUrl();

  if (!key || !/^[A-Za-z0-9-]{8,128}$/.test(key)) {
    console.error('[ERROR] 缺少有效 INDEXNOW_KEY。请在环境变量或 .env 中配置（8–128 位字母/数字/连字符）。');
    process.exit(1);
  }

  const sitemapPath = path.resolve('dist/sitemap-0.xml');
  if (!fs.existsSync(sitemapPath)) {
    console.error('[ERROR] 未找到 dist/sitemap-0.xml，请先执行 npm run build。');
    process.exit(1);
  }

  const sitemapXml = fs.readFileSync(sitemapPath, 'utf-8');
  const urlList = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  if (urlList.length === 0) {
    console.error('[ERROR] dist/sitemap-0.xml 中未解析到任何 URL。');
    process.exit(1);
  }

  const host = new URL(siteUrl).host;
  const keyLocation = `${siteUrl}/${key}.txt`;

  // 1. 先检查线上验证文件是否可访问，避免无效提交
  console.log(`检查线上密钥验证文件: ${keyLocation}`);
  const verifyRes = await fetch(keyLocation);
  const verifyBody = (await verifyRes.text()).trim();
  if (!verifyRes.ok || verifyBody !== key) {
    console.error(
      `[BLOCKED] 线上密钥验证文件未就绪（HTTP ${verifyRes.status}）。请先确保网站已部署上线且 ${keyLocation} 返回纯文本密钥内容。`
    );
    process.exit(1);
  }

  // 2. 向 IndexNow 官方接口批量提交（Bing / Yandex 等共享）
  const payload = {
    host,
    key,
    keyLocation,
    urlList,
  };

  console.log(`正在向 IndexNow 提交 ${urlList.length} 个 URL...`);
  const submitRes = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  const respText = await submitRes.text();
  if (submitRes.ok) {
    console.log(`[OK] IndexNow 提交成功！HTTP ${submitRes.status}，已提交 ${urlList.length} 个 URL。`);
  } else {
    console.error(`[FAIL] IndexNow 返回 HTTP ${submitRes.status}: ${respText}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('[ERROR]', err);
  process.exit(1);
});
