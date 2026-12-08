import type { ArticleMeta } from '@/types/atlas';

export const clientArticles: ArticleMeta[] = [
  {
    slug: 'clash-verge-rev-guide',
    title: 'Clash Verge Rev 使用指南：安装验证、Mihomo 内核与规则模式详解',
    description: '从 GitHub 官方仓库校验下载、订阅安全导入到 Rule/Global/Direct 模式与 TUN 虚拟网卡配置，全面掌握桌面端主力客户端 Clash Verge Rev。',
    category: 'client',
    categoryLabel: '客户端教程',
    canonical: '/learn/clash-verge-rev-guide/',
    directAnswer: 'Clash Verge Rev 是目前 Windows、macOS 与 Linux 桌面端最主流的开源代理客户端，内置 Mihomo（原 Clash.Meta）内核。日常使用推荐保持在 Rule（规则模式），仅在排查特定站点分流异常时临时切换 Global；需要代理终端命令行或无视系统代理的应用时，应开启 TUN 模式。',
    updatedAt: '2026-12-08',
    author: 'Network Atlas 客户端兼容组',
    status: 'published',
    applicableConditions: [
      '使用 Windows 10/11、macOS（Intel / Apple Silicon）或 Linux 桌面端导入机场订阅的用户',
      '从已停更的原版 Clash for Windows / ClashX 迁移至现代 Mihomo 生态的读者',
    ],
    limitations: [
      '请务必仅从 GitHub 官方发布页下载安装包，避免搜索结果中捆绑恶意程序或恶意木马的第三方打包站',
      '部分主推自研客户端的服务商（如光年梯存在第三方限制线索）需先核实是否开放通用 Mihomo YAML 订阅',
    ],
    evidence: [
      { label: 'Clash Verge Rev 官方开源文档', type: 'official', date: '2026-12-08' },
      { label: 'MetaCubeX / Mihomo 内核规范', type: 'official', date: '2026-12-08' },
    ],
    relatedSlugs: ['mihomo-vs-clash-meta', 'subscription-leak-response', 'guangnianti-clients'],
    faqs: [
      { q: '日常使用应该选 Rule 模式还是 Global 模式？', a: '95% 以上场景推荐保持在 Rule（规则模式），仅将海外站点转发至代理，国内软件直连不绕路；Global 全局模式仅用于排查漏网规则域名。' },
      { q: '终端命令行 git 或 npm 不走代理怎么办？', a: '可在 Clash Verge Rev 设置中开启 TUN 模式接管底层虚拟网卡流量，或在终端设置 HTTP/HTTPS 代理环境变量指向本地 7897 端口。' },
    ],
    sections: [
      {
        id: 'download-safety',
        heading: '一、安全下载与安装前核验（避开仿冒钓鱼包）',
        paragraphs: [
          '在原版 Clash for Windows 删库停更之后，搜索引擎中充斥着大量以“Clash 中文官网”“Clash 破解版下载”为名的钓鱼站点，其中不少安装包被植入了窃取浏览器 Cookie、加密货币钱包或订阅链接的恶意脚本。因此，安装 Clash Verge Rev 的第一条铁律是：只从官方 GitHub Releases 页面（`github.com/clash-verge-rev/clash-verge-rev`）获取对应系统架构的安装文件。',
          '下载时请核对系统架构：Windows 64 位常规电脑选择 `x64-setup.exe`；搭载 M1/M2/M3/M4 芯片的 Mac 选择 `aarch64.dmg`（Intel 芯片选择 `x64.dmg`）。若在 macOS 上首次打开提示“无法验证开发者”，请先确认下载来源确为官方仓库，再前往系统设置的“隐私与安全性”中点击“仍要打开”。',
        ],
      },
      {
        id: 'import-profile',
        heading: '二、订阅链接导入与更新策略',
        paragraphs: [
          '打开 Clash Verge Rev 后，进入左侧「订阅（Profiles）」面板。将服务商后台复制的 Clash 通用订阅 URL 粘贴至顶部输入框，点击「导入（Import）」。导入成功后，强烈建议右键该配置或点击配置详情，将自动更新间隔设置为 `1440` 分钟（24 小时）或 `720` 分钟（12 小时），以确保机场节点发生 IP 轮换或端口维护时，本地客户端能够自动同步最新列表。',
          '需要注意的是，部分服务商在导入订阅时若遇到超时或拉取失败，通常是因为本地网络屏蔽了默认订阅域名，而非客户端故障。此时可先确认服务商是否提供了备用订阅地址，切勿把自己的订阅链接粘贴到不知名的在线“订阅转换网站”——详见 [订阅泄露应急指南](/learn/subscription-leak-response/)。',
        ],
      },
      {
        id: 'modes',
        heading: '三、Rule、Global 与 Direct 三种分流模式的区别',
        paragraphs: [
          '在「代理（Proxies）」页面顶部，你会看到三个核心工作模式按钮：Rule（规则模式）、Global（全局模式）和 Direct（直连模式）。对于 95% 以上的日常场景，请始终保持在 **Rule（规则模式）**。在此模式下，Mihomo 内核会根据预设的 GeoIP 数据库与域名分流列表，自动放行国内网站、微信、网银与局域网设备走直连，仅将海外被屏蔽或需要跨境加速的流量转发给代理节点。',
          '**Global（全局模式）**会把所有请求（包括国内网站与系统更新）统统塞进你选定的单一代理节点。它不仅会导致打开国内网页变慢、白白消耗昂贵的套餐流量，还可能触发国内 App 的异地安全验证。Global 模式仅推荐在怀疑某海外冷门域名未被分流规则收录时，用于临时排查测试。**Direct（直连模式）**则相当于暂停代理转发，所有流量直接通过本地网络发出。',
        ],
      },
      {
        id: 'system-vs-tun',
        heading: '四、系统代理（System Proxy）与 TUN 虚拟网卡模式怎么选',
        paragraphs: [
          '在「设置（Settings）」界面中有两个关键开关：系统代理与 TUN 模式。**系统代理**会在操作系统层面设置 HTTP/SOCKS5 本地监听端口（默认通常为 `7897`），Chrome、Edge、Safari 等浏览器会自动读取该设置，配置简单且无需管理员权限；但终端命令行（如 `git`、`curl`、`npm`、`pip`）、Docker 容器或某些桌面客户端（如部分 IDE 插件与游戏）默认不走系统代理。',
          '当你需要让命令行工具、桌面开发软件或不支持系统代理的应用程序也能稳定走分流规则时，就应当开启 **TUN 模式**。TUN 会在系统底层创建一张虚拟网卡，在三层网络层接管流量并交由 Mihomo 统一分流。首次开启 TUN 模式通常需要安装/授权系统服务模式（Service Mode）。使用完毕或遇到公司内网 VPN 冲突时，可随时关闭 TUN 恢复纯系统代理。',
        ],
      },
    ],
  },
  {
    slug: 'mihomo-vs-clash-meta',
    title: 'Mihomo 与 Clash Meta 有什么区别？为什么旧版 Clash 会解析失败',
    description: '梳理 Clash 核心演进脉络，解释 Clash.Meta 更名为 Mihomo 的历史背景，以及原版 Clash 无法解析 VLESS/Hysteria2 的技术原因。',
    category: 'client',
    categoryLabel: '客户端内核',
    canonical: '/learn/mihomo-vs-clash-meta/',
    directAnswer: 'Mihomo 就是原 Clash.Meta 内核的正式新名称，两者属于同一开源项目演进脉络，只是在不同阶段使用了不同名称。由于原版 Clash 内核早已停更，不支持 VLESS Reality、Hysteria2、TUIC 等新一代抗封锁协议，因此用旧版客户端导入现代机场订阅常常会直接报错。',
    updatedAt: '2026-12-08',
    author: 'Network Atlas 客户端兼容组',
    status: 'published',
    applicableConditions: [
      '遇到“unsupported proxy type”“订阅 YAML 解析失败”或节点全红提示的 Clash 用户',
      '想了解 Clash Verge Rev、FlClash、Mihomo Party、Stash 等客户端底层共性的读者',
    ],
    limitations: [
      '不同前端 UI 客户端集成上游 Mihomo 内核的同步速度略有差异，部分定制端可能滞后一到两个小版本',
    ],
    evidence: [
      { label: 'MetaCubeX / Mihomo 开源仓库演进记录', type: 'official', date: '2026-12-08' },
    ],
    relatedSlugs: ['clash-verge-rev-guide', 'guangnianti-clients', 'airport-guide-2026'],
    faqs: [
      { q: 'Mihomo 和 Clash.Meta 需要重新买机场套餐吗？', a: '不需要，只需卸载已停更的旧版 Clash 客户端，安装基于 Mihomo 内核的 Clash Verge Rev，再导入原机场的订阅链接即可。' },
      { q: '如果服务商只提供传统格式订阅，Mihomo 内核兼容吗？', a: '完全向后兼容。Mihomo 既支持所有传统 Shadowsocks/Trojan/VMess 配置，也支持 VLESS Reality、Hysteria2 等新协议。' },
    ],
    sections: [
      {
        id: 'history',
        heading: '一、从原版 Clash 到 Clash.Meta 再到 Mihomo 的演进',
        paragraphs: [
          '很多用户常困惑：“网上有的教程写 Clash Meta，有的软件里写 Mihomo，到底该下哪一个？”其实答案非常简单：在早期的开源社区中，原版 Clash 内核虽然奠定了基于 YAML 规则分流的标准，但在新协议支持上相对保守。于是社区开发者基于原版分支推出了功能更强的 **Clash.Meta** 内核。',
          '在 2023 年底原版 Clash 生态发生剧变、相关核心仓库归档停更后，Clash.Meta 开发团队（MetaCubeX）为了与旧生态清晰切割并持续迭代，将内核正式更名为 **Mihomo**。因此，今天你在 Clash Verge Rev、FlClash、Mihomo Party、OpenClash Meta 版或 Android 端 Clash Meta 中看到的 Mihomo 内核，本质上就是 Clash.Meta 的延续与升级版。',
        ],
      },
      {
        id: 'why-fail',
        heading: '二、为什么老版本 Clash 导入新机场订阅会频繁报错？',
        paragraphs: [
          '如果你还在电脑上保留着几年前的 Clash for Windows 0.19/0.20 或 ClashX，导入 2026 年主流机场的订阅时，大概率会弹出类似 `unsupported proxy type: hysteria2` 或 `invalid reality-opts` 的错误提示，甚至直接提示配置文件格式损坏。',
          '原因在于过去两年里，机场服务端为了应对更严格的公网阻断与深度包检测，广泛升级了传输协议：例如采用基于 QUIC 拥塞控制优化的 **Hysteria2**、无需自行申请 TLS 证书即可伪装主流大厂握手的 **VLESS + Vision + Reality**，以及 **TUIC v5**。这些协议在原版 Clash 停更时尚未普及或根本不存在于其解析器中，只有 Mihomo 与 sing-box 内核才具备完整的原生解析与并发测速能力。',
        ],
      },
      {
        id: 'migration',
        heading: '三、安全迁移与清理建议',
        paragraphs: [
          '为了避免协议不兼容以及旧版软件潜在的已知安全漏洞（例如早期版本曾暴露过本地 RESTful API 权限配置风险），我们建议：1）立即导出或备份个人自定义分流规则后，彻底卸载已停更的旧版 Clash 客户端；2）前往官方 GitHub 仓库或通过 [客户端矩阵](/clients/) 安装 **Clash Verge Rev**（桌面端）或 **sing-box / Hiddify**；3）若你在某些服务商（如 [光年梯](/providers/guangnianti/) 等存在第三方限制线索的平台）仍遇到订阅解析报错，应优先排查订阅地址是否提供了标准的 Mihomo 配置输出，而非盲目回退老版本软件。',
        ],
      },
    ],
  },
];
