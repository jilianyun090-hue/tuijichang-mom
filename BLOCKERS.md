# 待业主确认阻塞项清单（BLOCKERS.md）

> 本文件记录了上线前必须由业主确认的商业、合规与真实测试资料。在业主确认前，站点已采用“文字标识替代未授权 Logo”、“未知字段置为 `null`（显示待核实）”、“推广链接默认不公开或标注待核验”的安全降级策略。

## 1. 域名与部署配置
- [x] **正式生产域名**：已确认 `https://jichangtui.mom`（已写入 `astro.config.mjs`、`.env.example` 与 `src/lib/seo.ts`）。
- [x] **站名确认**：已确认「机场推 · Network Atlas」。
- [ ] **Bing Webmaster Tools & IndexNow**：部署后需业主完成 `jichangtui.mom` 域名所有权验证，并生成 `INDEXNOW_KEY` 放入 `public/` 及环境变量。

## 2. 品牌授权与 Logo 资源
- [ ] **前三合作品牌（极连云、光年梯、大佬云）Logo 授权**：`logo-candidates.json` 中提供的图床链接（如 `i.ibb.co`）尚未确认版权与官方授权，且其中「山海」为网页链接而非图片直链。确认授权后需本地化转换为 WebP/AVIF 并设置宽高与 `alt`。
- [ ] **其余 53 家品牌 Logo 授权**：当前统一使用首字母/文字徽章（Wordmark Badge），不伪造品牌图标。

## 3. 商业关系与推广链接（`providers.json`）
- [ ] **链接公开开关（`publishLink`）**：原始 `providers.json` 中所有 56 家 `publishLink` 均为 `false` 且 `verification` 为 `pending`。需业主确认哪些服务商已完成核验并允许公开跳转。
- [ ] **人工复核队列（8 家需重点核查）**：
  1. `firefly`：`http://haozevpn.fireflyaff.com/#/?code=t1Xo1DdU`（HTTP 非加密协议，且与「无忧链接」同域名）
  2. `无忧链接`：`https://haozevpn.fireflyaff.com/#/?code=XQ4fNPfi`（与 `firefly` 共享域名 `haozevpn.fireflyaff.com`）
  3. `浪网`：`http://haozevpn.wavenetaff.com/#/?code=DsIhwoFs`（HTTP 非加密协议）
  4. `山水云`：`https://47.86.34.254:5210/#/register?code=jkziWeb8`（裸 IP + 非标准端口 `5210`）
  5. `秒秒云`：`https://141.11.77.26/#/register?code=g3bq7bpK`（裸 IP）
  6. `锦云`：`https://216.236.63.115/#/register?code=BIGc8qrQ`（裸 IP）
  7. `鲤云`：`https://ly888.liydl.com:8888/#/register?code=NQtRyXxd`（非标准端口 `8888`）
  8. `熊猫`：`https://cl888.cailudl.com:9999/#/register?code=kBhb2LlC`（非标准端口 `9999`）
- [ ] **停运风险品牌核查**：
  - `奈云`：第三方报告显示 2026 年中旬疑似停运/跑路，需核实是否同名或已下线。
  - `隐云`：第三方线索提示可能与奈云存在关联历史，需复核独立性与运营状态。

## 4. 真实套餐与实测数据
- [ ] **极连云、光年梯、大佬云真实套餐与官方入口**：需业主或品牌方提供最新套餐表（价格、流量、周期、设备数、退款政策）及官方主域名（非仅推广域名）。
- [ ] **光年梯第三方客户端限制核验**：需实测确认光年梯自研客户端之外，对 Clash Verge Rev / Mihomo / Shadowrocket 的真实兼容边界。
- [ ] **本站多运营商实测样本**：当前无真实测速样本，所有品牌 `testReports` 均为 `null`，客观综合评分暂不打分（等待补充电信/联通/移动三网晚高峰实测数据后激活）。
