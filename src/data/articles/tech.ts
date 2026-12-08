import type { ArticleMeta } from '@/types/atlas';

export const techArticles: ArticleMeta[] = [
  {
    slug: 'vpn-vs-proxy-vs-airport',
    title: 'VPN、HTTP 代理、SOCKS5 代理与机场订阅有什么区别',
    description: '深度澄清跨境网络工具领域最容易混淆的四大概念：商业 VPN、HTTP/SOCKS5 代理协议与分流订阅（机场），从网络层级到分流粒度全面对比。',
    category: 'tech',
    categoryLabel: '基础概念百科',
    canonical: '/learn/vpn-vs-proxy-vs-airport/',
    directAnswer: '传统 VPN 在操作系统网络层建立加密虚拟网卡并接管全部流量；HTTP 与 SOCKS5 是应用层或会话层代理协议，通常只代理单个软件请求；“机场”则是提供多地区代理节点与规则订阅的服务商，借助 Clash/Shadowrocket 等客户端实现按域名精细分流。',
    updatedAt: '2026-12-08',
    author: 'Network Atlas 网络协议组',
    status: 'published',
    applicableConditions: [
      '初次接触跨境网络工具、经常把 VPN/代理/机场/梯子混为一谈的读者',
      '希望从底层网络模型理解分流原理与安全边界的技术用户',
    ],
    limitations: [
      '部分现代代理客户端开启 TUN 模式后，在行为表现上接近 VPN 的全局网卡接管，但其底层协议栈与路由规则引擎仍有本质区别',
    ],
    evidence: [
      { label: 'IETF RFC 1928 (SOCKS5) / RFC 9110 (HTTP)', type: 'official', date: '2026-12-08' },
    ],
    relatedSlugs: ['iplc-vs-iepl', 'proxy-ip-types', 'jilianyun-vpn-vs-traditional'],
    faqs: [
      { q: '手机和电脑上把机场订阅称为 VPN 准确吗？', a: '日常口语习惯这样叫，但技术上机场提供的是代理节点与分流规则订阅，需配合 Clash Verge Rev 或 Shadowrocket 等代理客户端运行，与传统 IPSec/WireGuard 全局 VPN 不同。' },
      { q: '为什么开了本地代理端口，有些软件还是连不上？', a: '因为传统 HTTP/SOCKS5 监听端口（如 7897）只处理主动读取系统代理的软件；遇到不遵守系统代理的应用或命令行工具时，需要在客户端开启 TUN 虚拟网卡模式。' },
    ],
    sections: [
      {
        id: 'why-confused',
        heading: '一、为什么中文网络圈常把这四个概念混为一谈？',
        paragraphs: [
          '在日常搜索中，无论是寻找开源代理客户端，还是寻找 [极连云](/providers/jilianyun/)、[光年梯](/providers/guangnianti/) 这类节点订阅服务，用户都习惯统称为“VPN”或“梯子”。从营销和沟通成本上看，这样叫固然简单，但一旦遇到“为什么开了工具国内网页变慢了”“为什么浏览器能上 Google 但终端 Git 报错”“为什么商家说不支持某协议”等问题时，概念混淆就会直接导致排障无从下手。',
          '把它们放回计算机网络的 OSI/TCP-IP 分层模型中，各自的分工其实非常清晰：VPN 工作在更底层的虚拟网卡隧道；HTTP/SOCKS5 是具体的本地或远程代理通信协议；而“机场”则是把多台海外服务器节点与分流规则打包成订阅 URL 的服务模式。',
        ],
      },
      {
        id: 'vpn-layer',
        heading: '二、传统 VPN（Virtual Private Network）：全局虚拟网卡隧道',
        paragraphs: [
          '传统 VPN（如 WireGuard、OpenVPN、IPSec/IKEv2）最初设计用于企业员工远程安全接入公司内网。当你在手机或电脑上开启传统 VPN 时，它会在操作系统中创建一块虚拟网卡，把所有离开设备的 IP 数据包封装加密，统一发往远程 VPN 网关。',
          '这种架构的优点是覆盖彻底、配置极简（点一下 Connect 按钮即可接管整机流量），且知名海外商业 VPN 通常有严谨的隐私协议。但它在中国大陆复杂网络环境下面临两个明显短板：第一，标准 VPN 握手特征显著，在公网高峰期极易受到干扰或降速；第二，默认全局流量出国会导致访问国内服务绕远路，体验割裂。',
        ],
      },
      {
        id: 'http-socks5',
        heading: '三、HTTP 代理与 SOCKS5 代理：轻量协议与本地监听端口',
        paragraphs: [
          'HTTP 代理（含 HTTPS CONNECT 隧道）工作在应用层，主要理解并转发 HTTP/HTTPS 网页请求；而 **SOCKS5** 工作在会话层，不关心上层具体是网页、SSH 还是游戏数据包，能够同时代理 TCP 与 UDP 流量，通用性更强。',
          '需要特别注意：原生的 HTTP 与 SOCKS5 协议本身**不具备高强度的抗审查加密混淆能力**。如果你直接把一台海外服务器上的明文 SOCKS5 端口暴露在公网上连接，极易被拦截或阻断。因此，今天我们在 Clash Verge Rev 或 v2rayN 中看到的 `127.0.0.1:7897` HTTP/SOCKS5 端口，只是“本地软件与代理客户端之间的内部交接窗口”；真正离开你电脑发往海外的跨境段，是由客户端使用 Shadowsocks、Trojan、VLESS 或 Hysteria2 加密封装后传输的。',
        ],
      },
      {
        id: 'airport-sub',
        heading: '四、机场订阅：节点集群 + 规则分流引擎的现代组合',
        paragraphs: [
          '“机场”这一称呼源自早期主流代理软件 Shadowsocks 的图标（一架纸飞机）。今天成熟的机场服务不再只是给你一个单节点 IP，而是提供一条包含几十上百个不同地区节点（港、日、新、美、欧等）以及分流策略的 **Subscription URL（订阅链接）**。',
          '通过将订阅链接导入 [Clash Verge Rev](/learn/clash-verge-rev-guide/)、[Shadowrocket](/clients/shadowrocket/) 或 [sing-box](/clients/sing-box-hiddify/)，你可以在本地实现“毫秒级智能分流”：国内流量直连不耗费套餐流量、追踪域名直接拦截、GitHub/Google 走亚太低延迟节点、ChatGPT/Claude 自动固定到美西或新加坡干净出口。这种架构兼顾了速度、成本与灵活性，也是当前中文用户最主流的跨境接入方式。',
        ],
      },
    ],
  },
  {
    slug: 'iplc-vs-iepl',
    title: 'IPLC 与 IEPL 专线是什么？和 BGP、CN2 中转线路有什么区别',
    description: '深度解析跨境传输常见的公网直连、BGP 多线中转、CN2 GIA 与 IPLC/IEPL 专线技术架构、抗干扰能力与真实成本差异。',
    category: 'tech',
    categoryLabel: '线路拓扑原理',
    canonical: '/learn/iplc-vs-iepl/',
    directAnswer: '公网直连与普通 BGP 中转依然经过公网国际出口，晚高峰易受丢包与抖动影响；IPLC（国际专线）与 IEPL（以太网专线）通过运营商内网点对点跨境传输，不经过公网拥堵路由，晚高峰稳定性最高，但带宽采购成本显著高于公网中转。',
    updatedAt: '2026-12-08',
    author: 'Network Atlas 网络协议组',
    status: 'published',
    applicableConditions: [
      '需要高频远程办公、跨境视频会议、低延迟开发或对晚高峰丢包极度敏感的用户',
      '想辨别服务商宣传中“全专线”“IEPL”“BGP 中转”真实含金量的读者',
    ],
    limitations: [
      '部分服务商可能将普通公网中转节点直接命名为“IEPL 专线”，仅凭节点名称无法证明真实走线，需结合多时段丢包率与路由追踪规律综合判断',
    ],
    evidence: [
      { label: '跨境传输路由公开技术资料', type: 'official', date: '2026-12-08' },
    ],
    relatedSlugs: ['vpn-vs-proxy-vs-airport', 'peak-hour-troubleshooting', 'airport-guide-2026'],
    faqs: [
      { q: 'IPLC 和 IEPL 在实际使用中哪个更好？', a: '两者都走运营商内网点对点跨境通道，普通用户体感差异极小；决定实际稳定性的往往是服务商的国内入口带宽冗余与超售控制比例。' },
      { q: '看到 10 元以下套餐也写着“全 IEPL 专线”可信吗？', a: '需保持警惕。真正的物理与以太网专线带宽采购成本远高于公网中转，过低单价往往意味着严重超售或仅部分节点走中转。' },
    ],
    sections: [
      {
        id: 'direct-vs-transit',
        heading: '一、公网直连与 BGP 中转：为什么晚高峰体验天差地别',
        paragraphs: [
          '当你的设备不经任何国内中转服务器、直接连接一台海外 VPS（例如美国洛杉矶或日本东京机房）时，数据包必须独自穿过国内运营商的骨干网并排队挤过民用国际出口（如 163 骨干网）。在工作日晚间 20:00 至 23:00 的用网高峰期，民用出口带宽高度拥堵，直连线路的丢包率往往会飙升至 10%–30% 以上，表现为网页转圈、SSH 断连、4K 视频缓冲卡死。',
          '**BGP 多线中转**则是为了解决“跨网绕路与入口拥堵”而生的主流方案。服务商在国内租用具备电信、联通、移动多线 BGP 接入的入口服务器（俗称“国内入口/中转机”）。你的流量先高速接入离你最近的国内三网优化入口，再由该机房通过更优质的商务跨境带宽（如 CN2 GIA、CUII 9929 或 CMI 优化路由）转发至海外落地节点。BGP 中转显著降低了跨运营商延迟，是市面上绝大多数高性价比主力机场的核心架构。',
        ],
      },
      {
        id: 'iplc-iepl',
        heading: '二、IPLC 与 IEPL 专线：它们到底好在哪里？',
        paragraphs: [
          '尽管 BGP 中转与 CN2 GIA 已经改善了路由，但只要走的是公共互联网国际出口，在极端高峰期或网络波动时期依然可能受到公网策略的连带影响。而 **IPLC（International Private Leased Circuit，国际专线）** 与 **IEPL（International Ethernet Private Line，国际以太网专线）** 则完全跳出了民用公网的拥堵队列。',
          '从技术架构上看，IPLC 基于传统的 SDH/TDM 传输体制，而 IEPL 则基于现代以太网技术（支持更灵活的带宽颗粒度与动态调整），两者本质上都是运营商提供的“点对点跨境内网通道”（例如从深圳或上海机房通过运营商内部光缆直通香港或日本机房）。数据在跨境段不经过公共互联网防火墙的常规审查队列，既不会因为单节点流量特征被轻易阻断，也不会和海量民用宽带争抢出口队列。因此，真正的 IPLC/IEPL 专线在晚高峰往往能保持接近零丢包与极低的延迟抖动。',
        ],
      },
      {
        id: 'cost-and-myths',
        heading: '三、专线为什么更贵？如何识别“假专线”宣传',
        paragraphs: [
          '物理与以太网跨境专线的带宽采购成本按 Mbps 计价，往往是普通海外 VPS 公网流量的数十倍。这也是为什么真正全线采用 IPLC/IEPL 的服务商很难出现“一年 30 元无限流量”这种违背基础算术的价格。如果某家极低价机场宣称“全员百兆 IEPL 专线不限流量”，大概率是文字游戏或严重超售。',
          '对于普通用户来说，也不必迷信“非专线不可”：如果你主要是日常查资料、看 1080P/4K 视频，优质的 BGP 多线中转已经完全够用；只有当你高频依赖实时音视频会议、远程桌面、AI 编程工具或对晚高峰零卡顿有刚性需求时，才值得为真正的 IPLC/IEPL 专线支付更高的每 GB 成本。',
        ],
      },
    ],
  },
  {
    slug: 'proxy-ip-types',
    title: '代理 IP 是什么？原生 IP、住宅 IP、机房 IP 与静态 IP 全面对比',
    description: '彻底搞懂为什么某些节点看不了 Netflix 或触发 ChatGPT 验证，系统对比机房 IP、原生 IP、广播 IP、住宅 IP 与静态/动态 IP。',
    category: 'tech',
    categoryLabel: 'IP 与风控百科',
    canonical: '/learn/proxy-ip-types/',
    directAnswer: '机房 IP 来自数据中心（ASN 标记为 Hosting），成本低但极易被流媒体与 AI 平台风控；原生 IP 指注册地与机房物理位置一致的 IP；住宅 IP 属于家庭宽带运营商（ISP），风控率最低但带宽成本高。任何 IP 类型都不构成目标平台的永久解锁保证。',
    updatedAt: '2026-12-08',
    author: 'Network Atlas 网络协议组',
    status: 'published',
    applicableConditions: [
      '使用 ChatGPT、Claude、Gemini、Netflix、Disney+ 或 TikTok 遇到地区限制与频繁验证的用户',
      '需要区分“机场节点出口 IP”与“跨境电商独立住宅代理 IP”的读者',
    ],
    limitations: [
      'IP 风控数据库（如 MaxMind、IPinfo、Scamalytics）由第三方动态更新，任何“原生/住宅 IP”均无法保证永久不被目标平台拉黑',
    ],
    evidence: [
      { label: 'IPinfo ASN 与托管商分类规范', type: 'official', date: '2026-12-08' },
    ],
    relatedSlugs: ['jilianyun-ip-and-nodes', 'vpn-vs-proxy-vs-airport', 'airport-guide-2026'],
    faqs: [
      { q: '原生 IP 一定能稳定看 Netflix 或用 ChatGPT 吗？', a: '不一定。虽然原生 IP 与低风控住宅 IP 的通过率更高，但目标平台的风控列表会持续更新，且多用户共享同一节点出口时仍可能触发人机验证。' },
      { q: '如何自行检测当前节点的出口 IP 类型？', a: '可使用本站 [IP 与网络检测工具导航](/resources/tools/) 收录的 IPinfo、Scamalytics 与 BrowserLeaks 检查 ASN 归属、风险分值及 WebRTC 泄露情况。' },
    ],
    sections: [
      {
        id: 'hosting-vs-isp',
        heading: '一、机房 IP（Hosting）与住宅 IP（ISP）的底层区分',
        paragraphs: [
          '当你的代理请求抵达海外网站（如 OpenAI、Anthropic、Netflix 或海外银行）时，对方服务器首先看到的是你的出口 IP 地址，并会立即查询该 IP 所属的 **ASN（自治系统号）** 与数据库标签。',
          '**机房 IP（Data Center / Hosting IP）**：归属于 AWS、Google Cloud、DigitalOcean、Vultr 或各类 IDC 机房运营商。它的特点是带宽极大、成本低廉、稳定在线，但由于市面上 99% 的爬虫、批量注册脚本和代理池都跑在机房 IP 上，流媒体与 AI 平台对 Hosting IP 段有着极高的警惕度，轻则反复弹出 Cloudflare 人机验证，重则直接禁止登录或锁死版权内容。',
          '**住宅 IP（Residential / ISP IP）**：归属于海外真实的家庭宽带运营商（如美国 AT&T、Comcast，日本 NTT，香港 HKBN 等）。在目标平台看来，住宅 IP 背后是一个真实的家庭居民用户，因此信任度最高、风控触发率最低。但它受限于家庭宽带的上传带宽与高昂的资源获取成本，很少作为大规模下载或重度 4K 视频的常规主力节点，更多用于账号注册、跨境电商后台或高风控 AI 场景。',
        ],
      },
      {
        id: 'native-vs-broadcast',
        heading: '二、什么是“原生 IP”和“广播 IP”？',
        paragraphs: [
          '在机场节点列表中经常能看到“原生 IP”字样。所谓**原生 IP**，是指该 IP 地址在区域互联网注册机构（如 ARIN、APNIC、RIPE）中的注册归属国家，与当前服务器的实际物理机房所在地完全一致（例如美国机房使用的是美国本地注册的 IP 段）。',
          '与之相对的是**广播 IP（Announced / GeoIP 漂移）**：机房从其他国家购买或租用了一段闲置 IP，通过 BGP 广播技术将其“迁移”到另一个国家的服务器上使用（比如把非洲或欧洲公司的 IP 段广播到香港机房）。虽然延迟确实是香港本地延迟，但许多流媒体数据库仍将其识别为原归属地，导致“明明连着香港节点，Netflix 却不显示港剧片库甚至判定为代理工具”。',
        ],
      },
      {
        id: 'static-vs-dynamic',
        heading: '三、静态 IP 与动态 IP：机场节点与独立代理产品的边界',
        paragraphs: [
          '**静态 IP** 指在较长周期内固定不变的出口地址，适合需要保持登录会话稳定、避免频繁异地登录风控的工作场景；**动态 IP** 则按一定时间周期或每次重连自动轮换。',
          '需要特别提醒的是：绝大多数面向日常加速的“机场订阅”（包括极连云、大佬云等），其节点出口 IP 本质上是**多用户共享的代理出口**。即便某些节点提供了原生或家宽属性以改善 ChatGPT 与 Netflix 体验，它也不同于跨境电商防关联专用的“独享静态住宅代理 IP”。如果你在评估服务商时遇到“XX IP”等检索词，务必先厘清自己需要的是“干净的共享加速节点”，还是“独享 HTTP/SOCKS5 代理 IP”。',
        ],
      },
    ],
  },
  {
    slug: 'peak-hour-troubleshooting',
    title: '机场晚高峰卡顿的排查方法与延迟、抖动、丢包解析',
    description: '科学区分本地 Wi-Fi 干扰、DNS 污染、运营商跨省 QOS 与节点过载，给出可落地的四步晚高峰排障流程。',
    category: 'tech',
    categoryLabel: '排障与网络诊断',
    canonical: '/learn/peak-hour-troubleshooting/',
    directAnswer: '晚高峰（20:00–23:00）卡顿通常源于国际出口拥堵、节点高负载、本地 DNS 解析异常或客户端多代理冲突。排查应按“先测本地直连网关 -> 排除浏览器扩展冲突 -> 对比不同区域节点负载延迟与丢包 -> 检查协议与 TUN 模式”四步定位，避免盲目更换服务商。',
    updatedAt: '2026-12-08',
    author: 'Network Atlas 网络协议组',
    status: 'published',
    applicableConditions: [
      '白天速度飞快但一到晚上 8 点至 11 点网页缓冲缓慢、视频分辨率自动降级的用户',
      '想看懂测速工具中 Ping、Jitter（抖动）与 Packet Loss（丢包）真实含义的读者',
    ],
    limitations: [
      '若本地宽带运营商在特定时段对跨省出口存在严厉 QOS 限速，单纯调整客户端参数只能部分缓解，无法突破物理带宽上限',
    ],
    evidence: [
      { label: 'Network Atlas 排障标准流程', type: 'official', date: '2026-12-08' },
    ],
    relatedSlugs: ['iplc-vs-iepl', 'clash-verge-rev-guide', 'subscription-leak-response'],
    faqs: [
      { q: '为什么客户端里 Ping 只有 50ms，打开网页却很慢？', a: '客户端列表显示的多为空载 TCP/ICMP 延迟，未体现晚高峰丢包率、负载抖动（Bufferbloat）或本地 DNS 解析延迟。' },
      { q: '遇到晚高峰卡顿时应该切节点还是切换协议/模式？', a: '建议先禁用多余浏览器代理扩展确认无端口冲突，随后切换不同区域或不同国内运营商入口节点，并在客户端保留规则分流模式（Rule）。' },
    ],
    sections: [
      {
        id: 'metrics-explained',
        heading: '一、延迟、抖动与丢包：真正决定卡顿的三个指标',
        paragraphs: [
          '很多用户判断节点好坏只看客户端列表里显示的绿色数字（比如 `65 ms`），但实际上，**空载延迟低并不代表不卡**。',
          '1）**延迟（Latency / RTT）**：数据包从你设备出发到达目标再返回所需的时间。香港/日本节点通常在 40–100 ms，美西节点在 140–200 ms。2）**抖动（Jitter）**：延迟的波动幅度。如果一个节点这秒是 60 ms，下一秒突然跳到 450 ms，虽然平均值不高，但语音通话、远程桌面和网页加载就会显得极其卡顿。3）**丢包率（Packet Loss）**：数据包在传输途中丢失的比例。只要丢包率超过 2%–3%，TCP 协议就会不断触发重传并大幅压低发送窗口，导致哪怕你有千兆宽带，实际下载速度也会跌到几百 KB/s。',
        ],
      },
      {
        id: 'four-steps',
        heading: '二、四步快速排查法：定位瓶颈究竟在哪里',
        paragraphs: [
          '第一步：**排除本地客户端与浏览器扩展冲突**。检查 Chrome/Edge 中是否同时开启了 SwitchyOmega 等代理插件或残留了其他 VPN 软件的虚拟网卡。多个代理同时接管端口会导致请求死循环或严重延迟，排障时应先禁用浏览器代理扩展，仅保留 Clash Verge Rev 或 Shadowrocket 单独运行。',
          '第二步：**检查本地路由器与 Wi-Fi 信道**。晚间家庭成员集中刷视频时，老旧路由器 NAT 转发性能不足或 2.4GHz Wi-Fi 同频干扰也会造成严重丢包。可尝试用网线直连或切换至 5GHz Wi-Fi 后再测。',
          '第三步：**切换区域与入口节点做横向比对**。如果香港节点晚高峰全线卡顿，先不要急着判定机场不行，尝试切换至日本、新加坡或带有不同国内入口标记（如移动/联通/电信专属入口）的节点。不同省份运营商在不同时段的国际负载差异极大。',
          '第四步：**使用负载测速验证真实吞吐**。打开本站 [网络检测工具导航](/resources/tools/) 收录的 Cloudflare Speed Test（`speed.cloudflare.com`），重点观察测试页面中的 **Loaded Latency（负载延迟）** 与 **Packet Loss（丢包率）**，以及是否开启了正确的 Rule 分流与 DNS 设置（如 Fake-IP 模式通常能减少 DNS 递归等待时间，提升网页首屏响应速度）。若确认单一服务商长期在晚间 20:00–23:00 连续丢包，可参考 [2026 机场选购指南](/recommend/airport-2026/) 配置一家按量不限时服务作为冗余备用。',
        ],
      },
    ],
  },
  {
    slug: 'subscription-leak-response',
    title: '机场订阅链接泄露怎么办？以及流量倍率与账号安全说明',
    description: '订阅链接等同于你的代理账号凭证。本文详解订阅泄露后的应急处置流程、流量倍率（0.5x/2x/3x）计算方式与密码隔离原则。',
    category: 'tech',
    categoryLabel: '安全与计费',
    canonical: '/learn/subscription-leak-response/',
    directAnswer: '订阅链接中包含你的专属鉴权 Token，一旦泄露他人即可直接拉取并使用你的全部节点流量。发现异常耗流或误传链接后，应立即登录控制台点击「重置订阅链接（Reset Token）」，并在所有设备删除旧配置重新导入。',
    updatedAt: '2026-12-08',
    author: 'Network Atlas 安全与合规组',
    status: 'published',
    applicableConditions: [
      '发现后台剩余流量在未使用时段异常暴增的用户',
      '曾在微信群、公开论坛或在线工具中粘贴过订阅链接的读者',
    ],
    limitations: [
      '极少数老旧面板若不提供自助重置 Token 功能，需立即提交工单联系服务商人工注销旧凭证',
    ],
    evidence: [
      { label: '主流代理面板鉴权 Token 机制说明', type: 'official', date: '2026-12-08' },
    ],
    relatedSlugs: ['clash-verge-rev-guide', 'airport-guide-2026', 'peak-hour-troubleshooting'],
    faqs: [
      { q: '把订阅链接发到网上“在线订阅转换”安全吗？', a: '不安全。订阅链接内含鉴权 Token，一旦粘贴给不可信的第三方转换站点，等同于把账号使用权交给他人，建议直接使用 Clash Verge Rev 或 sing-box 本地解析。' },
      { q: '重置订阅链接后，之前充值的套餐流量和有效期会清零吗？', a: '不会。重置订阅仅替换 URL 中的鉴权 Token 使旧链接失效，账户内的剩余流量与到期时间保持不变。' },
    ],
    sections: [
      {
        id: 'why-token-matters',
        heading: '一、为什么订阅链接绝对不能发给别人或传到网上？',
        paragraphs: [
          '一条标准的订阅链接通常形如 `https://domain.example/api/v1/client/subscribe?token=xxxxxx`。后面的 `token` 字符串相当于你在这家机场的“免密登录通行证”。任何拿到这条链接的人，无需知道你的注册邮箱和密码，就能直接将其导入自己的手机或电脑客户端使用你的节点。',
          '更严重的是，如果你在公共论坛截图求助、把订阅链接贴进未知的在线“订阅格式转换网站”，甚至贴进公开共享的 AI 对话记录中，不仅你的套餐流量会被迅速耗尽，部分严格限制“同时在线 IP 数”的服务商还会因为检测到多地并发连接而直接判定你违规共享账号，从而触发封号。',
        ],
      },
      {
        id: 'emergency-steps',
        heading: '二、怀疑订阅泄露后的四步应急处置',
        paragraphs: [
          '1）**立即重置订阅地址**：登录服务商官网控制台，在仪表盘找到「重置订阅信息 / 重置链接」按钮并确认执行。重置后，原本泄露的那条旧 Token 链接会立刻失效。',
          '2）**更新全部自有设备**：由于旧链接已作废，你需要打开自己电脑、手机上的 Clash Verge Rev、Shadowrocket 或 v2rayN，删除旧配置并重新导入新生成的订阅链接。',
          '3）**修改账户登录密码**：如果怀疑不仅订阅链接泄露、连邮箱密码也可能存在撞库风险，请同步更换为一个高强度随机密码（切勿与常用国内网站密码相同）。',
          '4）**核查在线设备数与流量日志**：在控制台检查是否存在未知设备连接记录，确认危机已彻底解除。',
        ],
      },
      {
        id: 'multiplier',
        heading: '三、流量倍率怎么计算？（为什么用了 10GB 却扣了 20GB）',
        paragraphs: [
          '除了订阅泄露导致流量莫名减少外，另一个常见误解是“流量倍率”。部分机场为了平衡不同线路的成本差异，会在节点名称后方标注倍率，例如 `0.5x`、`1x`、`2x`、`3x`。',
          '计算规则非常直观：**实际扣除流量 = 真实消耗流量 × 节点倍率**。举例来说，如果你使用标注 `2x` 的昂贵专线节点下载了一个 1GB 的文件，系统后台会从你的月度配额中扣除 2GB；反之，如果你在下载大型开源镜像或更新游戏时切换到 `0.5x` 低倍率普通节点，下载 1GB 仅扣除 0.5GB 流量。因此在日常使用中，养成“看高清长视频与大文件下载尽量选 `1x` 或低倍率节点，AI 对话与高频办公使用高稳专线节点”的习惯，能大幅延长套餐的可用周期。',
        ],
      },
    ],
  },
];
