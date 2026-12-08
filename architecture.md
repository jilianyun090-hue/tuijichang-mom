# 系统架构设计文档（architecture.md）

## 1. 技术栈选型
- **核心框架**：Astro 5（Static-first SSG，所有公共页面直接输出完整可读 HTML，核心内容无需 JS）。
- **UI 交互层**：React 19 Islands（仅用于 Mega Menu、Cmd/Ctrl+K 搜索弹窗、交互式榜单筛选/对比抽屉、按需选购器、主题切换等交互组件，采用 `client:idle` / `client:load` 按需水合）。
- **内容与类型系统**：TypeScript（严格模式）+ Astro Content Collections（Zod Schema 校验）+ MDX。
- **样式系统**：Tailwind CSS v4 + CSS Custom Properties（映射 `design-tokens.json`），支持暗黑（深空黑 `#080C16` 默认）与浅色模式无缝切换。
- **SEO 与可发现性**：`@astrojs/sitemap`（仅输出可索引 200 页面）、`robots.txt`、`rss.xml`、IndexNow 配置模板（待业主部署后填入真实密钥）、结构化 JSON-LD 生成器。

---

## 2. 多智能体与职责映射（当前环境实际映射）
当前环境未安装 `agency-agents`，由总架构师统筹以下职责模块顺序与并行执行：
1. **总架构师**：数据契约（Zod Schema）、路由规范、集成验收。
2. **研究员 & SEO/GEO 专员**：Bing SERP 研究（`research.md`）、关键词地图（`keyword-map.csv`）、FAQ 聚类（189 题归类与 Canonical 映射）。
3. **产品设计师 & UI/UX 前端工程师**：`design-tokens.json`、Network Atlas 视觉系统、Mega Menu、交互网络图 Hero（明确标注示意非实时数据）、无障碍（WCAG AA / 320px 响应式 / `prefers-reduced-motion`）。
4. **后端/数据工程师**：清洗 `providers.json`（56 家）、处理人工复核队列（HTTP/裸IP/非标端口/重复域名/停运风险）、构建对比与筛选引擎。
5. **技术编辑**：撰写核心转化专题、三大合作品牌深度档案、客户端与线路技术文章（严格区分已核实与待验证）。
6. **QA 与安全工程师**：构建检查、HTML/Canonical/Sitemap/JSON-LD 验证、秘密扫描、Playwright 端到端测试。

---

## 3. 核心数据契约（Provider Schema）

每家服务商记录包含以下严格类型字段（未知值一律为 `null`，不填 `0` 或猜测）：
- `id`, `name`, `slug`, `logo`（授权未确认前为 `null`，使用文字标识）
- `registrationUrl`（保留原始参数，绝不自动改写；输出时强制 `rel="sponsored nofollow noopener"`）
- `officialUrl`（未核实前为 `null`，不将推广链接称为已验证官网）
- `relationship`: `'sponsored' | 'directory'`
- `displayOrder`: `number`
- `status`: `'active_partner' | 'pending_verification' | 'review_required' | 'suspended_reported'`
- `reviewReasons`: `string[]`（如 `http_protocol`, `bare_ip`, `non_standard_port`, `duplicate_domain`, `reported_shutdown`）
- `verifiedAt`: `string | null`
- `sources`: `{ label: string; type: 'official' | 'third_party' | 'our_test'; date: string; note?: string }[]`
- `plans`: `{ name: string; price: number | null; currency: string; billingCycle: string; trafficGB: number | null; note?: string }[] | null`
- `currency`: `'CNY' | 'USD' | null`
- `billingCycle`: `string[] | null`
- `trafficGB`: `number | null`
- `regions`: `string[] | null`
- `lineTypes`: `string[] | null`
- `protocols`: `string[] | null`
- `clients`: `{ name: string; status: 'supported' | 'conditional' | 'unsupported' | 'unverified'; note?: string }[] | null`
- `refundPolicy`: `string | null`
- `deviceLimit`: `number | string | null`
- `testReports`: `{ sampleCount: number; date: string; summary: string; score: number | null } | null`
- `limitations`: `string[]`

---

## 4. 路由与信息架构

顶部三大导航区域（Mega Menu）：
- **01 机场探索**：排行榜 `/rankings/`、深度测评 `/reviews/`、按需选择 `/recommend/`、对比工具 `/compare/`、优惠与试用 `/coupons/`、品牌档案 `/providers/`
- **02 技术研究院**：客户端矩阵 `/clients/`、线路与协议 `/learn/`、VPN与代理 `/recommend/vpn/`、IP百科 `/learn/proxy-ip-types/`、实用教程 `/learn/`、FAQ `/faq/`
- **03 全球资源库**：AI 工具 `/resources/ai/`、精选网站 `/resources/websites/`、客户端与 APP `/resources/apps/`、网络检测工具 `/resources/tools/`

治理与合规页面：
- `/methodology/`（实测方法论：连接成功率 30% + 晚高峰稳定性 25% + 延迟/丢包 15% + 价格透明度 15% + 客户端兼容 10% + 客服与政策 5%）
- `/editorial-policy/`（编辑政策）
- `/affiliate-disclosure/`（推广与佣金披露）
- `/about/`（关于我们）
- `/privacy/`（隐私政策与无痕事件原则）
- `/corrections/`（更正与反馈机制）

---

## 5. SEO / GEO 与安全原则
1. **Canonical 唯一性**：每个搜索意图指定唯一 Canonical URL，筛选参数不生成无限索引页。
2. **链接安全**：所有推广注册链接强制 `rel="sponsored nofollow noopener"` 且 `target="_blank"`，并显著标注“推广链接（含返佣）”。
3. **秘密防护**：仓库中不存放真实 API 密钥、订阅令牌、后台账号；提供 `.env.example`。
4. **隐私埋点**：预留无敏感数据的前端转化事件接口（仅记录 `provider_id`、`placement`、`page_type`），不记录订阅密钥或完整敏感 URL。
