// 把 source/brands-audit-2026-12-15.md 解析成 src/data/brands.json。
// 只做字段抽取，不补全、不推断：资料里没有的字段保持 null，由页面显示为“未收录”。
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(root, 'source', 'brands-audit-2026-12-15.md');
const OUT = join(root, 'src', 'data', 'brands.json');

// 资料序号 -> URL slug（人工指定，保证 URL 稳定，不随品牌改名漂移）
const SLUGS = [
  'lingdongyun', 'muguang', 'weifeng', 'feimaoyun', 'dalaoyun', 'flyv', 'langwang', 'yinxingren',
  'tiziyun', 'wuyou', 'firefly', 'quanqiuyun', 'weituyun', 'lingmao', 'kuajieyun', 'shanyue',
  'sogoyun', 'xingdaomeng', 'guangsuyun', 'u1s1', 'jilianyun', 'guangnianti', 'yuzhouyun', 'ermaoyun',
  'yifanyun', 'bianyuanjiedian', 'kexinyun', 'sujie', 'kuaili', 'liulianyun', 'shandianyun', 'huanqiuyun',
  'shenxingyun', 'yunjieyun',
];

const text = readFileSync(SRC, 'utf8').replace(/\r\n/g, '\n');
const lines = text.split('\n');

// 1) 总览表：序号、名称、推广链接
const overview = [];
for (const l of lines) {
  const m = l.match(/^\|\s*(\d{2})\s*\|\s*([^|]+?)\s*\|\s*(https?:\/\/[^\s|]+)\s*\|/);
  if (m) overview.push({ no: Number(m[1]), name: m[2].trim(), aff: m[3].trim() });
}

// 2) 按 "## " 切品牌段
const starts = [];
lines.forEach((l, i) => { if (/^## /.test(l)) starts.push(i); });
const sections = starts.map((s, k) => ({ title: lines[s].slice(3).trim(), body: lines.slice(s + 1, starts[k + 1] ?? lines.length) }))
  .filter((s) => /机场资料与/.test(s.title));

const CN_NUM = '一二三四五六七八九十';
function splitSub(body) {
  const subs = {}; let cur = '_intro'; subs[cur] = [];
  for (const l of body) {
    const m = l.match(/^### ([一二三四五六七八九十]+)、(.*)$/);
    if (m) { cur = m[1]; subs[cur] = []; subs[cur].title = m[2].trim(); continue; }
    subs[cur].push(l);
  }
  return subs;
}
function fields(arr = []) {
  const o = {};
  for (const l of arr) {
    const m = l.match(/^- ([^：]{1,24})：\s*(.*)$/);
    if (m && !(m[1] in o)) o[m[1].trim()] = m[2].trim();
  }
  return o;
}
const clean = (v) => { const s = (v ?? '').replace(/（历史记录[^）]*）/g, '').replace(/（待复核）/g, '').trim(); return s ? s : null; };
// 按顿号/逗号拆分，但不拆括号里的内容
const list = (v) => {
  if (!v) return [];
  const out = []; let cur = ''; let depth = 0;
  for (const ch of v) {
    if (ch === '（' || ch === '(') depth++;
    if (ch === '）' || ch === ')') depth = Math.max(0, depth - 1);
    if (depth === 0 && /[、，,]/.test(ch)) { out.push(cur); cur = ''; } else cur += ch;
  }
  out.push(cur);
  return out.map((s) => s.trim()).filter(Boolean);
};

function parsePlans(arr = []) {
  const groups = []; let g = null;
  for (const l of arr) {
    let m = l.match(/^- ([^：]+)：\s*(.*)$/);
    if (m) {
      g = { group: m[1].trim(), note: clean(m[2]), items: [] }; groups.push(g); continue;
    }
    m = l.match(/^\s{2,}- (.*)$/);
    if (m && g) {
      const raw = m[1].trim();
      const nm = raw.match(/^([^：]+)：(.*)$/);
      const name = nm ? nm[1].trim() : raw;
      const detail = nm ? nm[2].trim() : '';
      const monthly = detail.match(/月付\s*¥\s*([\d.]+)/) || detail.match(/¥\s*([\d.]+)\s*\/\s*月/);
      const yearly = detail.match(/(?<![半两二三])年付\s*¥\s*([\d.]+)/) || detail.match(/¥\s*([\d.]+)\s*\/\s*年/);
      const gb = detail.match(/([\d.]+)\s*(GB|TB)\s*\/\s*月/);
      g.items.push({
        name, detail,
        monthly: monthly ? Number(monthly[1]) : null,
        yearly: yearly ? Number(yearly[1]) : null,
        gbPerMonth: gb ? Number(gb[1]) * (gb[2] === 'TB' ? 1000 : 1) : null,
      });
    }
  }
  return groups.filter((x) => x.items.length || x.note);
}

const brands = [];
for (const sec of sections) {
  const sub = splitSub(sec.body);
  const base = fields(sub['一']);
  const line = fields(sub['二']);
  const dev = fields(sub['五']);
  const media = fields(sub['六']);
  const coupon = fields(sub['七']);
  const svc = fields(sub['八']);
  // 个别品牌的“最大优势 / 适合人群”写成多段编号列表而不是单行字段，这里只取各条的小标题
  const s1 = sub['一'] ?? [];
  if (!base['最大优势']) {
    const heads = s1.filter((l) => /^\d+\.\s*\S/.test(l)).map((l) => l.replace(/^\d+\.\s*/, '').trim());
    if (heads.length) base['最大优势'] = heads.join('；');
  }
  if (!base['适合人群']) {
    const heads = s1.filter((l) => /^[①②③④⑤⑥⑦⑧⑨⑩]\s*\S/.test(l)).map((l) => l.replace(/^[①②③④⑤⑥⑦⑧⑨⑩]\s*/, '').trim());
    if (heads.length) base['适合人群'] = heads.join('，');
  }
  const aff = base['推广链接'];
  const ov = overview.find((o) => o.aff === aff);
  if (!ov) throw new Error('总览表里找不到推广链接：' + sec.title);
  const plans = parsePlans(sub['三']);
  const periodic = plans.find((p) => /周期套餐/.test(p.group));
  const monthlies = (periodic?.items ?? []).map((i) => i.monthly).filter((n) => n != null);
  const allMonthlies = plans.flatMap((p) => p.items.map((i) => i.monthly)).filter((n) => n != null);
  const entry = (periodic?.items ?? []).filter((i) => i.monthly != null && !/限时/.test(i.name + i.detail)).sort((a, b) => a.monthly - b.monthly)[0] ?? null;
  const testArr = sub['十'] ?? [];
  const concl = testArr.find((l) => /^结论：/.test(l));
  const testLabel = (testArr.find((l) => /^【[^】]+】/.test(l)) ?? '').trim();
  const period = fields(testArr)['测试时段'] ?? null;
  const auditLine = (sub._intro.find((l) => /^> 审计状态/.test(l)) ?? '').replace(/^>\s*/, '');
  const rules = (sub['四'] ?? []).filter((l) => /^- /.test(l)).map((l) => l.slice(2).trim());

  brands.push({
    no: ov.no,
    slug: SLUGS[ov.no - 1],
    name: base['中文名'] ?? ov.name,
    listName: ov.name,
    enName: clean(base['英文名'] ?? base['英文品牌']),
    alias: clean(base['别名']),
    founded: clean(base['成立时间']),
    aff,
    positioning: clean(base['品牌定位']),
    advantage: clean(base['最大优势']),
    audience: clean(base['适合人群']),
    auditStatus: auditLine,
    regions: clean(line['节点地区']),
    nodeCounts: clean(line['各地区节点数']),
    lineType: clean(line['线路类型'] ?? line['线路类型（按套餐档位）'] ?? line['各地区线路类型']),
    protocols: list(line['协议']?.replace(/（[^）]*）/g, '')),
    protocolsRaw: clean(line['协议']),
    multiplier: clean(line['倍率']),
    plans,
    entry: entry ? { name: entry.name, monthly: entry.monthly, gbPerMonth: entry.gbPerMonth } : null,
    maxGb: Math.max(0, ...(periodic?.items ?? []).map((i) => i.gbPerMonth ?? 0)) || null,
    periodicCount: periodic?.items.length ?? 0,
    trafficRules: rules,
    devices: clean(dev['设备数']),
    systems: list(dev['支持系统']),
    usage: clean(dev['使用方式']),
    clashImport: clean(dev['可导入 Clash']),
    thirdParty: clean(dev['第三方客户端']),
    subGet: clean(dev['订阅链接获取']),
    downloadChannel: clean(dev['下载渠道']),
    streaming: clean(media['流媒体']),
    ai: clean(media['AI 工具']),
    coupon: {
      code: clean(coupon['优惠码']),
      discount: clean(coupon['折扣']),
      applies: clean(coupon['适用套餐']),
      excludes: clean(coupon['不适用']),
      limit: clean(coupon['使用限制']),
    },
    support: {
      channel: clean(svc['客服渠道']),
      hours: clean(svc['客服时间']),
      refund: clean(svc['退款']),
      trial: clean(svc['试用']),
      pay: clean(svc['付款方式']),
    },
    test: testLabel ? { label: testLabel, period, conclusion: concl ? concl.replace(/^结论：/, '').trim() : null } : null,
  });
}

// 站长口头确认、用来覆盖资料库字段的内容。每条写明确认日期，页面上会标注“站长确认”。
const OVERRIDES = {
  lingdongyun: { subGet: '购买套餐后需联系客服索取订阅链接', subConfirmed: '2026-12-17' },
};
for (const b of brands) {
  b.subConfirmed = null;
  if (OVERRIDES[b.slug]) Object.assign(b, OVERRIDES[b.slug]);
}

// ---- 派生字段：只做计算和归类，不新增事实 ----
const round2 = (n) => Math.round(n * 100) / 100;
for (const b of brands) {
  const all = b.plans.flatMap((g) => g.items.map((i) => ({ ...i, group: g.group })));
  // 年付总价最低的一档，以及折合月价（年付 ÷ 12）
  const yearly = all.filter((i) => i.yearly != null).sort((x, y) => x.yearly - y.yearly)[0];
  b.yearlyMin = yearly ? { name: yearly.name, group: yearly.group, yearly: yearly.yearly, perMonth: round2(yearly.yearly / 12), gbPerMonth: yearly.gbPerMonth } : null;
  b.hasYearlySmall = b.plans.some((g) => /年付/.test(g.group) && g.items.length > 0);
  b.hasUnlimitedPack = b.plans.some((g) => /不限时/.test(g.group) && g.items.length > 0);
  b.cycles = ['月付', '季付', '半年付', '年付', '两年付', '三年付'].filter((c) => all.some((i) => i.detail.includes(c)) || b.plans.some((g) => (g.note ?? '').includes(c) || g.items.some((i) => i.name.includes(c))));
  // 有的资料把月付写成“¥24/月”而不是“月付 ¥24”，按已解析出的价格补上周期
  const periodicItems = b.plans.find((g) => /周期套餐/.test(g.group))?.items ?? [];
  if (!b.cycles.includes('月付') && periodicItems.some((i) => i.monthly != null)) b.cycles.unshift('月付');
  if (!b.cycles.includes('年付') && all.some((i) => i.yearly != null)) b.cycles.push('年付');
  b.isZhuanxian = /IEPL|IPLC/.test(b.lineType ?? '');
  b.lineTags = ['IEPL', 'IPLC', 'BGP'].filter((t) => (b.lineType ?? '').includes(t));
  b.unlimitedDevices = /不限/.test(b.devices ?? '');
  b.ownClient = /官方客户端/.test(b.usage ?? '');
  b.nodeTotal = (() => { const m = (b.regions ?? '').match(/(\d+)\+?\s*个节点/); return m ? Number(m[1]) : null; })();

  // Shadowrocket 兼容性分级。A 直接导入｜B 需联系客服｜C 仅指定套餐｜D 仅专属客户端｜E 待核实。
  // 依据只有资料库的两个字段和站长确认；“支持导入小火箭”的品牌说法本身不足以判为 A。
  const sub = b.subGet ?? '';
  const third = b.thirdParty ?? '';
  let level = 'E';
  if (/政策变更|资格待|冲突/.test(sub)) level = 'E';
  else if (/不支持/.test(third) && !/小火箭|Shadowrocket/i.test(third)) level = 'D';
  else if (/仅.{0,12}套餐|指定套餐|门槛/.test(sub)) level = 'C';
  else if (/联系客服/.test(sub)) level = 'B';
  else if (/用户中心.{0,8}(复制|显示|获取)|一键导入/.test(sub) && !/不在用户中心/.test(sub)) level = 'A';
  const evidence = [];
  if (b.subConfirmed) evidence.push({ type: '站长确认', date: b.subConfirmed, text: sub });
  evidence.push({ type: '品牌资料（站长资料库）', date: '2026-12-09', text: [third, b.subConfirmed ? null : sub].filter(Boolean).join('；') });
  b.compat = {
    level,
    evidence,
    siteTested: false,                 // 本站没有做过任何一家的实际导入测试
    planScope: null,                   // 资料没有按套餐注明哪些档位可申请订阅
    minCondition: null,                // 最低申请条件：资料未收录
    checked: b.subConfirmed ?? '2026-12-09',
  };
}

// 站长指定的推荐排序（2026-12-17 提供）。只列前 21 位，其余按资料序号接在后面、不计入推荐排序。
const RANK = [
  'lingdongyun', 'muguang', 'weifeng', 'feimaoyun', 'dalaoyun', 'flyv', 'langwang', 'yinxingren', 'tiziyun', 'wuyou',
  'firefly', 'quanqiuyun', 'weituyun', 'lingmao', 'kuajieyun', 'shanyue', 'sogoyun', 'xingdaomeng', 'guangsuyun', 'u1s1',
  'shenxingyun',
];
for (const s of RANK) if (!brands.some((b) => b.slug === s)) throw new Error('推荐排序里有未知 slug：' + s);
if (new Set(RANK).size !== RANK.length) throw new Error('推荐排序有重复');
brands.sort((a, b) => a.no - b.no);
let tail = RANK.length;
for (const b of brands) {
  const i = RANK.indexOf(b.slug);
  b.featured = i > -1;
  b.rank = i > -1 ? i + 1 : ++tail;
}
brands.sort((a, b) => a.rank - b.rank);
if (brands.length !== 34) throw new Error('期望 34 家，实际 ' + brands.length);
const slugSet = new Set(brands.map((b) => b.slug));
if (slugSet.size !== 34 || brands.some((b) => !b.slug)) throw new Error('slug 缺失或重复');

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify({ sourceDate: '2026-12-09', auditDate: '2026-12-15', brands }, null, 1));

if (process.argv.includes('--report')) {
  for (const b of brands) {
    console.log([
      'rank ' + String(b.rank).padStart(2, '0') + (b.featured ? '*' : ' '), 'no ' + String(b.no).padStart(2, '0'), b.slug.padEnd(16), b.name.padEnd(8),
      'proto=' + (b.protocols.join('/') || '-'), 'entry=' + (b.entry ? `¥${b.entry.monthly}/${b.entry.gbPerMonth}GB` : '-'),
      'sys=' + b.systems.length, 'coupon=' + (b.coupon.code ?? '-'), 'test=' + (b.test ? 'Y' : 'N'), 'plans=' + b.plans.map((p) => p.items.length).join('+'),
    ].join(' | '));
  }
}
console.log(`[import] ${brands.length} 家品牌 -> src/data/brands.json`);
