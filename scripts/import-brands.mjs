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
const clean = (v) => { const s = (v ?? '').replace(/（历史记录[^）]*）/g, '').trim(); return s ? s : null; };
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
      const yearly = detail.match(/年付\s*¥\s*([\d.]+)/) || detail.match(/¥\s*([\d.]+)\s*\/\s*年/);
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
    minMonthly: allMonthlies.length ? Math.min(...allMonthlies) : null,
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
