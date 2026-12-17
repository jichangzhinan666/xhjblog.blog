// 向 IndexNow（Bing）提交 sitemap 里的全部地址。
// 只在站点已经部署到 https://xhjblog.blog 且密钥文件可以公开访问之后运行：npm run indexnow
// 加 --dry 只打印将要提交的内容，不发送。
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const cfg = JSON.parse(readFileSync(join(root, 'indexnow.config.json'), 'utf8'));
const smPath = join(root, 'dist', 'sitemap.xml');
if (!existsSync(smPath)) { console.error('dist/sitemap.xml 不存在，请先 npm run build'); process.exit(2); }
const urlList = [...readFileSync(smPath, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const body = { host: cfg.host, key: cfg.key, keyLocation: cfg.keyLocation, urlList };

if (process.argv.includes('--dry')) { console.log(JSON.stringify({ ...body, urlList: `${urlList.length} 条` }, null, 2)); process.exit(0); }

// 先确认密钥文件线上可访问，否则提交会被拒绝
const probe = await fetch(cfg.keyLocation).then((r) => (r.ok ? r.text() : null)).catch(() => null);
if (!probe || probe.trim() !== cfg.key) { console.error(`密钥文件 ${cfg.keyLocation} 无法访问或内容不符，站点可能还没有部署。已中止。`); process.exit(1); }

const res = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(body) });
console.log(`IndexNow 返回 ${res.status} ${res.statusText}，提交 ${urlList.length} 条地址`);
process.exit(res.ok ? 0 : 1);
