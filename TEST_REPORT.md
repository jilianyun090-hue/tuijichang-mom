# 验收测试报告（TEST_REPORT.md）

- **测试日期**：2026-12-08
- **构建产物**：`dist/`（共 117 个静态 HTML 页面 + `sitemap-index.xml` + `robots.txt` + `rss.xml`）

## 1. 已执行并通过的自动化检查

| 检查项 | 执行命令 | 实际结果 |
| :--- | :--- | :--- |
| TypeScript 与 Astro 模板检查 | `ASTRO_TELEMETRY_DISABLED=1 astro check` | **通过**（46 files, 0 errors, 0 warnings, 0 hints） |
| 静态构建与 Sitemap 生成 | `ASTRO_TELEMETRY_DISABLED=1 astro build` | **通过**（117 pages built in 1.94s，`sitemap-index.xml` 生成） |
| HTML 语义、Canonical 与 `zh-CN` 检查 | `node scripts/verify-build.mjs` | **通过**（117 个页面均含 `<title>`、`<h1>`、`canonical`、`lang="zh-CN"`） |
| 站内断链扫描 | `node scripts/verify-build.mjs` | **通过**（0 断链） |
| 合规与边界断言 | `node scripts/verify-build.mjs` | **通过**（极连云实体边界、光年梯 Clash 限制提示、奈云停运风险与 `noindex` 均生效） |
| 秘密扫描 | `node scripts/verify-build.mjs` | **通过**（0 硬编码密钥/Token 泄露） |

## 2. 未执行项（明确说明，不伪造结果）

- **Playwright 浏览器端到端交互测试与多分辨率截图**：由于当前工作环境未安装 Playwright 与 Chromium 浏览器二进制，移动/桌面端导航交互、键盘 `Esc`/`⌘K`、主题切换、榜单筛选、对比抽屉与真实浏览器渲染截图**尚未执行**。
- 后续部署或本地完整验收可执行：
  ```bash
  npm install -D @playwright/test && npx playwright install chromium
  ```
  并针对 `npm run preview` 本地服务补充 E2E 断言。
