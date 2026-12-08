# Network Atlas 网络探索图谱

中文机场、代理协议与跨境网络基础设施深度导航与技术媒体（站名为暂定名，正式域名由业主确认）。

## 核心特性
- **双轨透明榜单**：严格分离「合作推荐排序（前三位固定极连云、光年梯、大佬云，标注 `sponsored`）」与「客观数据榜（不受合作位影响）」。
- **未知字段透明化**：所有未核实价格、流量、协议与测速样本保持 `null`（UI 展示「待核实」），绝不填 0 或猜测。
- **人工复核隔离**：自动检测 HTTP 明文、裸 IP、非标准端口、同域名复用及第三方停运风险（如奈云），并隔离至复核队列。
- **全静态直出 + React Islands**：基于 Astro 5 + TypeScript + Tailwind CSS v4 + React 19 构建，核心内容无需 JS 即可完整渲染。
- **全站检索与对比**：`Cmd/Ctrl + K` 全局搜索、最多 4 家横向对比工具（含年付一次性实付金额披露）、189 问 FAQ 聚类映射。

## 快速开始
```bash
npm install
npm run dev       # 本地开发预览
npm run build     # TypeScript 类型检查 + 静态构建
npm test          # 运行构建产物 SEO、断链与安全验收测试
npm run preview   # 预览 dist 静态构建产物
```

## 项目交付文档
- [竞品与 SERP 研究报告](./research.md)
- [系统架构设计](./architecture.md)
- [关键词地图](./keyword-map.csv)
- [设计令牌](./design-tokens.json)
- [待业主确认阻塞项](./BLOCKERS.md)
- [部署与运维指南](./DEPLOY.md)
