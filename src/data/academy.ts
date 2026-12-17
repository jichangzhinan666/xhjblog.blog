// 下载中心与教学学院的数据。
// APP 一节的事实于 2026-12-17 在美国区 App Store 应用页面与开发者网站上逐项核对，见 docs/seo/SOFTWARE-SOURCE-VERIFICATION.md。

export const APP = {
  name: 'Shadowrocket',
  developer: 'Shadow Launch Technology Limited',
  appId: '932747118',
  store: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
  devSite: 'https://shadowlaunch.com/',
  checked: '2026-12-17',
  // 以下为核对当日美国区页面显示的内容，会随版本与地区变化
  usPrice: 'US$2.99',
  version: '2.2.93',
  size: '55.8 MB',
  category: 'Utilities（工具）',
  platforms: 'iPhone、iPad、Mac、Apple TV',
  familySharing: '支持家人共享，最多 6 名家庭成员',
  req: { ios: 'iOS 13.0 或更高版本', ipados: 'iPadOS 13.0 或更高版本', macos: 'macOS 10.15 或更高版本', tvos: 'tvOS 17.0 或更高版本', visionos: 'visionOS 1.0 或更高版本' },
};

export interface Device {
  slug: string; name: string; cardTitle: string; icon: string;
  system: string; status: 'official' | 'none'; statusText: string;
  get: string; cost: string; lesson: number;
}

// 图标为本站绘制的简单线条示意，不是任何厂商的商标图形
const I = {
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.500 5h3"/>',
  tablet: '<rect x="4" y="3" width="16" height="18" rx="2.500"/><path d="M11 18h2"/>',
  laptop: '<rect x="4.500" y="5" width="15" height="10" rx="1.500"/><path d="M2.500 18.500h19"/>',
  windows: '<rect x="3.500" y="4" width="7.500" height="7.500" rx="1"/><rect x="13" y="4" width="7.500" height="7.500" rx="1"/><rect x="3.500" y="13" width="7.500" height="7.500" rx="1"/><rect x="13" y="13" width="7.500" height="7.500" rx="1"/>',
  android: '<rect x="6" y="9" width="12" height="10" rx="2"/><path d="M8 9a4 4 0 0 1 8 0M9 4.500l1.200 2M15 4.500l-1.200 2M4 11v5M20 11v5"/>',
  linux: '<rect x="3.500" y="4.500" width="17" height="15" rx="2"/><path d="M7 10l3 2.500L7 15M12.500 15h4"/>',
};

export const DEVICES: Device[] = [
  { slug: 'iphone', name: 'iPhone', cardTitle: 'iPhone 小火箭下载与安装', icon: I.phone, system: APP.req.ios, status: 'official', statusText: '官方支持', get: 'App Store 购买下载', cost: `一次性付费，美国区标价 ${APP.usPrice}`, lesson: 4 },
  { slug: 'ipad', name: 'iPad', cardTitle: 'iPad 小火箭下载与安装', icon: I.tablet, system: APP.req.ipados, status: 'official', statusText: '官方支持', get: 'App Store 购买下载', cost: '与 iPhone 同一次购买', lesson: 4 },
  { slug: 'mac', name: 'Mac', cardTitle: 'Mac Shadowrocket 安装指南', icon: I.laptop, system: APP.req.macos, status: 'official', statusText: '官方支持', get: 'Mac App Store 下载', cost: '以 App Store 页面显示为准', lesson: 5 },
  { slug: 'windows', name: 'Windows', cardTitle: 'Windows 网络代理客户端指南', icon: I.windows, system: '无 Shadowrocket 版本', status: 'none', statusText: '无官方版本', get: '使用其他代理客户端或机场官方客户端', cost: '视所选客户端而定', lesson: 6 },
  { slug: 'android', name: 'Android', cardTitle: 'Android 网络代理客户端指南', icon: I.android, system: '无 Shadowrocket 版本', status: 'none', statusText: '无官方版本', get: '使用其他代理客户端或机场官方客户端', cost: '视所选客户端而定', lesson: 7 },
  { slug: 'linux', name: 'Linux', cardTitle: 'Linux 网络代理客户端指南', icon: I.linux, system: '无 Shadowrocket 版本', status: 'none', statusText: '无官方版本', get: '使用开源代理客户端', cost: '开源客户端通常免费', lesson: 7 },
];
export const deviceOf = (slug: string) => DEVICES.find((d) => d.slug === slug);

export interface Lesson {
  no: number; stage: 1 | 2 | 3; title: string; href: string; brief: string;
  goal: string; devices: string; prep: string; summary: string; more: { href: string; label: string }[];
}
export const STAGES = [
  { no: 1, name: '基础入门', desc: '弄清它是什么，从正规渠道装到设备上。' },
  { no: 2, name: '设备与配置', desc: '不同系统怎么办，订阅怎么加、规则怎么读。' },
  { no: 3, name: '网络优化与选购', desc: '协议和线路、测速与排障，最后才是选机场。' },
] as const;

export const LESSONS: Lesson[] = [
  { no: 1, stage: 1, title: '认识 Shadowrocket 小火箭', href: '/blog/shadowrocket-shi-shenme/', brief: '它是客户端，不带节点，也不是 VPN 服务。先把它和机场的关系分清。',
    goal: '能用一句话说清小火箭是什么、不是什么，以及它和机场各自负责什么。', devices: '全部设备，概念课', prep: '不需要任何准备。',
    summary: '小火箭是需要你自己提供节点的代理客户端。客户端一次买断，机场按周期付费，是两件事。', more: [{ href: '/shadowrocket/', label: 'Shadowrocket 客户端知识中心' }, { href: '/xiaohuojian-vpn/', label: '小火箭 VPN 是什么' }] },
  { no: 2, stage: 1, title: '正版下载与购买教学', href: '/download/', brief: '唯一的正规渠道是 App Store。核对应用名称、开发者与应用 ID 三项。',
    goal: '知道正版 Shadowrocket 从哪里获取，能认出冒充官网的下载站。', devices: 'iPhone、iPad、Mac、Apple TV', prep: '一台苹果设备。',
    summary: '认准 App Store 应用 ID 932747118 与开发者 Shadow Launch Technology Limited，其余自称官方下载的地址都不是。', more: [{ href: '/blog/guanwang-zhenjia/', label: '小火箭官网真假辨别' }, { href: '/blog/gongxiang-zhanghao-fengxian/', label: '共享账号的风险' }] },
  { no: 3, stage: 1, title: 'Apple ID 与商店地区核对', href: '/apple-id/', brief: '购买前核对账户所属地区、应用上架状态、购买记录与系统版本。',
    goal: '会查看自己 Apple 账户的商店地区，理解更改地区前要处理的余额、订阅与家人共享。', devices: 'iPhone、iPad、Mac', prep: '能登录自己的 Apple 账户。',
    summary: '地区不对就搜不到应用。更改地区有前置条件和等待期，多数人更适合单独使用一个账户来购买。', more: [{ href: '/blog/xiazai-he-meiqu-apple-id/', label: '非国区账户的购买流程' }] },
  { no: 4, stage: 1, title: 'iPhone 与 iPad 安装教学', href: '/download/iphone/', brief: '从 App Store 下载、首次启动时的 VPN 配置授权，到确认安装成功。',
    goal: '在 iPhone 或 iPad 上装好小火箭，并完成第一次系统授权。', devices: `iPhone（${APP.req.ios}）、iPad（${APP.req.ipados}）`, prep: '已核对商店地区的 Apple 账户。',
    summary: '装好后列表是空的属于正常。第一次打开开关时要允许添加 VPN 配置。', more: [{ href: '/download/ipad/', label: 'iPad 安装指南' }, { href: '/iphone-xiaohuojian/', label: '苹果手机小火箭日常使用' }] },
  { no: 5, stage: 2, title: 'Mac 小火箭安装教学', href: '/download/mac/', brief: 'Mac App Store 里的获取方式、系统要求，以及和手机上不一样的地方。',
    goal: '在 Mac 上从 App Store 安装 Shadowrocket，并了解菜单栏与系统网络扩展的授权。', devices: `Mac（${APP.req.macos}）`, prep: '与购买时相同的 Apple 账户。',
    summary: 'Mac 版同样只来自 App Store。系统要求和价格以 Mac App Store 页面为准。', more: [{ href: '/blog/ipad-mac-appletv/', label: 'iPad、Mac 与 Apple TV 的差别' }] },
  { no: 6, stage: 2, title: 'Windows 网络代理客户端知识', href: '/download/windows/', brief: 'Shadowrocket 没有 Windows 版。可选的客户端有哪几类，安装包怎么核对。',
    goal: '知道 Windows 上没有正版 Shadowrocket，能判断一个安装包的来源是否可信。', devices: 'Windows 10 / 11', prep: '一份机场订阅，或机场的官方客户端。',
    summary: '在 Windows 上要换用别的客户端。先看开发者、发布渠道、数字签名和校验值，再安装。', more: [{ href: '/blog/xiaohuojian-he-clash/', label: '小火箭与 Clash 的区别' }] },
  { no: 7, stage: 2, title: 'Android 与 Linux 客户端指南', href: '/download/android/', brief: '这两个系统同样没有 Shadowrocket。同名应用怎么辨别，开源客户端怎么选。',
    goal: '能分辨应用商店里的同名应用，知道安卓与 Linux 上有哪几类可用的客户端。', devices: 'Android、Linux 桌面发行版', prep: '一份机场订阅。',
    summary: '叫“小火箭”的安卓应用不是 Shadowrocket。机场订阅通常可以在其他客户端里使用。', more: [{ href: '/download/linux/', label: 'Linux 客户端指南' }] },
  { no: 8, stage: 2, title: '小火箭订阅与配置教学', href: '/blog/daoru-dingyue/', brief: '订阅链接怎么导入和更新，配置文件、规则与全局路由怎么读。',
    goal: '把机场订阅加进小火箭，连上第一个节点，并理解默认的分流方式。', devices: 'iPhone、iPad、Mac', prep: '已安装的小火箭和一条订阅链接。',
    summary: '添加时类型选 Subscribe。全局路由保持“配置”，国内流量直连，其余走代理。', more: [{ href: '/blog/peizhi-wenjian-guize/', label: '配置文件与规则' }, { href: '/blog/quanju-luyou/', label: '全局路由四种模式' }, { href: '/zhuanti/dingyue/', label: '配置教程专题' }] },
  { no: 9, stage: 3, title: '小火箭代理协议与线路研究', href: '/xieyi/', brief: '每种节点类型的字段是什么意思，IEPL、IPLC、BGP 这些线路名词指什么。',
    goal: '看懂节点链接里的协议与参数，知道线路名词是描述而不是保证。', devices: '全部设备', prep: '完成第 8 课。',
    summary: '协议受支持不等于订阅拿得到。专线是线路类型，不是速度承诺。', more: [{ href: '/blog/iepl-iplc-zhuanxian/', label: 'IEPL 和 IPLC 专线' }, { href: '/zhuanti/xianlu/', label: '线路与性能专题' }, { href: '/gongju/jiexi/', label: '节点链接解析器' }] },
  { no: 10, stage: 3, title: '小火箭测速与网络优化', href: '/blog/yanchi-ceshi-fangfa/', brief: '三种延迟测试方法的区别，测速图怎么读，网速慢从哪一层查。',
    goal: '会用 CONNECT 方法测延迟，能分清慢在本地网络、节点还是目标网站。', devices: 'iPhone、iPad、Mac', prep: '已导入订阅。',
    summary: '延迟不等于速度。同一家机场在不同时段的读数可以差好几倍。', more: [{ href: '/blog/wangsu-man-paicha/', label: '网速慢怎么排查' }, { href: '/blog/cesutu-zenme-kan/', label: '机场测速图怎么看' }, { href: '/ceshi/', label: '站长测速记录' }] },
  { no: 11, stage: 3, title: 'Shadowrocket 故障排查', href: '/guzhang/', brief: '按症状查：节点全部超时、连上打不开、订阅更新失败、自动断开。',
    goal: '遇到问题时能按症状找到第一步该验证什么。', devices: 'iPhone、iPad、Mac', prep: '无。',
    summary: '排查从离你最近的一层开始：本机网络、小火箭设置、机场一侧。', more: [{ href: '/blog/jiedian-quanbu-chaoshi/', label: '节点全部超时' }, { href: '/blog/lianjie-chenggong-shangbuliao-wang/', label: '连接成功却上不了网' }, { href: '/blog/dingyue-gengxin-shibai/', label: '订阅更新失败' }] },
  { no: 12, stage: 3, title: '小火箭机场推荐与订阅选购', href: '/blog/xiaohuojian-jichang-zenme-xuan/', brief: '先确认订阅拿得到、协议认得出、出问题有退路，再比流量和价格。',
    goal: '掌握小火箭用户选机场的判断顺序，会用品牌档案里的问客服清单。', devices: '全部设备', prep: '完成前面的课程更好，不是必须。',
    summary: '最低价不等于小火箭可用的价格。第一次购买选最短周期，晚高峰验证后再续。', more: [{ href: '/jichang/', label: '小火箭机场品牌库' }, { href: '/jianrong/', label: '订阅兼容性数据库' }, { href: '/jiage/', label: '价格对比' }] },
];

const norm = (p: string) => (p.endsWith('/') ? p : p + '/');
export const lessonOf = (path: string) => LESSONS.find((l) => l.href === norm(path));
export const lessonNo = (n: number) => LESSONS.find((l) => l.no === n);
export const pad2 = (n: number) => String(n).padStart(2, '0');
