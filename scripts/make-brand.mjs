// 用站长提供的 Logo 原图（source/logo-original.webp）生成站标、浏览器图标与分享图。
// 换了原图后运行：node scripts/make-brand.mjs
import sharp from 'sharp';
import { writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');
const SRC = join(root, 'source', 'logo-original.webp');
mkdirSync(pub, { recursive: true });
const font = "'Microsoft YaHei','PingFang SC','Noto Sans SC',sans-serif";

// 原图 1254×1254，火箭位于中央（约 351×567）。裁出居中的正方形，留一点边。
const CROP = 630; // 裁得紧一些，火箭在小尺寸图标里更清楚
const meta = await sharp(SRC).metadata();
const left = Math.round((meta.width - CROP) / 2);
const top = Math.round((meta.height - CROP) / 2);
const square = await sharp(SRC).extract({ left, top, width: CROP, height: CROP }).png().toBuffer();

// 圆角方块：把裁好的图套上圆角蒙版
async function tile(size, radiusRatio = 0.22) {
  const r = Math.round(size * radiusRatio);
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" fill="#fff"/></svg>`);
  return sharp(square).resize(size, size).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
}
const flat = (size) => sharp(square).resize(size, size).png().toBuffer(); // 不带圆角（苹果主屏图标由系统裁切）

function ico(images) {
  const head = Buffer.alloc(6); head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(images.length, 4);
  let offset = 6 + 16 * images.length; const dirs = [];
  for (const { size, buf } of images) {
    const d = Buffer.alloc(16);
    d.writeUInt8(size >= 256 ? 0 : size, 0); d.writeUInt8(size >= 256 ? 0 : size, 1);
    d.writeUInt16LE(1, 4); d.writeUInt16LE(32, 6); d.writeUInt32LE(buf.length, 8); d.writeUInt32LE(offset, 12);
    offset += buf.length; dirs.push(d);
  }
  return Buffer.concat([head, ...dirs, ...images.map((i) => i.buf)]);
}

// 图标
writeFileSync(join(pub, 'logo-mark.png'), await tile(512));
writeFileSync(join(pub, 'icon-512.png'), await tile(512));
writeFileSync(join(pub, 'icon-192.png'), await tile(192));
writeFileSync(join(pub, 'favicon-32.png'), await tile(32, 0.2));
writeFileSync(join(pub, 'apple-touch-icon.png'), await flat(180));
writeFileSync(join(pub, 'favicon.ico'), ico(await Promise.all([16, 32, 48].map(async (s) => ({ size: s, buf: await tile(s, 0.2) })))));

// 横版组合：图标 + 站名
async function lockup(dark) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1760" height="480" viewBox="0 0 1760 480">
    ${dark ? '<rect width="1760" height="480" fill="#150f33"/>' : ''}
    <text x="476" y="250" font-family="${font}" font-size="168" font-weight="700" fill="${dark ? '#ffffff' : '#1b1830'}">小火箭博客</text>
    <text x="484" y="356" font-family="${font}" font-size="60" font-weight="500" letter-spacing="12" fill="${dark ? '#b9aef0' : '#6d47e8'}">SHADOWROCKET BLOG</text>
  </svg>`;
  return sharp(Buffer.from(svg)).composite([{ input: await tile(320), left: 80, top: 80 }]).png().toBuffer();
}
writeFileSync(join(pub, 'logo.png'), await lockup(false));
writeFileSync(join(pub, 'logo-dark.png'), await lockup(true));

// 分享图 1200×630
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="a" cx="88%" cy="0%" r="75%"><stop offset="0" stop-color="#6a45e0"/><stop offset="1" stop-color="#150f33" stop-opacity="0"/></radialGradient>
    <radialGradient id="b" cx="0%" cy="100%" r="60%"><stop offset="0" stop-color="#1f79c4"/><stop offset="1" stop-color="#150f33" stop-opacity="0"/></radialGradient>
    <linearGradient id="t" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6fd0ff"/><stop offset="1" stop-color="#b99bff"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#150f33"/><rect width="1200" height="630" fill="url(#a)"/><rect width="1200" height="630" fill="url(#b)" opacity=".7"/>
  <text x="192" y="124" font-family="${font}" font-size="40" font-weight="700" fill="#fff">小火箭博客</text>
  <text x="192" y="162" font-family="${font}" font-size="22" fill="#b9aef0">xhjblog.blog · 非 Shadowrocket 官方</text>
  <text x="80" y="262" font-family="${font}" font-size="38" font-weight="700" letter-spacing="5" fill="url(#t)">2026-2027</text>
  <text x="80" y="340" font-family="${font}" font-size="62" font-weight="700" fill="#fff">Shadowrocket 小火箭机场推荐</text>
  <text x="80" y="408" font-family="${font}" font-size="32" fill="#d4ccf5">订阅、安装、下载及 VPN 梯子与优质节点选购指南</text>
  <rect x="80" y="470" width="1040" height="2" fill="#ffffff" opacity=".15"/>
  <text x="80" y="536" font-family="${font}" font-size="28" fill="#d4ccf5">34 家机场品牌库 · 订阅兼容性 · 配置教程与排障</text>
</svg>`;
writeFileSync(join(pub, 'og.png'), await sharp(Buffer.from(og)).composite([{ input: await tile(88), left: 80, top: 84 }]).png().toBuffer());

writeFileSync(join(pub, 'site.webmanifest'), JSON.stringify({
  name: '小火箭博客', short_name: '小火箭博客', lang: 'zh-CN', start_url: '/', display: 'browser',
  background_color: '#f7f6fc', theme_color: '#150f33',
  icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 2));

// 清理上一版自绘图形留下的文件
for (const f of ['favicon.svg', 'logo-mark.svg', 'logo.svg']) if (existsSync(join(pub, f))) rmSync(join(pub, f));
console.log('[brand] logo-mark.png icon-192.png icon-512.png favicon-32.png favicon.ico apple-touch-icon.png logo.png logo-dark.png og.png site.webmanifest');
