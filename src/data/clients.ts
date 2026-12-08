export interface ClientGuide {
  slug: string;
  name: string;
  core: string;
  platforms: string[];
  protocols: string[];
  license: string;
  positioning: string;
  description: string;
  pros: string[];
  caveats: string[];
  recommendedFor: string;
  updatedAt: string;
}

export const clientGuides: ClientGuide[] = [
  {
    slug: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    core: 'Mihomo (Clash.Meta)',
    platforms: ['Windows', 'macOS', 'Linux'],
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC'],
    license: 'GPL-3.0 开源',
    positioning: '桌面端主力代理客户端',
    description: '基于 Tauri 与 Rust 构建的现代化 Mihomo 桌面客户端，支持 TUN 模式、规则覆写与多订阅管理。',
    pros: [
      '原生内置 Mihomo 内核，支持 Hysteria2、VLESS Reality 等新协议',
      '轻量级内存占用，支持系统代理与 TUN 虚拟网卡模式',
      '跨平台界面统一，规则分流策略组管理清晰',
    ],
    caveats: [
      '原版 Clash 核心已停止维护，请认准 Clash Verge Rev 官方仓库，勿下载未知改版包',
      '部分仅提供自研客户端的机场（如光年梯存在第三方限制线索）需先核对订阅格式',
    ],
    recommendedFor: 'Windows / macOS / Linux 桌面端主力用户',
    updatedAt: '2026-12-08',
  },
  {
    slug: 'shadowrocket',
    name: 'Shadowrocket (小火箭)',
    core: '自研多协议内核',
    platforms: ['iOS', 'iPadOS', 'macOS (Apple Silicon)'],
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'WireGuard'],
    license: '商业付费 (App Store)',
    positioning: 'iOS 生态通用订阅标准',
    description: 'iOS 平台最普及的多协议代理工具，支持订阅一键导入、按需连接与内置测速。',
    pros: [
      '对几乎所有主流机场订阅格式兼容性极高',
      '支持 iCloud 同步规则、MITM 与模块脚本',
      '内存占用极低，适合长期后台稳定驻留',
    ],
    caveats: [
      '需使用非中国大陆区 Apple ID 在 App Store 购买下载',
      '请勿从第三方未知共享账号或网页描述文件安装，避免隐私与账号锁死风险',
    ],
    recommendedFor: 'iPhone / iPad 日常与高阶用户',
    updatedAt: '2026-12-08',
  },
  {
    slug: 'v2rayn',
    name: 'v2rayN',
    core: 'Xray-core / sing-box / Mihomo',
    platforms: ['Windows', 'Linux', 'macOS'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2'],
    license: 'GPL-3.0 开源',
    positioning: 'Windows 经典多核心客户端',
    description: '支持按需切换 Xray-core 与 sing-box 内核的桌面客户端，在自定义节点与机场订阅间切换灵活。',
    pros: [
      '多核心自由切换，适合同时使用自建节点与机场订阅的用户',
      '支持真连接延迟测试与批量测速',
      '社区教程丰富，排查连接问题直观',
    ],
    caveats: [
      '界面偏向工程实用风，首次使用需注意开启系统代理或 TUN 权限',
      '导入 Clash YAML 订阅时需确认已启用 Mihomo/转换配置',
    ],
    recommendedFor: 'Windows 开发者与自建/机场双修用户',
    updatedAt: '2026-12-08',
  },
  {
    slug: 'v2rayng',
    name: 'v2rayNG',
    core: 'Xray-core',
    platforms: ['Android'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'WireGuard'],
    license: 'GPL-3.0 开源',
    positioning: 'Android 轻量稳定客户端',
    description: 'Android 端历史悠久且更新活跃的开源客户端，专注协议兼容性与低耗电后台连接。',
    pros: [
      'APK 体积小，兼容老旧与新款 Android 设备',
      '支持按应用分流（分应用代理），方便国内 App 直连',
    ],
    caveats: [
      '不支持直接解析复杂 Clash 策略组规则，若需 Clash 策略组建议使用 FlClash 或 Clash Meta for Android',
    ],
    recommendedFor: 'Android 手机轻量代理与分应用代理用户',
    updatedAt: '2026-12-08',
  },
  {
    slug: 'apple-clients',
    name: 'Stash / Surge / Quantumult X',
    core: 'Clash Meta / 独立内核',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2'],
    license: '商业买断/订阅制',
    positioning: 'Apple 生态进阶网络工具矩阵',
    description: '面向苹果生态的高阶网络调试与规则分流工具，在规则灵活性与 UI 体验上各有侧重。',
    pros: [
      'Stash 原生兼容 Clash/Mihomo 配置文件，支持跨设备 iCloud 同步',
      'Surge 具备企业级网络抓包、HTTP 重写与极高稳定性',
      'Quantumult X（圈 X）在轻量脚本与分流体验上深受 iOS 用户喜爱',
    ],
    caveats: [
      '授权价格高于 Shadowrocket，新手仅作日常翻墙无需盲目购买高价授权',
      'Quantumult X 对部分最新传输协议（如部分 Reality/Hysteria2 特性）更新节奏慢于 Mihomo/sing-box',
    ],
    recommendedFor: 'macOS / iOS 重度效率与网络调试用户',
    updatedAt: '2026-12-08',
  },
  {
    slug: 'sing-box-hiddify',
    name: 'sing-box & Hiddify',
    core: 'sing-box',
    platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android'],
    protocols: ['VLESS', 'Hysteria2', 'TUIC', 'Shadowsocks', 'Trojan', 'Naive'],
    license: 'GPL-3.0 开源',
    positioning: '新一代统一核心与跨平台开箱客户端',
    description: 'sing-box 以高性能与统一 JSON 配置著称，Hiddify 基于 sing-box 提供全平台一致的图形界面。',
    pros: [
      '性能优异，新协议（Hysteria2 / TUIC / Reality）支持速度最快',
      'Hiddify 兼顾新手一键导入与多语言界面',
    ],
    caveats: [
      '部分机场尚未提供原生 sing-box 订阅格式，需确认是否支持通用订阅转换',
    ],
    recommendedFor: '追求新协议抗封锁能力与跨平台统一体验的用户',
    updatedAt: '2026-12-08',
  },
];
