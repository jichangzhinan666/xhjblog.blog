import data from '../data/brands.json';

export const SITE = {
  url: 'https://xhjblog.blog',
  name: '小火箭博客',
  nameEn: 'xhjblog',
  tagline: 'Shadowrocket Blog',
  author: '孟子南',
  built: '2026-12-16',
  updated: '2026-12-17',
  lang: 'zh-CN',
  // 资料库的优惠码未在结算页复核。设为 false 可全站隐藏优惠码。
  showCoupons: true,
};

export const NAV = [
  { href: '/jichang/', label: '机场推荐' },
  { href: '/download/', label: '下载' },
  { href: '/academy/', label: '教学学院' },
  { href: '/jianrong/', label: '兼容性' },
  { href: '/jiage/', label: '价格' },
  { href: '/ceshi/', label: '测速' },
  { href: '/xieyi/', label: '协议' },
  { href: '/guzhang/', label: '排障' },
  { href: '/blog/', label: '博客' },
];

export const CATEGORIES: Record<string, { name: string; desc: string }> = {
  rumen: { name: '入门与获取', desc: '小火箭是什么、从哪里下载、账号与购买的常见误区。' },
  dingyue: { name: '订阅与配置', desc: '订阅链接怎么导入和更新，配置文件、规则与全局路由怎么读。' },
  paizhang: { name: '故障排查', desc: '按症状定位：节点超时、连接成功却打不开网页、订阅更新失败。' },
  xuangou: { name: '机场选购', desc: '以小火箭用户的视角看机场：订阅、协议、流量与续费。' },
  xianlu: { name: '线路与性能', desc: 'IEPL、IPLC、中转这些线路名词是什么意思，延迟怎么测，网速慢和耗电从哪里查。' },
  anquan: { name: '安全与避坑', desc: '假官网、共享账号、免费订阅与订阅转换背后的风险。' },
};

export type Brand = (typeof data.brands)[number];
// 已按站长推荐排序排好：前 FEATURED.length 家有名次，其余为收录但未列入推荐排序
export const BRANDS: Brand[] = data.brands;
export const FEATURED: Brand[] = BRANDS.filter((b) => b.featured);
export const rankLabel = (b: Brand) => (b.featured ? String(b.rank).padStart(2, '0') : '未排序');
export const SOURCE_DATE = data.sourceDate;
export const AUDIT_DATE = data.auditDate;

// 资料库里出现的协议名 -> 本站协议手册 slug。Shadowrocket 对这些协议均有对应节点类型。
export const PROTO_SLUG: Record<string, string> = {
  Shadowsocks: 'shadowsocks',
  VLESS: 'vless-reality',
  Trojan: 'trojan',
  Hysteria2: 'hysteria2',
  VMess: 'vmess',
  TUIC: 'tuic',
};

export type FitKey = 'listed' | 'unlisted' | 'policy';
export const FIT: Record<FitKey, { label: string; short: string; desc: string }> = {
  listed: {
    label: '协议已列明',
    short: '已列明',
    desc: '资料写明了节点协议，且均为小火箭支持的节点类型；订阅链接需联系客服开通。',
  },
  unlisted: {
    label: '协议待确认',
    short: '待确认',
    desc: '资料写明支持导入小火箭，但没有收录具体协议；开通订阅时建议向客服问清。',
  },
  policy: {
    label: '订阅资格待确认',
    short: '资格待确认',
    desc: '资料记录到订阅政策发生过变更，当前哪些套餐可以申请订阅需以官方答复为准。',
  },
};

export function fitOf(b: Brand): FitKey {
  if (/政策变更|资格待/.test(b.subGet ?? '')) return 'policy';
  return b.protocols.length ? 'listed' : 'unlisted';
}

export function subShort(b: Brand): string {
  const s = b.subGet ?? '';
  if (/政策变更|资格待/.test(s)) return '政策有变更，资格待官方确认';
  if (b.subConfirmed) return '已确认：购买后联系客服索取订阅链接';
  if (/不在用户中心/.test(s)) return '用户中心不显示，联系客服获取';
  if (/联系客服/.test(s)) return '购买后联系客服开通';
  return s || '待更新';
}

// Shadowrocket 订阅兼容性分级。分级只依据资料库字段与站长确认，本站没有做过实际导入测试。
export type CompatLevel = 'A' | 'B' | 'C' | 'D' | 'E';
export const COMPAT: Record<CompatLevel, { label: string; short: string; desc: string }> = {
  A: { label: 'A · 可直接导入', short: '可直接导入', desc: '用户中心直接提供订阅链接或一键导入入口，购买后无需另行申请。' },
  B: { label: 'B · 需联系客服', short: '需联系客服', desc: '品牌资料写明支持导入小火箭等第三方客户端，但订阅链接需购买后联系客服开通或索取。' },
  C: { label: 'C · 仅指定套餐', short: '仅指定套餐', desc: '只有满足条件的套餐可以申请订阅，例如限定付款周期或金额。' },
  D: { label: 'D · 仅专属客户端', short: '仅专属客户端', desc: '只能使用品牌自己的客户端，不提供可用于小火箭的订阅。' },
  E: { label: 'E · 待核实', short: '待核实', desc: '资料缺失或不同来源说法冲突，暂时无法归类。' },
};
export const compatCount = (l: CompatLevel) => BRANDS.filter((b) => b.compat.level === l).length;

// 筛选用的分类：全部由资料库字段计算，阈值写在这里并在页面上公开。
export const CHEAP_MAX = 20;      // “便宜”：周期套餐最低月付不高于 20 元
export const BIG_MIN = 1000;      // “大流量”：周期套餐最高档每月不少于 1000 GB
export const isCheap = (b: Brand) => b.entry != null && b.entry.monthly <= CHEAP_MAX;
export const isBig = (b: Brand) => (b.maxGb ?? 0) >= BIG_MIN;
export const initial = (b: Brand) => (/^[A-Za-z]/.test(b.name) ? b.name.slice(0, 2).toUpperCase() : b.name.slice(0, 1));

export const hasIOS = (b: Brand) => b.systems.some((s) => /iOS/i.test(s));
export const yuan = (n: number | null | undefined) => (n == null ? '待更新' : `¥${n}`);
export const or = (v: string | null | undefined, d = '待更新') => (v && v.trim() ? v : d);

// 开通订阅前建议向客服确认的问题：只根据该品牌资料里缺失或有条件的字段生成。
export function askList(b: Brand): string[] {
  const q: string[] = [];
  const fit = fitOf(b);
  if (fit === 'policy') q.push('我购买的这一档套餐，目前是否可以申请第三方客户端订阅？有没有付款周期或金额门槛？');
  q.push('订阅链接是通用订阅（Base64 节点列表）还是只提供 Clash 格式？小火箭能否直接添加？');
  if (!b.protocols.length) q.push('节点使用什么协议？（资料库没有收录这家的协议信息）');
  if (b.protocols.includes('Hysteria2')) q.push('Hysteria2 节点是否需要在客户端填写混淆密码或端口跳跃范围？');
  if (/REALITY/i.test(b.protocolsRaw ?? '')) q.push('VLESS 节点是否为 REALITY？订阅里是否已包含公钥与 Short ID？');
  if (!b.multiplier) q.push('是否存在高于 1x 的倍率节点？倍率在节点名称里是否标注？');
  if (!b.devices) q.push('同时在线设备数有没有限制？');
  if (b.periodicCount > 0 && b.plans.length > 1) q.push('年付小包、不限时流量包这类非周期套餐，是否同样可以开通订阅？');
  if (!b.support.refund) q.push('开通订阅后如果小火箭无法使用，退款条件是什么？');
  if (!b.support.trial) q.push('有没有试用或最短周期的套餐可以先验证？');
  if (!hasIOS(b)) q.push('是否有官方 iOS 客户端可作为备选？（资料未列出支持系统或未包含 iOS）');
  q.push('订阅链接重置后旧链接是否立即失效？多久可以重置一次？');
  return q;
}

export function fmtDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}
