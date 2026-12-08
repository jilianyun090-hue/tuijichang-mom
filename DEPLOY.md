# 部署与运维指南（DEPLOY.md）

## 1. 环境变量配置
复制 `.env.example` 为 `.env`，并在部署平台配置以下变量：
- `PUBLIC_SITE_URL`：生产正式域名（如 `https://your-domain.com`），用于生成 Canonical 与 Sitemap。
- `PUBLIC_IS_PREVIEW`：预发布/测试环境设为 `true`（全局输出 `noindex, nofollow` 且 `robots.txt` 禁止抓取）；生产环境设为 `false`。
- `INDEXNOW_KEY`：Bing Webmaster Tools 生成的 IndexNow 密钥（切勿提交至 Git）。

## 2. 静态托管部署（推荐 Cloudflare Pages / Vercel / Nginx）
- **构建命令**：`npm run build`
- **输出目录**：`dist`
- **Node 版本**：Node 22+ / 24+

### Nginx 参考配置要点
- 开启 Gzip / Brotli 压缩；
- 将 `404` 路由指向 `/404.html`；
- 确保 WAF / CDN 规则放行 `Bingbot` User-Agent，不误拦截静态 HTML 与 `/sitemap-index.xml`。

## 3. 上线后 SEO 与运维工作流
1. **Bing Webmaster Tools 验证**：由业主完成域名验证，提交 `https://<正式域名>/sitemap-index.xml`。
2. **IndexNow 推送**：仅在真实新增、修改或下线 URL 时触发推送，不批量刷重复通知。
3. **每周复测**：核查核心词 Bing SERP 前 20 变化、CTR、索引覆盖率与断链情况。
4. **每月复核**：更新服务商套餐、客户端兼容性与停运风险状态。
