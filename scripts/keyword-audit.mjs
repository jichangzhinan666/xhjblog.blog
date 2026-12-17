// 关键词占用与内部竞争检查。读取 dist/ 下的成品页面，不联网。
// 用法：npm run build && node scripts/keyword-audit.mjs
// 输出：docs/seo/keyword-audit.json（原始数据），控制台打印摘要。
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : n === 'index.html' ? [p] : []; });
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const strip = (s) => decode(s.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
// 比较时忽略大小写和空格：「小火箭 VPN」与「小火箭vpn」算同一个词
const norm = (s) => s.toLowerCase().replace(/[\s·\-—｜|:：、，,。.（）()“”"'?？!！/]/g, '');

const pages = walk(dist).map((f) => {
  const html = readFileSync(f, 'utf8');
  const path = '/' + relative(dist, f).split(sep).slice(0, -1).join('/') + (relative(dist, f).includes(sep) ? '/' : '');
  const pick = (re) => { const m = html.match(re); return m ? decode(m[1]).trim() : ''; };
  const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  return {
    path: path === '//' ? '/' : path,
    noindex: /<meta name="robots" content="[^"]*noindex/.test(html),
    title: pick(/<title>([^<]*)<\/title>/).replace(/ - 小火箭博客$/, ''),
    desc: pick(/<meta name="description" content="([^"]*)"/),
    h1: strip((main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, ''])[1]),
    h2: [...main.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => strip(m[1])),
    body: strip(main),
    links: [...main.matchAll(/<a[^>]+href="(\/[^"#]*)[^"]*"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => ({ to: m[1], text: strip(m[2]) })),
  };
}).filter((p) => !p.noindex && p.path !== '/404/');

// 目标词：来自 docs/KEYWORD_RESEARCH.md 的 Bing 联想词、三份任务书点名的词、站内已规划的词。
// owner 是规划中应当承接这个词的页面；null 表示还没有规划承接页。
const TARGETS = [
  // 首页一组
  ['小火箭机场推荐', '/'], ['机场推荐小火箭', '/'], ['Shadowrocket机场推荐', '/'], ['小火箭机场', '/'], ['机场推荐', '/'],
  // 品牌词与客户端
  ['Shadowrocket小火箭', '/shadowrocket/'], ['Shadowrocket是什么', '/blog/shadowrocket-shi-shenme/'], ['小火箭是什么', '/blog/shadowrocket-shi-shenme/'],
  ['Shadowrocket下载', '/download/'], ['iPhone小火箭下载', '/download/iphone/'], ['小火箭app官方下载', '/download/'], ['Shadowrocket安装', '/download/'], ['小火箭安装', '/download/'],
  ['小火箭官网', '/blog/guanwang-zhenjia/'], ['Shadowrocket官网', '/blog/guanwang-zhenjia/'],
  ['小火箭ios', '/iphone-xiaohuojian/'], ['苹果手机小火箭', '/iphone-xiaohuojian/'], ['苹果手机小火箭怎么用', '/iphone-xiaohuojian/'],
  ['小火箭有安卓版', '/download/android/'], ['小火箭有Windows', '/download/windows/'], ['Windows电脑版', '/download/windows/'], ['Mac小火箭', '/download/mac/'], ['iPad小火箭', '/download/ipad/'],
  ['小火箭AppleID', '/apple-id/'], ['小火箭美区ID', '/blog/xiazai-he-meiqu-apple-id/'], ['小火箭共享账号', '/blog/gongxiang-zhanghao-fengxian/'], ['小火箭多少钱', null], ['小火箭价格', null],
  // 订阅
  ['Shadowrocket订阅', '/shadowrocket-dingyue/'], ['小火箭订阅', '/shadowrocket-dingyue/'], ['小火箭订阅链接', '/shadowrocket-dingyue/'], ['小火箭订阅推荐', '/shadowrocket-dingyue/'],
  ['小火箭订阅怎么导入', '/blog/daoru-dingyue/'], ['小火箭免费订阅', '/blog/mianfei-dingyue-he-zhuanhuan/'], ['小火箭免费节点', '/blog/mianfei-dingyue-he-zhuanhuan/'], ['订阅转换', '/blog/mianfei-dingyue-he-zhuanhuan/'],
  ['小火箭订阅兼容', '/jianrong/'], ['订阅更新失败', '/blog/dingyue-gengxin-shibai/'],
  // VPN / 梯子 / 节点
  ['小火箭VPN', '/xiaohuojian-vpn/'], ['小火箭梯子', '/xiaohuojian-tizi/'], ['小火箭节点', '/xiaohuojian-jiedian/'], ['小火箭节点推荐', '/xiaohuojian-jiedian/'], ['小火箭加速器', null],
  // 教程与配置
  ['小火箭使用教程', '/academy/'], ['小火箭怎么用', null], ['小火箭教程', '/academy/'], ['小火箭配置文件', '/blog/peizhi-wenjian-guize/'], ['小火箭规则', '/blog/peizhi-wenjian-guize/'], ['全局路由', '/blog/quanju-luyou/'],
  ['小火箭DNS', '/blog/dns-shezhi/'], ['小火箭测速', '/blog/yanchi-ceshi-fangfa/'], ['小火箭延迟', '/blog/yanchi-ceshi-fangfa/'],
  // 排障
  ['小火箭用不了', '/guzhang/'], ['小火箭连不上', '/guzhang/'], ['小火箭超时', '/blog/jiedian-quanbu-chaoshi/'], ['小火箭网速慢', '/blog/wangsu-man-paicha/'], ['小火箭闪退', null], ['小火箭无法下载', null], ['小火箭更新', null],
  // 协议
  ['VLESS', '/xieyi/vless-reality/'], ['Shadowsocks', '/xieyi/shadowsocks/'], ['Trojan', '/xieyi/trojan/'], ['Hysteria2', '/xieyi/hysteria2/'], ['VMess', '/xieyi/vmess/'], ['TUIC', '/xieyi/tuic/'], ['小火箭协议', '/xieyi/'],
  // 选购
  ['便宜机场', '/pianyi-jichang/'], ['稳定机场', '/wending-jichang/'], ['专线机场', '/zhuanxian-jichang/'], ['IEPL', '/blog/iepl-iplc-zhuanxian/'], ['IPLC', '/blog/iepl-iplc-zhuanxian/'], ['大流量机场', '/daliuliang-jichang/'],
  ['机场价格', '/jiage/'], ['机场测速', '/ceshi/'], ['机场怎么选', '/blog/xiaohuojian-jichang-zenme-xuan/'], ['流媒体解锁', '/blog/liumeiti-ai-jiedian/'], ['ChatGPT', '/blog/liumeiti-ai-jiedian/'], ['Netflix', '/blog/liumeiti-ai-jiedian/'],
  ['机场优惠码', '/blog/youhuima-zenme-yong/'], ['机场退款', '/blog/tuikuan-shiyong-zhengce/'], ['免费试用', '/blog/tuikuan-shiyong-zhengce/'], ['机场跑路', null], ['机场安全', '/blog/jichang-neng-kandao-shenme/'],
  // 必应联想词里出现、但前面没列到的（来源：docs/KEYWORD_RESEARCH.md）
  ['小火箭怎么续费', '/blog/xufei-he-liuliang/'], ['小火箭怎么开全局', '/blog/quanju-luyou/'], ['小火箭怎么添加节点', '/blog/daoru-dingyue/'], 
  ['小火箭为什么是空的', '/blog/shadowrocket-shi-shenme/'], ['小火箭日志', '/blog/rizhi-zenme-kan/'], ['小火箭机场免费试用', '/blog/tuikuan-shiyong-zhengce/'], ['小火箭机场测评', null],
  ['小火箭机场购买', null], ['节点二维码', '/blog/jiedian-erweima-fenxiang/'], ['小火箭美区', '/blog/xiazai-he-meiqu-apple-id/'], ['小火箭id', '/apple-id/'], ['Shadowrocket账号', '/apple-id/'],
  ['小火箭加速', null], ['订阅失效', '/blog/dingyue-gengxin-shibai/'], ['小火箭怎么更新', null], ['规则分流', '/blog/quanju-luyou/'], ['配置和代理的区别', null],
  ['小火箭换手机', '/blog/beifen-huanji/'], ['小火箭耗电', '/blog/haodian-fare/'], ['小火箭热点共享', '/blog/daili-gongxiang-diannao/'], ['按需连接', '/blog/anxu-lianjie/'], ['原生IP', '/blog/yuansheng-ip-jiakuan/'],
  ['中转', '/blog/zhongzhuan-zhilian-bgp/'], ['BGP', '/blog/zhongzhuan-zhilian-bgp/'], ['小火箭AppleTV', '/blog/ipad-mac-appletv/'], ['小火箭Linux', '/download/linux/'],
  // 对比
  ['小火箭和Clash', '/blog/xiaohuojian-he-clash/'], ['Quantumult', null], ['Surge', null], ['Loon', null], ['Stash', null], ['sing-box', null], ['v2rayN', null],
];

const out = TARGETS.map(([kw, owner]) => {
  const k = norm(kw);
  const hit = (s) => norm(s).includes(k);
  const lead = (s) => norm(s).slice(0, Math.max(k.length + 6, 12)).includes(k); // 出现在开头附近
  const rows = pages.map((p) => {
    const inTitle = hit(p.title), inH1 = hit(p.h1), inDesc = hit(p.desc);
    const h2n = p.h2.filter(hit).length;
    const bodyN = norm(p.body).split(k).length - 1;
    // 占用强度：标题开头 5，标题 3，H1 开头 4，H1 2，描述 1，H2 每个 1（上限 2）
    const score = (inTitle ? (lead(p.title) ? 5 : 3) : 0) + (inH1 ? (lead(p.h1) ? 4 : 2) : 0) + (inDesc ? 1 : 0) + Math.min(h2n, 2);
    return { path: p.path, score, inTitle, titleLead: inTitle && lead(p.title), inH1, h1Lead: inH1 && lead(p.h1), inDesc, h2n, bodyN };
  }).filter((r) => r.score > 0 || r.bodyN > 0).sort((a, b) => b.score - a.score || b.bodyN - a.bodyN);
  const strong = rows.filter((r) => r.inTitle || r.inH1);
  const anchors = pages.flatMap((p) => p.links.filter((l) => hit(l.text)).map((l) => l.to));
  const anchorTo = Object.entries(anchors.reduce((m, t) => (m[t] = (m[t] || 0) + 1, m), {})).sort((a, b) => b[1] - a[1]).slice(0, 4);
  const ownerRow = owner ? rows.find((r) => r.path === owner) : null;
  let status;
  if (!rows.length) status = 'GAP-无内容';
  else if (!strong.length) status = rows[0].bodyN >= 3 ? 'GAP-只在正文提到' : 'GAP-几乎没有';
  else if (owner && !(ownerRow?.inTitle || ownerRow?.inH1)) status = 'MISMATCH-承接页标题没有这个词';
  else if (strong.filter((r) => r.titleLead || r.h1Lead).length > 1) status = 'CONFLICT-多页以此词开头';
  else if (owner && strong[0].path !== owner && strong[0].score > (ownerRow?.score ?? 0)) status = 'CONFLICT-别的页面比承接页更强';
  else if (strong.length > 1) status = 'SHARED-多页标题含此词';
  else status = 'OK';
  return { kw, owner, status, pagesMention: rows.length, strong: strong.slice(0, 6), top: rows.slice(0, 4).map((r) => `${r.path}(${r.score}/${r.bodyN})`), anchorTo };
});

// 标题两两相似度（字符二元组 Jaccard），找出标题过于接近的页面
const bi = (s) => { const t = norm(s); const set = new Set(); for (let i = 0; i < t.length - 1; i++) set.add(t.slice(i, i + 2)); return set; };
const sims = [];
for (let i = 0; i < pages.length; i++) for (let j = i + 1; j < pages.length; j++) {
  const a = bi(pages[i].title), b = bi(pages[j].title);
  const inter = [...a].filter((x) => b.has(x)).length; const jac = inter / (a.size + b.size - inter);
  if (jac >= 0.34) sims.push({ jac: +jac.toFixed(2), a: pages[i].path, ta: pages[i].title, b: pages[j].path, tb: pages[j].title });
}
sims.sort((x, y) => y.jac - x.jac);

// 标题前 6 个字相同的页面
const leadGroups = Object.entries(pages.reduce((m, p) => { const k = norm(p.title).slice(0, 6); (m[k] ||= []).push(p.path); return m; }, {})).filter(([, v]) => v.length > 1);

writeFileSync(join(root, 'docs', 'seo', 'keyword-audit.json'), JSON.stringify({ ranAt: new Date().toISOString(), pages: pages.length, targets: out, titleSimilar: sims, titleLeadGroups: leadGroups }, null, 1));
const by = (s) => out.filter((o) => o.status.startsWith(s));
console.log(`pages ${pages.length}, targets ${out.length}`);
for (const s of ['CONFLICT', 'MISMATCH', 'GAP', 'SHARED', 'OK']) {
  console.log(`\n== ${s} (${by(s).length}) ==`);
  for (const o of by(s)) console.log(`${o.kw} [${o.status}] owner=${o.owner} | ${s === 'OK' ? '' : o.strong.map((r) => `${r.path}${r.titleLead ? '*T' : r.inTitle ? 'T' : ''}${r.h1Lead ? '*H' : r.inH1 ? 'H' : ''}`).join(' ') || o.top.join(' ')}`);
}
console.log(`\n== 标题相似 (${sims.length}) ==`); sims.slice(0, 25).forEach((s) => console.log(`${s.jac} ${s.a} <> ${s.b}\n     ${s.ta}\n     ${s.tb}`));
console.log(`\n== 标题前六字相同 (${leadGroups.length}) ==`); leadGroups.forEach(([k, v]) => console.log(`${k}: ${v.join(' ')}`));
