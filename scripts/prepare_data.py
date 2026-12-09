import csv
import json
import re
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / 'data' / 'raw'
OUT_DATA = ROOT / 'src' / 'data'
OUT_DATA.mkdir(parents=True, exist_ok=True)

# 1. 解析并清洗 providers.json & logo-candidates.json
providers_raw = json.loads((RAW / 'providers.json').read_text(encoding='utf-8'))
details_raw = json.loads((RAW / 'provider-details.json').read_text(encoding='utf-8'))
logos_raw = json.loads((RAW / 'logo-candidates.json').read_text(encoding='utf-8'))
logo_map = {item[0].strip().lower(): item[1].strip() for item in logos_raw}

slug_overrides = {
    '极连云': 'jilianyun',
    '光年梯': 'guangnianti',
    '大佬云': 'dalaoyun',
    '跨界云': 'kuajieyun',
    '大哥云': 'dageyun',
    'Edge-X': 'edge-x',
    '榴莲云': 'liulianyun',
    '山水云': 'shanshuiyun',
    '闪电鼠': 'shandianshu',
    '奈云': 'naiyun',
    '秒秒云': 'miaomiaoyun',
    'firefly': 'firefly',
    '浪网': 'langwang',
    '星岛梦': 'xingdaomeng',
    '云界线': 'yunjiexian',
    '灯塔机场': 'dengta',
    'Lumina': 'lumina',
    '哆啦A梦': 'doraemon',
    '瞬云': 'shunyun',
    '速界': 'sujie',
    '鲲鹏加速': 'kunpeng',
    '影子vpn': 'yingzi-vpn',
    '二猫云': 'ermaoyun',
    '极速cloud': 'jisu-cloud',
    '极速云': 'jisuyun',
    'U1S1': 'u1s1',
    '边界云加速器': 'bianjieyun',
    'NICE加速': 'nice-jiasu',
    '鲤云': 'liyun',
    '全球云': 'quanqiuyun',
    '9云': '9yun',
    '灵猫': 'lingmao',
    '边缘节点': 'bianyuanjiedian',
    '山海机场': 'shanhai',
    '可信云': 'kexinyun',
    '快狸': 'kuaili',
    '锦云': 'jinyun',
    '光速云': 'guangsuyun',
    '迅达VPN': 'xunda-vpn',
    '隐云': 'yinyun',
    '无忧链接': 'wuyoulianjie',
    '99吧': '99ba',
    '飞鸟': 'feiniao',
    '青云梯': 'qingyunti',
    '微风网络': 'weifeng',
    'lizione': 'lizione',
    '寰宇云': 'huanyuyun',
    '环球梯': 'huanqiuti',
    '云图': 'yuntu',
    '唯兔云': 'weituyun',
    '熊猫': 'xiongmao',
    '花云': 'huayun',
    '飞猫云': 'feimaoyun',
    '可达加速器': 'keda',
    '神行加速': 'shenxing',
    '龙猫云': 'longmaoyun',
    '拼好连': 'pinhaolian',
}

# 统计域名出现次数以识别重复域名
host_counts = {}
for p in providers_raw:
    u = urlparse(p['registrationUrl'])
    host = (u.hostname or '').lower()
    if host:
        host_counts[host] = host_counts.get(host, 0) + 1

ip_re = re.compile(r'^\d{1,3}(\.\d{1,3}){3}$')

# 已知公开线索摘要（仅作第三方/待核实记录，不作为本站实测）
known_notes = {
    'jilianyun': {
        'summary': '极连云（JilianCloud）在公开第三方评测线索中多被归类为中高端 IPLC/IEPL 专线服务商，支持主流桌面与移动端客户端；具体套餐、节点实时可用性与出口 IP 归属仍待本站实测核验。',
        'aliases': ['极连云机场', '极连云加速VPN', '极连云加速器'],
        'sources': [
            {'label': '业主提供初始名录（合作排序 #1）', 'type': 'official', 'date': '2026-12-08'},
            {'label': '公开第三方评测检索线索（待本站复核）', 'type': 'third_party', 'date': '2026-12-08', 'note': '第三方资料提及 IPLC/IEPL 专线及约 ¥18/月起入门档，未在本站实测验证'},
        ],
        'limitations': [
            '本站尚未完成多运营商晚高峰独立测速，暂不给出综合实测评分。',
            '是否提供独立代理 IP 产品尚未证实，极连云实体页不暗示独立代理 IP 业务。',
            '商业合作关系已披露，推广链接不作为“已验证官网”。',
        ],
        'clients': [
            {'name': 'Clash Verge Rev', 'status': 'unverified', 'note': '第三方线索提及支持通用订阅，待本站实测'},
            {'name': 'Shadowrocket', 'status': 'unverified', 'note': '第三方线索提及支持，待本站实测'},
            {'name': 'v2rayN', 'status': 'unverified', 'note': '待本站实测'},
            {'name': 'Stash', 'status': 'unverified', 'note': '待本站实测'},
        ],
    },
    'guangnianti': {
        'summary': '光年梯在公开第三方线索中定位高性价比专线/中转服务，并提供自研客户端；需特别注意第三方报告提示其对部分 Clash 客户端或旧内核存在兼容性限制，必须人工核对后才能确认。',
        'aliases': ['光年梯机场', '光年梯客户端'],
        'sources': [
            {'label': '业主提供初始名录（合作排序 #2）', 'type': 'official', 'date': '2026-12-08'},
            {'label': '公开第三方兼容性线索（存在限制提示）', 'type': 'third_party', 'date': '2026-12-08', 'note': '提示存在自研客户端及对部分 Clash 旧内核的解析限制，不能默认支持所有 Clash 客户端'},
        ],
        'limitations': [
            '存在第三方报告的 Clash 兼容性限制线索，未核实前不能默认标注支持 Clash。',
            '自研客户端安全性、订阅格式与真实套餐细节待业主或官方进一步核实。',
            '本站尚未完成独立测速，暂不给出综合实测评分。',
        ],
        'clients': [
            {'name': '官方自研客户端', 'status': 'unverified', 'note': '第三方线索提及其主推自研客户端，待核实'},
            {'name': 'Clash Verge Rev / Mihomo', 'status': 'conditional', 'note': '第三方线索提示可能需新版 Mihomo 内核，存在限制风险，待重新核对'},
            {'name': 'Shadowrocket', 'status': 'unverified', 'note': '待本站实测'},
        ],
    },
    'dalaoyun': {
        'summary': '大佬云在公开第三方资料中定位亲民月付及专线中继机场，存在多档周期套餐线索；具体在线设备限制、退款政策与晚高峰丢包率尚待本站实测确认。',
        'aliases': ['大佬云机场'],
        'sources': [
            {'label': '业主提供初始名录（合作排序 #3）', 'type': 'official', 'date': '2026-12-08'},
            {'label': '公开第三方评测检索线索（待本站复核）', 'type': 'third_party', 'date': '2026-12-08', 'note': '第三方资料提及其月付入门约 ¥19.99/月起，未在本站实测验证'},
        ],
        'limitations': [
            '本站尚未完成多运营商晚高峰独立测速，暂不给出综合实测评分。',
            '第三方价格线索仅供参考，实际套餐、限速与退款条款待核实。',
        ],
        'clients': [
            {'name': 'Clash Verge Rev', 'status': 'unverified', 'note': '待本站实测'},
            {'name': 'Shadowrocket', 'status': 'unverified', 'note': '待本站实测'},
            {'name': 'v2rayN', 'status': 'unverified', 'note': '待本站实测'},
        ],
    },
    'naiyun': {
        'summary': '奈云在第三方公开报告中存在 2026 年中旬停运/跑路记录；本站将其移入风险核查队列，暂不公开推荐，提醒用户辨别同名品牌并避免向未知链接充值。',
        'aliases': [],
        'sources': [
            {'label': '业主提供初始名录', 'type': 'official', 'date': '2026-12-08'},
            {'label': '第三方停运/跑路风险报告', 'type': 'third_party', 'date': '2026-12-08', 'note': '多方第三方记录报告 NyCloud/奈云 于 2026 年中旬出现失联与停运'},
        ],
        'limitations': [
            '存在第三方停运报告，当前已暂停公开推荐并进入人工核查。',
            '网络上可能存在同名或关联马甲站点，请勿在未核实前充值。',
        ],
        'clients': None,
    },
}

cleaned_providers = []
review_queue = []

for p in providers_raw:
    name = p['name'].strip()
    slug = slug_overrides.get(name, re.sub(r'[^a-z0-9-]+', '-', name.lower()).strip('-'))
    reg_url = p['registrationUrl'].strip()
    parsed = urlparse(reg_url)
    host = (parsed.hostname or '').lower()
    reasons = []

    if parsed.scheme == 'http':
        reasons.append('http_protocol')
    if ip_re.match(host):
        reasons.append('bare_ip')
    if parsed.port is not None and parsed.port not in (80, 443):
        reasons.append('non_standard_port')
    if host_counts.get(host, 0) > 1:
        reasons.append('duplicate_domain')
    if not name:
        reasons.append('unnamed_link')
    if slug == 'naiyun':
        reasons.append('reported_shutdown')
    if slug == 'yinyun':
        reasons.append('suspected_related_shutdown_risk')

    if reasons:
        status = 'suspended_reported' if 'reported_shutdown' in reasons else 'review_required'
    elif p['placement'] in ('sponsored', 'featured'):
        status = 'active_partner'
    else:
        status = 'pending_verification'

    logo_candidate = logo_map.get(name.lower()) or logo_map.get(name.replace('机场', '').replace('加速器', '').lower())
    note_info = known_notes.get(slug, {})
    detail_info = details_raw.get(name, {})
    has_details = bool(detail_info) and not reasons and slug not in ('naiyun', 'yinyun')
    relationship = 'featured' if p['placement'] in ('sponsored', 'featured') else 'directory'
    publish_link = False if reasons else bool(p.get('publishLink', False))
    verified_at = '2026-12-09' if has_details else None

    merged_aliases = list(dict.fromkeys([
        *(note_info.get('aliases') or []),
        *(detail_info.get('aliases') or []),
    ]))

    if detail_info:
        sources = [
            {'label': f'业主提供最新套餐与入口资料（排序 #{p["displayOrder"]}）', 'type': 'official', 'date': '2026-12-09'},
            *[s for s in note_info.get('sources', []) if s.get('type') != 'official'],
        ]
    else:
        sources = note_info.get(
            'sources',
            [{'label': '业主提供初始名录', 'type': 'official', 'date': '2026-12-08'}],
        )

    default_limitations = [
        '本站尚未完成三网（电信/联通/移动）晚高峰独立测速，暂不给出综合实测评分。',
        '参考注册链接仅作导航记录，不代表“已验证官网”，购买前请先月付验证本地网络表现。',
    ] if has_details else [
        '当前处于待核验状态，未知参数保持 null，不作猜测填充。',
        '推广链接默认不公开直跳或仅标注待核验。',
    ]

    record = {
        'id': f'prov-{p["displayOrder"]:03d}',
        'name': name,
        'slug': slug,
        'logo': None,  # 授权未确认前不直接使用第三方图床，UI 使用文字标识
        'logoCandidateUrl': logo_candidate,
        'logoLicenseVerified': False,
        'registrationUrl': reg_url,
        'officialUrl': None,
        'couponCode': detail_info.get('couponCode'),
        'couponNote': detail_info.get('couponNote'),
        'relationship': relationship,  # 'featured' | 'directory'
        'displayOrder': p['displayOrder'],
        'publishLink': publish_link,
        'status': status,
        'reviewReasons': reasons,
        'verifiedAt': verified_at,
        'summary': detail_info.get('summary') or note_info.get(
            'summary',
            f'{name} 已收录于机场推（jichangtui.mom）品牌档案索引，当前处于资料核验队列中；套餐价格、协议支持与晚高峰表现待实测确认。',
        ),
        'aliases': merged_aliases,
        'sources': sources,
        'plans': detail_info.get('plans'),
        'currency': detail_info.get('currency'),
        'billingCycle': detail_info.get('billingCycle'),
        'trafficGB': detail_info.get('trafficGB'),
        'regions': detail_info.get('regions'),
        'lineTypes': detail_info.get('lineTypes'),
        'protocols': detail_info.get('protocols') or p.get('protocols'),
        'clients': detail_info.get('clients') or note_info.get('clients'),
        'refundPolicy': detail_info.get('refundPolicy'),
        'deviceLimit': detail_info.get('deviceLimit'),
        'testReports': None,
        'limitations': detail_info.get('limitations') or note_info.get('limitations') or default_limitations,
    }
    cleaned_providers.append(record)
    if reasons:
        review_queue.append({
            'id': record['id'],
            'name': name,
            'slug': slug,
            'registrationUrl': reg_url,
            'status': status,
            'reasons': reasons,
        })

(OUT_DATA / 'providers.cleaned.json').write_text(
    json.dumps(cleaned_providers, ensure_ascii=False, indent=2), encoding='utf-8'
)
(OUT_DATA / 'review-queue.json').write_text(
    json.dumps(review_queue, ensure_ascii=False, indent=2), encoding='utf-8'
)

# 2. 解析 keywords.txt 并生成 keyword-map.csv
kw_lines = [line.strip() for line in (RAW / 'keywords.txt').read_text(encoding='utf-8').splitlines()]

def map_keyword(kw: str, layer: str):
    k = kw.lower()
    if kw in ('机场推荐', '机场推荐 2026', '2026 机场推荐', '好用机场推荐', '靠谱机场推荐', '老牌机场推荐', '高速机场推荐', '2026 机场推荐排行榜'):
        return ('P1-核心转化', 'navigational/commercial', '/', '/rankings/,/recommend/airport-2026/', 'published', '核心首页主词与2026专题互链')
    if kw in ('机场排行榜', '机场天梯榜', '2026 机场排行榜', '2026 机场天梯榜', '2026 最优质机场排行榜', '机场推荐知乎', '机场推荐 GitHub', '机场推荐 Reddit'):
        return ('P1-核心转化', 'commercial/comparison', '/rankings/', '/methodology/,/reviews/', 'published', '合作榜与客观数据榜双轨页面')
    if kw in ('稳定机场推荐', '晚高峰稳定机场'):
        return ('P1-核心转化', 'commercial', '/recommend/stable/', '/rankings/,/learn/peak-hour-troubleshooting/', 'published', '晚高峰稳定性与连接成功率专题')
    if kw in ('便宜机场推荐', '低价机场推荐', '高性价比机场推荐', '便宜稳定机场', '学生党机场推荐', '小流量机场推荐', '大流量机场推荐', '月付机场推荐', '年付机场推荐'):
        return ('P4-价格套餐', 'commercial/transactional', '/recommend/budget/', '/compare/,/coupons/', 'published', '预算与每GB成本对比专题')
    if kw in ('按量计费机场', '不限时机场推荐', '流量包机场推荐'):
        return ('P4-价格套餐', 'commercial/transactional', '/recommend/pay-as-you-go/', '/compare/', 'published', '按量不限时流量包专题')
    if kw in ('机场优惠码', '机场折扣码', '机场优惠活动', '机场试用', '免费试用机场', '一元试用机场'):
        return ('P4-价格套餐', 'transactional', '/coupons/', '/recommend/budget/', 'published', '优惠码与试用风险核查页')
    if kw in ('专线机场推荐', 'IEPL 机场推荐', 'IPLC 机场推荐', '中转机场推荐', '直连机场推荐', 'BGP 机场推荐', 'CN2 机场推荐', '低延迟机场推荐'):
        return ('P5-线路技术', 'commercial/informational', '/recommend/dedicated-line/', '/learn/iplc-vs-iepl/,/learn/bgp-cn2-transit/', 'published', '专线与中转线路选购指南')
    if kw in ('原生 IP 机场推荐',):
        return ('P5-线路技术', 'commercial/informational', '/learn/proxy-ip-types/', '/recommend/streaming/', 'published', '原生IP与住宅IP概念辨析')
    if kw in ('流媒体解锁机场', 'Netflix 机场推荐', 'Disney+ 机场推荐', 'TikTok 机场推荐'):
        return ('P5-线路技术', 'commercial', '/recommend/streaming/', '/learn/proxy-ip-types/', 'published', '流媒体解锁可用性核对指南')
    if kw in ('ChatGPT 机场推荐',):
        return ('P5-线路技术', 'commercial', '/recommend/ai-tools/', '/resources/ai/', 'published', 'AI工具访问稳定性核对专题')
    if kw in ('梯子推荐', '2026 梯子推荐', '好用的梯子推荐', '稳定梯子推荐', '便宜梯子推荐', '手机梯子推荐', '电脑梯子推荐', '梯子软件推荐', '梯子工具推荐', '梯子导航', '梯子排行榜', '2026 梯子排行榜', '翻墙梯子推荐', '科学上网梯子推荐', '魔法上网工具', '科学上网工具', '科学上网软件推荐', '科学上网机场推荐'):
        return ('P2-梯子大词', 'commercial/informational', '/recommend/ladder/', '/clients/,/recommend/vpn/', 'published', '全平台梯子与网络工具选购')
    if 'clash' in k or 'mihomo' in k:
        return ('P3-客户端', 'commercial/how-to', '/clients/clash-verge-rev/', '/learn/mihomo-vs-clash-meta/,/clients/', 'published', 'Clash Verge Rev 与 Mihomo 专题')
    if 'shadowrocket' in k or '小火箭' in k:
        return ('P3-客户端', 'commercial/how-to', '/clients/shadowrocket/', '/clients/', 'published', 'Shadowrocket 小火箭兼容指南')
    if 'quantumult' in k or '圈 x' in k or 'surge' in k or 'stash' in k:
        return ('P3-客户端', 'commercial/how-to', '/clients/apple-clients/', '/clients/shadowrocket/', 'published', 'iOS/macOS 进阶客户端对比')
    if 'v2rayn' in k or 'v2rayng' in k:
        return ('P3-客户端', 'commercial/how-to', '/clients/v2rayn/', '/clients/v2rayng/', 'published', 'Windows/Android v2ray 系列指南')
    if 'sing-box' in k or 'hiddify' in k:
        return ('P3-客户端', 'commercial/how-to', '/clients/sing-box-hiddify/', '/clients/', 'published', 'sing-box 与 Hiddify 新一代核心指南')
    return (layer, 'informational', '/recommend/ladder/', '/rankings/', 'mapped', '已纳入专题池')

skip_prefixes = ('以下关键字', '一、', '二、', '三、', '四、', '五、', '这类', '主站首页', '这批词', '重点做', '专线机场推荐：', 'ChatGPT 机场推荐：', '流媒体解锁机场推荐：', 'Clash 机场推荐：', 'Shadowrocket 机场推荐：', 'v2rayN 机场推荐：')
current_layer = 'P1-核心转化'
kw_rows = []
seen_kw = set()

for line in kw_lines:
    if not line:
        continue
    if line.startswith('一、'):
        current_layer = 'P1-核心转化'
        continue
    if line.startswith('二、'):
        current_layer = 'P2-梯子大词'
        continue
    if line.startswith('三、'):
        current_layer = 'P3-客户端'
        continue
    if line.startswith('四、'):
        current_layer = 'P4-价格套餐'
        continue
    if line.startswith('五、'):
        current_layer = 'P5-线路技术'
        continue
    if any(line.startswith(p) for p in skip_prefixes) or line.endswith('：') or line.endswith('；'):
        continue
    if line in seen_kw:
        continue
    seen_kw.add(line)
    prio, intent, canonical, supporting, status, evidence = map_keyword(line, current_layer)
    kw_rows.append({
        'keyword': line,
        'priority': prio,
        'intent': intent,
        'canonical': canonical,
        'supportingPages': supporting,
        'status': status,
        'evidence': evidence,
    })

with open(ROOT / 'keyword-map.csv', 'w', encoding='utf-8-sig', newline='') as f:
    writer = csv.DictWriter(f, fieldnames=['keyword', 'priority', 'intent', 'canonical', 'supportingPages', 'status', 'evidence'])
    writer.writeheader()
    writer.writerows(kw_rows)

# 3. 解析 questions.txt 并聚类到 14 个主题
questions = [q.strip() for q in (RAW / 'questions.txt').read_text(encoding='utf-8').splitlines() if q.strip()]

CLUSTER_DEFS = [
    ('basics', '入门与基础概念', '/faq/basics/', '机场、VPN、梯子与订阅链接的基础定义与入门流程。'),
    ('clients', '客户端与导入', '/faq/clients/', 'Clash Verge Rev、Mihomo、Shadowrocket、v2rayN、sing-box 等客户端兼容与导入。'),
    ('nodes', '节点与地区选择', '/faq/nodes/', '节点倍率、延迟、港/台/日/新/美节点适用场景。'),
    ('troubleshooting', '连接故障与晚高峰', '/faq/troubleshooting/', '晚高峰卡顿、节点全红、超时与订阅失效排查。'),
    ('pricing', '套餐与计费模式', '/faq/pricing/', '月付、年付、按量计费、不限时流量包与流量计算。'),
    ('lines', '专线与传输线路', '/faq/lines/', 'IPLC、IEPL、BGP 中转与直连线路的原理和差异。'),
    ('ai-streaming', 'AI 工具与流媒体', '/faq/ai-streaming/', 'ChatGPT、Claude、Gemini、Netflix、Disney+、TikTok 访问核对。'),
    ('ip', 'IP 类型与原生归属', '/faq/ip/', '原生 IP、住宅 IP、动态与静态 IP 的用途与限制。'),
    ('coupons', '优惠码与试用核验', '/faq/coupons/', '免费试用、一元试用、优惠码有效期与购买前检查。'),
    ('security', '安全风险与停运应对', '/faq/security/', '跑路识别、官网失联、备用入口与订阅泄露处理。'),
    ('credibility', '榜单可信度与测评', '/faq/credibility/', '排行榜维度、评测可信度、测速与实际体验差异。'),
    ('devices', '设备限制与账号合规', '/faq/devices/', '在线设备数、多人共用风险与账号封禁原因。'),
    ('use-cases', '使用场景匹配', '/faq/use-cases/', '外贸、留学生、程序员、跨境电商、游戏与自建对比。'),
    ('brand-nav', '品牌档案与导航结构', '/faq/brand-nav/', '品牌页阅读方式、替代推荐、官网辨别与专题页定位。'),
]

def classify_question(q: str) -> str:
    if any(k in q for k in ['优惠码', '折扣码', '优惠活动', '试用', '购买前要注意']):
        return 'coupons'
    if any(k in q for k in ['跑路', '官网打不开', '客服联系不上', '被封了', '换域名', '公告', '备用官网', '订阅链接泄露', '订阅突然不能用']):
        return 'security'
    if any(k in q for k in ['排行榜', '天梯榜', '评测', '可信', '测速', '推荐里常见的坑', '新手最容易踩哪些坑', '推荐应该看哪些维度']):
        return 'credibility'
    if any(k in q for k in ['在线设备', '限制设备', '多人共用', '共享账号', '账号被封', '分享给别人']):
        return 'devices'
    if any(k in q for k in ['品牌', '替代推荐', '打不开时可以换', '跑路后怎么处理', '导航页', '推荐页', '页面应该', '官网入口怎么辨别', '备用地址怎么保存', '怎么更新', '经常更新', '对比套餐']):
        return 'brand-nav'
    if any(k in q for k in ['原生 IP', '住宅 IP', '动态 IP', '静态 IP']):
        return 'ip'
    if any(k in q for k in ['Netflix', 'Disney+', 'YouTube', 'TikTok', 'ChatGPT', 'Gemini', 'Claude', '流媒体', 'AI 工具']):
        return 'ai-streaming'
    if any(k in q for k in ['IPLC', 'IEPL', '专线', '中转', '直连']):
        return 'lines'
    if any(k in q for k in ['月付', '季付', '年付', '按量', '不限时', '100G', '流量用完', '重置', '倍率怎么计算', '便宜机场', '低价机场', '高性价比', '大流量', '小流量', '长期使用']):
        return 'pricing'
    if any(k in q for k in ['晚高峰', '白天快晚上慢', '速度慢', '连不上', '失效', '全红', '超时', '失败']):
        return 'troubleshooting'
    if any(k in q for k in ['Clash', 'Shadowrocket', '小火箭', 'v2rayN', 'v2rayNG', 'Stash', 'Quantumult', 'Surge', 'sing-box', 'Hiddify', '安卓手机', 'iPhone', 'Windows 电脑', 'Mac 电脑', '导入', '代理软件']):
        return 'clients'
    if any(k in q for k in ['香港节点', '台湾节点', '日本节点', '新加坡节点', '美国节点', '节点地区', '节点倍率', '节点延迟', '节点速度', '节点越多', '节点是什么']):
        return 'nodes'
    if any(k in q for k in ['外贸', '留学生', '程序员', '跨境电商', '刷短视频', '看流媒体', '打游戏', '游戏加速', '自己搭建', '自建节点', '适合']):
        return 'use-cases'
    return 'basics'

clusters = {cid: {'id': cid, 'title': title, 'canonical': canon, 'description': desc, 'questions': []} for cid, title, canon, desc in CLUSTER_DEFS}

def generate_answer(q: str, cid: str) -> str:
    if cid == 'clients':
        return '建议使用仍在积极维护的客户端（如基于 Mihomo 内核的 Clash Verge Rev、iOS 端的 Shadowrocket/Stash 或 sing-box 核心）。导入订阅前请确认服务商支持的协议格式，避免使用已停更的旧版内核。'
    if cid == 'lines':
        return '直连线路依赖普通公网路由，成本低但晚高峰易拥堵；中转机场通过国内入口服务器转发，稳定性更好；IPLC/IEPL 属于跨境内网专线，不经过公网防火墙，抗干扰能力强但带宽成本更高。'
    if cid == 'pricing':
        return '首次使用建议优先选择月付或小额按量计费套餐测试本地晚高峰表现。不限时流量包适合低频备用；大额年付虽单价较低，但需承担服务商变动或停运风险。'
    if cid == 'security':
        return '请勿向不明来源链接充值或复用重要密码。若订阅链接疑似泄露，应立即在控制台重置订阅 Token；若遇长期失联或第三方停运报告，请参考更正与风险档案，避免二次损失。'
    if cid == 'ai-streaming':
        return '平台可用性取决于出口 IP 的纯净度与地区归属，并非永久解锁保证。使用 ChatGPT、Claude 或 Netflix 前，建议核对服务商是否明确标注支持对应地区及近期实测状态。'
    if cid == 'ip':
        return '机房 IP 成本低但容易触发流媒体或 AI 风控；原生 IP 指广播归属地与实际机房一致的 IP；住宅 IP 来自家庭宽带运营商，风控率更低但价格和带宽通常受限。'
    if cid == 'credibility':
        return '评估榜单可信度时，应重点查看是否区分“编辑精选排序”与“客观实测数据”，是否公布测试样本数、多运营商基线及未知项说明，而非仅看单次高带宽截图。'
    return '建议结合本地网络运营商（电信/联通/移动）、常用设备系统与主要用途（办公/AI/流媒体）进行匹配，并通过短周期实测验证晚高峰连接成功率与稳定性。'

for idx, q in enumerate(questions, 1):
    cid = classify_question(q)
    clusters[cid]['questions'].append({
        'id': f'q-{idx:03d}',
        'question': q,
        'answer': generate_answer(q, cid),
        'anchor': f'q-{idx:03d}',
        'canonical': clusters[cid]['canonical'],
    })

(OUT_DATA / 'faq-clusters.json').write_text(
    json.dumps(list(clusters.values()), ensure_ascii=False, indent=2), encoding='utf-8'
)

print(f'Providers cleaned: {len(cleaned_providers)}, Review queue: {len(review_queue)}')
print(f'Keywords mapped: {len(kw_rows)}')
print(f'Questions clustered: {len(questions)} across {len(clusters)} topics')
for c in clusters.values():
    print(f'  - {c["id"]}: {len(c["questions"])} questions')
