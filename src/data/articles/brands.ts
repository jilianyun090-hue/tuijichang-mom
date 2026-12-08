import type { ArticleMeta } from '@/types/atlas';

export const brandArticles: ArticleMeta[] = [
  {
    slug: 'jilianyun-intro',
    title: '极连云机场介绍：品牌实体、入口核对与使用前检查清单',
    description: '极连云（极连云加速VPN / 极连云加速器）实体档案深度解读：已知公开线索、客户端生态、IP 边界与待本站实测项说明。',
    category: 'brand',
    categoryLabel: '品牌深度档案',
    canonical: '/providers/jilianyun/',
    directAnswer: '极连云在 Network Atlas 重点评测档案中位列第 1 位。公开第三方线索显示其主打 IPLC/IEPL 专线与多端通用订阅，但本站尚未完成独立多运营商晚高峰测速，所有未核实参数当前保持「待核实」。',
    updatedAt: '2026-12-08',
    author: 'Network Atlas 品牌核验组',
    status: 'published',
    applicableConditions: [
      '关注极连云品牌背景、需要区分“极连云加速VPN / 加速器 / 机场”等搜索称呼的用户',
      '需要在使用前确认官方入口与待核验边界的理性用户',
    ],
    limitations: [
      '本站暂未收到极连云官方直供的最新套餐矩阵与独立出口 IP 列表，不暗示其提供独立代理 IP 批发出售产品',
      '参考注册入口仅作记录，不代表“已验证官网”',
    ],
    evidence: [
      { label: '重点评测档案 #1', type: 'official', date: '2026-12-08' },
      { label: '公开第三方评测检索线索（待本站复核）', type: 'third_party', date: '2026-12-08' },
    ],
    relatedSlugs: ['jilianyun-vpn-vs-traditional', 'jilianyun-ip-and-nodes', 'top3-comparison'],
    faqs: [
      { q: '极连云和“极连云加速VPN”“极连云加速器”是同一个服务吗？', a: '是同一服务商实体在不同搜索习惯下的称呼，其技术本质是基于代理协议的节点订阅服务，而非传统全局 IPSec/WireGuard VPN。' },
      { q: '为什么极连云档案中部分价格和评分显示「待核实」？', a: '机场推坚持未拿到官方最新书面套餐表及完成三网晚高峰连续采样前，不根据二手线索猜测参数或打综合分。' },
    ],
    sections: [
      {
        id: 'entity',
        heading: '一、极连云实体称呼辨析（VPN / 加速器 / 机场）',
        paragraphs: [
          '用户在 Bing 等搜索引擎中检索极连云时，常会使用“极连云机场”“极连云加速VPN”“极连云加速器”等不同称呼。这些称呼在日常交流中往往指向同一家服务商实体，但在技术语义上需要严格区分：极连云提供的是基于代理协议（如 Shadowsocks/Trojan 等）与分流规则的节点订阅服务（行业俗称“机场”），而非传统企业级的 IPSec、OpenVPN 或纯 WireGuard 商业 VPN。',
          '对于部分用户检索的“极连云 IP”关键词：公开第三方评测多用“原生 IP”来形容其海外落地节点具备流媒体（Netflix、Disney+）或 AI 工具（ChatGPT、Claude）的地区访问能力。但在未获得官方正式书面产品说明之前，本站明确不将其描述为独立代理 IP（静态住宅 IP 或 API 提取 IP 池）供应商，避免造成概念误导。',
        ],
      },
      {
        id: 'third-party-clues',
        heading: '二、公开第三方资料中的核心线索与待核实项',
        paragraphs: [
          '整理公开社区与第三方导航站点的历史描述，极连云常被提及的核心特征包括：采用 [IPLC/IEPL 专线](/learn/iplc-vs-iepl/) 架构以降低晚高峰拥堵、覆盖香港/日本/新加坡/美国/欧洲等常见地区节点、对同时在线设备数限制较为宽松，且兼容 [Clash Verge Rev](/clients/clash-verge-rev/)、[Shadowrocket](/clients/shadowrocket/)、Stash、[v2rayN](/clients/v2rayn/) 等主流客户端。在价格线索方面，第三方资料提及存在约 18 元/月起的入门月付档位以及不限时按量流量包。',
          '然而，作为坚持事实核验的技术媒体，Network Atlas 必须把“第三方描述”和“本站实测”严格分开。在完成电信、联通、移动三网晚高峰连续采样并核对官方最新后台条款之前，极连云的套餐价格、流量配额、真实退款政策与实测综合分均在本站档案中保持「待核实」。',
        ],
      },
      {
        id: 'checklist',
        heading: '三、购买与使用极连云前的四步核对清单',
        paragraphs: [
          '1）确认入口域名安全：注册时检查浏览器地址栏是否使用 HTTPS 加密，避免通过来路不明的第三方镜像站输入账号密码；2）优先短周期试错：建议从月付或小流量体验档起步，在本地日常网络环境下连续测试 3–7 天的晚高峰表现，并可前往 [横向对比工具](/compare/) 记录核对要点；3）核对客户端版本：若使用 Clash 生态，请确保已升级至基于 Mihomo 内核的 [Clash Verge Rev](/learn/clash-verge-rev-guide/)，避免旧版停更客户端导致节点解析异常；4）妥善保管订阅链接：切勿将包含个人 Token 的订阅地址分享给他人或上传至公开网站，若怀疑泄露请参考 [订阅泄露应急指南](/learn/subscription-leak-response/) 立即重置。',
        ],
      },
    ],
  },
  {
    slug: 'guangnianti-clients',
    title: '光年梯介绍：自研客户端特性与第三方 Clash 兼容性核对',
    description: '深度梳理光年梯在公开线索中的定位、自研客户端优势，以及为什么不能默认无条件支持所有第三方 Clash 客户端。',
    category: 'brand',
    categoryLabel: '品牌深度档案',
    canonical: '/providers/guangnianti/',
    directAnswer: '光年梯位列重点评测档案第 2 位。第三方资料提示其主推官方自研客户端，部分新协议在较旧内核 Clash 上可能存在解析限制，因此本站将其第三方 Clash 兼容性标为「存在限制线索 / 待复核」，不作默认支持承诺。',
    updatedAt: '2026-12-08',
    author: 'Network Atlas 客户端兼容组',
    status: 'published',
    applicableConditions: [
      '习惯使用 Clash Verge Rev、Mihomo、OpenClash 或 Shadowrocket 的进阶用户',
      '正在评估光年梯自研客户端与通用订阅兼容边界的读者',
    ],
    limitations: [
      '自研客户端闭源审计信息、具体支持协议清单及最新套餐价格尚待官方提供或实测确认',
      '本站尚未完成三网独立晚高峰测速，暂不输出综合评分',
    ],
    evidence: [
      { label: '重点评测档案 #2', type: 'official', date: '2026-12-08' },
      { label: '公开第三方 Clash 兼容性限制线索', type: 'third_party', date: '2026-12-08' },
    ],
    relatedSlugs: ['jilianyun-intro', 'clash-verge-rev-guide', 'mihomo-vs-clash-meta'],
    faqs: [
      { q: '光年梯可以在所有 Clash 客户端上直接导入使用吗？', a: '不能默认无条件支持。公开第三方报告线索提示其主推自研客户端且存在 Clash 兼容限制，购买前应先确认是否开放通用 Mihomo 订阅及你的设备端实测可用性。' },
      { q: '使用自研一键客户端与开源 Clash Verge Rev 有什么区别？', a: '自研客户端胜在登录即用、免配置分流；开源 Mihomo 客户端则在策略组自定义、透明审计与软路由兼容性上更强。' },
    ],
    sections: [
      {
        id: 'positioning',
        heading: '一、光年梯的市场定位与自研客户端策略',
        paragraphs: [
          '在当前机场生态中，服务商在客户端策略上通常分为两派：一派完全依赖开源通用客户端（[Clash Verge Rev](/clients/clash-verge-rev/) / [v2rayN](/clients/v2rayn/) / [Shadowrocket](/clients/shadowrocket/)），降低自身开发成本；另一派则投入开发自研一键客户端，主打“下载安装、登录即用”，大幅降低新手在导入 YAML 配置、配置规则分流上的学习门槛。根据公开第三方资料，光年梯属于后者，在提供高性价比月付流量线索的同时，重点推荐其自研桌面与移动端客户端。',
          '对于仅需在单一电脑或手机上快速访问海外资料的入门用户，自研客户端确实减少了学习成本；但若你同时拥有多台异构设备（如软路由、Linux 开发机或需要精细规则分流），客户端生态的开放程度就会直接影响日常使用体验。',
        ],
      },
      {
        id: 'compat-warning',
        heading: '二、为什么不能默认光年梯支持所有 Clash 客户端？',
        paragraphs: [
          '许多导航站在收录机场时，会习惯性地给所有品牌打上“全支持 Clash / Shadowrocket / v2rayN”的标签。但公开第三方评测线索明确提示，光年梯在第三方客户端兼容上存在条件限制：部分新协议或定制下发配置在较旧内核的 Clash 客户端（如已停更的原版 Clash for Windows、老版本 ClashX）上可能出现无法导入或节点点不亮的情况。',
          '即便是基于新一代 [Mihomo（Clash.Meta）内核](/learn/mihomo-vs-clash-meta/) 的 Clash Verge Rev 或 FlClash，也建议在购买前向官方确认是否开放标准通用订阅链接，以及是否存在设备绑定或客户端 UA 校验限制。对于软路由用户（如 OpenWrt 上的 OpenClash / PassWall），这一点尤为关键——如果服务商仅允许自研客户端拉取节点，软路由用户将无法直接部署。',
        ],
      },
      {
        id: 'advice',
        heading: '三、选购光年梯前的核对建议',
        paragraphs: [
          '如果你偏好“免折腾、一键直连”的使用体验，自研客户端确实能省去不少配置时间，但仍建议在安全沙盒或独立账号下运行，并优先通过月付档位实测本地宽带的晚高峰稳定性。如果你是依赖 Clash 策略组进行精细分流（如特定域名走指定地区、游戏与办公分离）的极客用户，请务必先核实第三方订阅导入的真实可用性再作决定。',
        ],
      },
    ],
  },
  {
    slug: 'jilianyun-vpn-vs-traditional',
    title: '极连云加速VPN是什么？与传统 VPN、加速器及机场的区别',
    description: '客观解析用户搜索的“极连云加速VPN”“极连云加速器”“极连云机场”等称呼，全面拆解代理订阅与传统 VPN 的技术架构差异。',
    category: 'brand',
    categoryLabel: '实体与概念辨析',
    canonical: '/learn/jilianyun-vpn-vs-traditional/',
    directAnswer: '“极连云加速VPN”“极连云加速器”与“极连云机场”指向同一服务商实体（极连云）。它在技术上属于基于代理协议与分流订阅的服务（俗称机场），而非传统商业 IPSec/WireGuard 全局 VPN；其优势在于可配合 Clash/Shadowrocket 实现国内直连、海外分流。',
    updatedAt: '2026-12-08',
    author: 'Network Atlas 品牌核验组',
    status: 'published',
    applicableConditions: [
      '通过搜索“VPN推荐”“加速器”或“极连云加速VPN”寻找跨境网络工具的用户',
      '需要厘清极连云与传统商业 VPN、游戏加速器适用场景差异的读者',
    ],
    limitations: [
      '本站暂未完成极连云多运营商晚高峰独立测速，性能表现以待补充实测样本为准',
      '本文基于公开资料与品牌实体核验整理，客观中立分析',
    ],
    evidence: [
      { label: '极连云实体档案（#1）', type: 'official', date: '2026-12-08' },
      { label: '公开第三方检索线索（待本站复核）', type: 'third_party', date: '2026-12-08' },
    ],
    relatedSlugs: ['jilianyun-intro', 'jilianyun-ip-and-nodes', 'vpn-vs-proxy-vs-airport'],
    faqs: [
      { q: '极连云加速VPN 是独立软件还是需要配合客户端？', a: '第三方资料显示其支持主流通用代理客户端（如 Clash Verge Rev、Shadowrocket、v2rayN 等）导入订阅使用，而非仅绑定单一封闭 App。' },
      { q: '极连云和传统商业 VPN 哪个更适合国内日常工作？', a: '传统商业 VPN 在复杂网络环境下易受干扰且默认全局代理；基于规则分流的机场订阅通常在本地分流体验上更灵活，但具体稳定性仍需结合本地宽带月付实测。' },
    ],
    sections: [
      {
        id: 'naming',
        heading: '一、为什么同一个服务会有“VPN / 加速器 / 机场”三种叫法？',
        paragraphs: [
          '在中文互联网的搜索生态中，普通用户往往不了解底层网络协议的差异。当他们需要访问海外学术文献、AI 工具或跨境办公平台时，最直观的搜索词就是“VPN 推荐”或“网络加速器”。而熟悉开源代理工具的圈内用户，则习惯把提供 Shadowsocks、Trojan、VLESS 等多节点订阅网址的服务商称为“机场”。',
          '正因为不同群体的叫法不同，同一个品牌在搜索引擎上就会衍生出“极连云机场”“极连云加速VPN”“极连云加速器”等多种组合词。在实体归属上，它们指代的都是同一个服务商实体——极连云；但从技术严谨性出发，我们必须在文章中澄清：它并非传统意义上的企业 VPN，也不是专门针对 Steam/主机游戏联机的国内合规网游加速器。',
        ],
      },
      {
        id: 'architecture-diff',
        heading: '二、代理订阅（机场）与传统商业 VPN 的四大核心差异',
        paragraphs: [
          '第一是工作层级与分流精度不同：传统商业 VPN（如 OpenVPN、WireGuard、IPSec）在操作系统的网络层建立虚拟网卡，默认把所有进出设备的流量全部打包送往海外服务器。这会导致你打开国内的微信、网银、淘宝或公司 OA 系统时也绕道海外，不仅速度变慢，还可能触发国内系统的异地风控。而极连云等机场订阅配合 Clash Verge Rev 或 Shadowrocket 的 Rule（规则）模式后，可以精准做到“国内 IP 与域名直接本地直连，海外开发、AI 与流媒体流量才走加密代理”。',
          '第二是抗干扰与晚高峰传输路径不同：主流海外商业 VPN 的客户端协议特征相对固定，在跨境公网拥堵时段容易出现握手超时或端口阻断；而成熟机场通常采用多入口 BGP 中转或 IPLC/IEPL 专线配合现代混淆协议，在延迟与吞吐稳定性上往往更具针对性。',
          '第三是隐私审计与账号体系不同：海外知名商业 VPN（如 Proton VPN 等）通常经过第三方独立无日志安全审计，更适合对匿名性有极高合规要求的场景；机场服务则以“轻量化订阅 Token + 流量计费”为主，用户需自行注意注册邮箱隔离与订阅链接保密。',
        ],
      },
      {
        id: 'how-to-choose',
        heading: '三、普通用户应该怎么选？',
        paragraphs: [
          '如果你的核心诉求是：在 Windows、macOS、iOS 上高频使用 ChatGPT、Claude、Cursor、GitHub、Google Scholar 或海外流媒体，同时希望国内软件保持原速不卡顿，那么以 [极连云](/providers/jilianyun/) 为代表的分流订阅架构通常比传统全局 VPN 更贴合日常使用习惯。购买前建议先阅读本站的 [实测方法论](/methodology/) 与 [客户端矩阵](/clients/)，确认自己的设备已安装最新版 Mihomo 或 Shadowrocket，再通过短周期月付完成本地网络验证。',
        ],
      },
    ],
  },
  {
    slug: 'jilianyun-ip-and-nodes',
    title: '极连云 IP 与节点出口说明：原生 IP 线索、AI/流媒体适用性与边界',
    description: '深入解释“极连云 IP”搜索需求背后的节点出口 IP 归属概念，明确机场共享出口 IP 与独立代理 IP 批发出售产品的本质区别。',
    category: 'brand',
    categoryLabel: 'IP 与节点百科',
    canonical: '/learn/jilianyun-ip-and-nodes/',
    directAnswer: '用户检索“极连云 IP”通常关心其代理节点的出口 IP 是否为干净原生 IP（用于 ChatGPT、Claude 或 Netflix）。需要明确：在获得官方独立出口 IP 产品资料前，极连云仍定位为代理节点订阅服务，而非独立 HTTP/SOCKS5 代理 IP 批发商。',
    updatedAt: '2026-12-08',
    author: 'Network Atlas 网络协议组',
    status: 'published',
    applicableConditions: [
      '关注 ChatGPT、Claude、TikTok 或海外流媒体出口 IP 纯净度的用户',
      '需要区分“机场节点出口 IP”与“独立代理 IP（住宅/静态 IP）”的读者',
    ],
    limitations: [
      '本站尚未收到极连云官方提供独立代理 IP 产品的书面资料，绝不暗示其提供独立代理 IP 批发业务',
      '任何节点出口 IP 对第三方平台（如 Netflix、OpenAI）的解锁状态均非永久保证',
    ],
    evidence: [
      { label: '公开第三方检索线索（提及原生 IP 解锁）', type: 'third_party', date: '2026-12-08' },
      { label: 'IPinfo ASN 与风控分类标准', type: 'official', date: '2026-12-08' },
    ],
    relatedSlugs: ['jilianyun-vpn-vs-traditional', 'proxy-ip-types', 'jilianyun-intro'],
    faqs: [
      { q: '极连云提供独享静态住宅 IP 或 API 代理池吗？', a: '在获得官方书面产品资料前，本站将其归类为多用户共享的代理节点订阅服务（机场），不暗示其提供独立代理 IP 批发出售业务。' },
      { q: '为什么使用 ChatGPT 或 Claude 时建议固定单一地区节点？', a: '频繁在港、日、美不同出口 IP 间切换会触发目标平台异常登录与风控验证，建议利用客户端规则将 AI 域名锁定到美西或新加坡节点。' },
    ],
    sections: [
      {
        id: 'clarification',
        heading: '一、节点出口 IP 与独立代理 IP 的本质区别',
        paragraphs: [
          '在跨境网络与电商运营领域，“IP”这个词常被混用。当用户在搜索框输入“极连云 IP”时，其实存在两种完全不同的需求预期：一种是希望了解极连云的节点出口 IP 归属哪些国家（如香港、日本、新加坡、美国）、是否为原生 IP 以便顺利使用 ChatGPT 和 Netflix；另一种则是误以为机场服务商提供类似于“独享静态住宅代理 IP / API 动态 IP 池”的独立代理 IP 业务。',
          '这里必须做出清晰的技术界定：机场订阅提供的节点 IP 本质上是“多用户共享的代理出口”。虽然第三方评测线索提及极连云部署了针对流媒体和 AI 优化的原生出口节点，但这并不等同于跨境电商多店铺防关联、指纹浏览器或大规模爬虫采集所需的“独享静态住宅 IP”。如果你需要的是严格意义上的独享住宅代理 IP，应选择专业的代理 IP 基础设施商，而非普通机场订阅。',
        ],
      },
      {
        id: 'ai-streaming-impact',
        heading: '二、出口 IP 类型如何影响 ChatGPT、Claude 与流媒体体验',
        paragraphs: [
          '为什么有些节点能秒开 ChatGPT 和 Netflix，而有些节点却频繁弹出 Cloudflare 人机验证或直接提示“Access Denied”？核心原因在于目标平台对出口 IP 的 ASN（自治系统号）与历史行为风控。',
          '普通廉价数据中心（Hosting）IP 段因为常被大量自动化脚本使用，风控分值极高，很容易被 Anthropic（Claude）、OpenAI 或 Netflix 拉黑；而具备当地 ISP 广播属性的“原生 IP”或配合干净 DNS 解锁策略的节点，在合规地区内的通过率则高得多。此外，使用 AI 工具时尽量通过客户端规则将 ChatGPT/Claude 固定在单一地区（如美国或新加坡）的同一节点，避免短时间内在港、日、美之间频繁跳变 IP，也能显著降低账号触发安全风控的概率。',
        ],
      },
      {
        id: 'verify-ip',
        heading: '三、接入服务后如何自检当前节点的出口 IP 质量',
        paragraphs: [
          '无论使用 [极连云](/providers/jilianyun/) 还是其他任何服务商，接入订阅后你都可以通过本站 [IP 与网络检测工具导航](/resources/tools/) 中收录的开源或免费工具进行客观自检：1）打开 IPinfo.io 查看当前出口 IP 的 Country（归属地）与 ASN Type（是 ISP 还是 Hosting）；2）使用 Scamalytics 检查 IP 欺诈风险分值；3）使用 BrowserLeaks 检查浏览器是否存在 WebRTC 或 DNS 真实地址泄露。用可验证的指标代替宣传话术，才是控制风险的最佳方式。',
        ],
      },
    ],
  },
];
