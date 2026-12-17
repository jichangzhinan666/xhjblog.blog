// 对 dist/ 做构建后审计。只报告实际检查到的结果，写入 docs/audit-result.json。
import { readFileSync, readdirSync, statSync, existsSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const SITE = 'https://xhjblog.blog';
if (!existsSync(dist)) { console.error('dist/ 不存在，请先 npm run build'); process.exit(2); }

const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(dist);
const htmls = files.filter((f) => f.endsWith('.html'));
const toPath = (f) => '/' + relative(dist, f).split(sep).join('/').replace(/index\.html$/, '');
const strip = (h) => h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ');
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

const pages = htmls.map((f) => {
  const html = readFileSync(f, 'utf8');
  const path = toPath(f);
  const pick = (re) => { const m = html.match(re); return m ? decode(m[1]).trim() : null; };
  const body = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  return {
    path, html,
    title: pick(/<title>([\s\S]*?)<\/title>/),
    desc: pick(/<meta name="description" content="([^"]*)"/),
    canonical: pick(/<link rel="canonical" href="([^"]*)"/),
    robots: pick(/<meta name="robots" content="([^"]*)"/),
    lang: pick(/<html lang="([^"]*)"/),
    h1s: [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => strip(m[1]).trim()),
    ld: [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]),
    links: [...html.matchAll(/<a\s[^>]*href="([^"]*)"[^>]*>/g)].map((m) => ({ href: decode(m[1]), tag: m[0] })),
    imgs: [...html.matchAll(/<img\s[^>]*>/g)].map((m) => m[0]),
    ids: new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])),
    hans: (strip(body).match(/[一-鿿]/g) || []).length,
    text: strip(body),
  };
});
const byPath = new Map(pages.map((p) => [p.path, p]));
const indexable = pages.filter((p) => !/noindex/.test(p.robots ?? ''));

const results = [];
const add = (id, name, status, detail, evidence = []) => results.push({ id, name, status, detail, evidence: evidence.slice(0, 12) });
const dup = (arr, key) => { const m = new Map(); arr.forEach((p) => { const k = p[key]; if (!k) return; m.set(k, [...(m.get(k) ?? []), p.path]); }); return [...m.entries()].filter(([, v]) => v.length > 1).map(([k, v]) => `${k} => ${v.join(', ')}`); };

// 1 title
{
  const miss = pages.filter((p) => !p.title).map((p) => p.path);
  const d = dup(indexable, 'title');
  const long = indexable.filter((p) => p.title && (p.title.length > 48 || p.title.length < 10)).map((p) => `${p.path} (${p.title.length})`);
  add('T1', 'Title 存在且唯一', miss.length || d.length ? 'FAIL' : 'PASS', `缺失 ${miss.length}，重复 ${d.length}，共 ${indexable.length} 个可索引页`, [...miss, ...d]);
  add('T2', 'Title 长度 10–48 字符', long.length ? 'WARNING' : 'PASS', `超出范围 ${long.length} 个`, long);
}
// 2 description
{
  const miss = pages.filter((p) => !p.desc).map((p) => p.path);
  const d = dup(indexable, 'desc');
  const bad = indexable.filter((p) => p.desc && (p.desc.length < 50 || p.desc.length > 160)).map((p) => `${p.path} (${p.desc.length})`);
  add('D1', 'Meta description 存在且唯一', miss.length || d.length ? 'FAIL' : 'PASS', `缺失 ${miss.length}，重复 ${d.length}`, [...miss, ...d]);
  add('D2', 'Meta description 长度 50–160 字符', bad.length ? 'WARNING' : 'PASS', `超出范围 ${bad.length} 个`, bad);
}
// 3 h1
{
  const bad = pages.filter((p) => p.h1s.length !== 1).map((p) => `${p.path} (${p.h1s.length})`);
  const d = dup(indexable.map((p) => ({ path: p.path, h1: p.h1s[0] })), 'h1');
  add('H1', '每页恰好一个 H1 且不重复', bad.length || d.length ? 'FAIL' : 'PASS', `数量异常 ${bad.length}，重复 ${d.length}`, [...bad, ...d]);
}
// 4 canonical / lang
{
  const bad = pages.filter((p) => p.canonical !== SITE + p.path).map((p) => `${p.path} -> ${p.canonical}`);
  add('C1', 'Canonical 为自身绝对地址', bad.length ? 'FAIL' : 'PASS', `不一致 ${bad.length} 个`, bad);
  const nl = pages.filter((p) => p.lang !== 'zh-CN').map((p) => p.path);
  add('C2', 'html lang=zh-CN', nl.length ? 'FAIL' : 'PASS', `异常 ${nl.length} 个`, nl);
}
// 5 JSON-LD
{
  const bad = []; let n = 0; const types = new Map();
  for (const p of pages) for (const raw of p.ld) {
    n++;
    try { const j = JSON.parse(raw); (j['@graph'] ?? [j]).forEach((g) => types.set(g['@type'], (types.get(g['@type']) ?? 0) + 1)); } catch { bad.push(p.path); }
  }
  add('S1', 'JSON-LD 可解析', bad.length ? 'FAIL' : 'PASS', `共 ${n} 段；类型分布 ${[...types].map(([k, v]) => `${k}×${v}`).join('，')}`, bad);
  // FAQPage 的问题必须在页面可见文本中出现
  const miss = [];
  for (const p of pages) for (const raw of p.ld) {
    try { const j = JSON.parse(raw); (j['@graph'] ?? [j]).filter((g) => g['@type'] === 'FAQPage').forEach((g) => g.mainEntity.forEach((q) => { if (!p.text.includes(q.name.slice(0, 12))) miss.push(`${p.path}: ${q.name}`); })); } catch {}
  }
  add('S2', 'FAQPage 结构化数据与页面可见内容一致', miss.length ? 'FAIL' : 'PASS', `不一致 ${miss.length} 条`, miss);
}
// 6 内部链接与锚点
{
  const broken = [], badAnchor = [], noSlash = [];
  for (const p of pages) for (const l of p.links) {
    const h = l.href;
    if (/^(https?:|mailto:|tel:)/.test(h)) continue;
    const [pathPart, hash] = h.split('#');
    const target = pathPart === '' ? p.path : pathPart;
    if (!target.startsWith('/')) { broken.push(`${p.path}: 相对链接 ${h}`); continue; }
    const isFile = /\.[a-z0-9]+$/i.test(target);
    if (!isFile && !target.endsWith('/')) noSlash.push(`${p.path}: ${h}`);
    const ok = isFile ? existsSync(join(dist, target)) : byPath.has(target);
    if (!ok) { broken.push(`${p.path}: ${h}`); continue; }
    if (hash && !isFile && !byPath.get(target).ids.has(decodeURIComponent(hash))) badAnchor.push(`${p.path}: ${h}`);
  }
  add('L1', '内部链接全部可达', broken.length ? 'FAIL' : 'PASS', `失效 ${broken.length} 个`, broken);
  add('L2', '页内锚点指向存在的 id', badAnchor.length ? 'FAIL' : 'PASS', `失效 ${badAnchor.length} 个`, badAnchor);
  add('L3', '内部链接统一带结尾斜线', noSlash.length ? 'WARNING' : 'PASS', `不带斜线 ${noSlash.length} 个`, noSlash);
  // 孤立页
  const inbound = new Map(pages.map((p) => [p.path, 0]));
  for (const p of pages) for (const l of p.links) { const t = l.href.split('#')[0]; if (t !== p.path && inbound.has(t)) inbound.set(t, inbound.get(t) + 1); }
  const orphan = [...inbound].filter(([k, v]) => v === 0 && k !== '/' && k !== '/404/' && !k.endsWith('.html')).map(([k]) => k);
  add('L4', '无孤立页（每页至少一条站内入链）', orphan.length ? 'FAIL' : 'PASS', `孤立 ${orphan.length} 个`, orphan);
}
// 7 外链与推广链接
{
  const ext = [], affBad = []; let aff = 0;
  for (const p of pages) for (const l of p.links) {
    if (!/^https?:/.test(l.href) || l.href.startsWith(SITE)) continue;
    ext.push(l.href);
    if (/[?#/]code=|aff/i.test(l.href)) { aff++; if (!/rel="[^"]*sponsored[^"]*nofollow|rel="[^"]*nofollow[^"]*sponsored/.test(l.tag)) affBad.push(`${p.path}: ${l.href}`); }
  }
  add('A1', '推广链接带 rel="sponsored nofollow"', affBad.length ? 'FAIL' : 'PASS', `推广链接 ${aff} 处，缺少属性 ${affBad.length} 处；外链域名 ${new Set(ext.map((u) => new URL(u).hostname)).size} 个`, affBad);
  const third = [...new Set(pages.flatMap((p) => [...p.html.matchAll(/<(?:script|link|img|iframe)[^>]+(?:src|href)="(https?:\/\/[^"]+)"/g)].map((m) => m[1])).filter((u) => !u.startsWith(SITE)))];
  add('A2', '页面不加载第三方资源', third.length ? 'WARNING' : 'PASS', `第三方资源 ${third.length} 个`, third);
}
// 8 图片 alt
{
  const bad = pages.flatMap((p) => p.imgs.filter((i) => !/\salt="/.test(i)).map((i) => `${p.path}: ${i.slice(0, 60)}`));
  add('I1', '图片带 alt', bad.length ? 'FAIL' : 'PASS', `img 标签共 ${pages.reduce((n, p) => n + p.imgs.length, 0)} 个，缺 alt ${bad.length} 个`, bad);
}
// 9 sitemap / robots / rss
{
  const sm = existsSync(join(dist, 'sitemap.xml')) ? readFileSync(join(dist, 'sitemap.xml'), 'utf8') : '';
  const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, ''));
  const missing = indexable.filter((p) => !locs.includes(p.path)).map((p) => p.path);
  const extra = locs.filter((l) => !byPath.has(l) || /noindex/.test(byPath.get(l).robots ?? ''));
  add('M1', 'Sitemap 覆盖全部可索引页且无多余地址', missing.length || extra.length || !sm ? 'FAIL' : 'PASS', `sitemap ${locs.length} 条，可索引页 ${indexable.length} 个，缺 ${missing.length}，多 ${extra.length}`, [...missing, ...extra]);
  const rb = existsSync(join(dist, 'robots.txt')) ? readFileSync(join(dist, 'robots.txt'), 'utf8') : '';
  add('M2', 'robots.txt 存在并声明 Sitemap', /Sitemap:\s*https:\/\/xhjblog\.blog\/sitemap\.xml/.test(rb) && !/Disallow:\s*\/\s*$/m.test(rb) ? 'PASS' : 'FAIL', rb.replace(/\s+/g, ' ').trim());
  add('M3', 'RSS、favicon、og.png、404 存在', ['rss.xml', 'favicon.ico', 'logo-mark.png', 'og.png', '404.html'].every((f) => existsSync(join(dist, f))) ? 'PASS' : 'FAIL', ['rss.xml', 'favicon.ico', 'logo-mark.png', 'og.png', '404.html'].map((f) => `${f}:${existsSync(join(dist, f)) ? '有' : '无'}`).join(' '));
}
// 10 内容量
{
  const thin = indexable.filter((p) => p.hans < 400 && !['/privacy/', '/terms/'].includes(p.path)).map((p) => `${p.path} (${p.hans})`);
  const sum = indexable.reduce((n, p) => n + p.hans, 0);
  add('W1', '可索引页正文汉字数 ≥ 400', thin.length ? 'WARNING' : 'PASS', `偏薄 ${thin.length} 个；全站正文汉字约 ${sum}`, thin);
}
// 11 用语审计：无依据的结论性措辞（否定语境需人工复核）
{
  const re = /(本站实测|亲测|编辑实测|最快的机场|最稳定的机场|排名第一|第一名|官方授权|官方合作|100%|永久免费|保证可用)/g;
  const hits = [];
  for (const p of pages) for (const m of p.text.matchAll(re)) { const i = m.index; hits.push(`${p.path}: …${p.text.slice(Math.max(0, i - 14), i + m[0].length + 10).replace(/\s+/g, ' ')}…`); }
  add('V1', '无依据的结论性措辞', hits.length ? 'WARNING' : 'PASS', `命中 ${hits.length} 处（否定或引述语境需人工复核）`, hits);
  const dash = pages.filter((p) => /——/.test(p.text)).map((p) => p.path);
  {
    // 未渲染的 Markdown 粗体标记；安装包类文件与下载链接
    const raw = pages.filter((p) => /\*\*[^\s*<]/.test(p.html.replace(/<(script|style|pre|code)[\s\S]*?<\/\1>/g, ''))).map((p) => p.path);
    add('V3', '正文没有未渲染的 Markdown 标记', raw.length ? 'FAIL' : 'PASS', `残留 ${raw.length} 页（node scripts/fix-bold.mjs 可修）`, raw);
    const pkg = pages.flatMap((p) => [...p.html.matchAll(/href="([^"]+\.(?:ipa|apk|exe|dmg|msi|pkg|deb|appimage|mobileconfig))"/gi)].map((m) => `${p.path} → ${m[1]}`));
    add('V4', '站内没有指向安装包或描述文件的链接', pkg.length ? 'FAIL' : 'PASS', `命中 ${pkg.length} 处`, pkg);
  }
  add('V2', '非官方声明出现在每个页面', pages.every((p) => p.html.includes('无隶属关系')) ? 'PASS' : 'FAIL', `含声明页面 ${pages.filter((p) => p.html.includes('无隶属关系')).length}/${pages.length}`);
}
// 12 数据一致性：文章里写死的数字与资料库是否一致
{
  const d = JSON.parse(readFileSync(join(root, 'src', 'data', 'brands.json'), 'utf8')).brands;
  const cnt = (p) => d.filter((b) => b.protocols.includes(p)).length;
  const e = d.map((b) => b.entry).filter(Boolean);
  const facts = {
    total: d.length, listed: d.filter((b) => b.protocols.length).length, VLESS: cnt('VLESS'), Shadowsocks: cnt('Shadowsocks'), Trojan: cnt('Trojan'), Hysteria2: cnt('Hysteria2'),
    ios: d.filter((b) => b.systems.some((s) => /iOS/i.test(s))).length, noTrial: d.filter((b) => /无免费试用/.test(b.support.trial ?? '')).length,
    minP: Math.min(...e.map((x) => x.monthly)), maxP: Math.max(...e.map((x) => x.monthly)), minGB: Math.min(...e.map((x) => x.gbPerMonth)), maxGB: Math.max(...e.map((x) => x.gbPerMonth)),
    withTest: d.filter((b) => b.test).length, featured: d.filter((b) => b.featured).length, top3: d.slice(0, 3).map((b) => b.name).join('/'),
  };
  const expect = { total: 34, listed: 20, VLESS: 17, Shadowsocks: 11, Trojan: 2, Hysteria2: 1, ios: 31, noTrial: 17, minP: 12, maxP: 30, minGB: 50, maxGB: 200, withTest: 16, featured: 21, top3: '灵动云/暮光加速/微风网络' };
  const diff = Object.keys(expect).filter((k) => facts[k] !== expect[k]).map((k) => `${k}: 文章写 ${expect[k]}，资料库现为 ${facts[k]}`);
  add('F1', '文章内写死的统计数字与资料库一致', diff.length ? 'FAIL' : 'PASS', JSON.stringify(facts), diff);
}

const order = { FAIL: 0, WARNING: 1, PASS: 2 };
results.sort((a, b) => order[a.status] - order[b.status]);
for (const r of results) {
  console.log(`[${r.status}] ${r.id} ${r.name} — ${r.detail}`);
  if (r.status !== 'PASS') r.evidence.forEach((e) => console.log('      · ' + e));
}
const summary = { ranAt: new Date().toISOString(), htmlPages: pages.length, indexable: indexable.length, pass: results.filter((r) => r.status === 'PASS').length, warning: results.filter((r) => r.status === 'WARNING').length, fail: results.filter((r) => r.status === 'FAIL').length };
console.log('\n' + JSON.stringify(summary));
mkdirSync(join(root, 'docs'), { recursive: true });
writeFileSync(join(root, 'docs', 'audit-result.json'), JSON.stringify({ summary, results, pages: pages.map((p) => ({ path: p.path, title: p.title, descLen: p.desc?.length, h1: p.h1s[0], hans: p.hans })) }, null, 1));
process.exit(summary.fail ? 1 : 0);
