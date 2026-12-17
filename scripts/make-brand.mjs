// 生成站点 Logo 与浏览器图标全套文件。改了图形后运行：node scripts/make-brand.mjs
// 图形说明：深海蓝圆角方块里，一枚橙色“箭头/笔尖”立在两行白色横线上。
// 既是起飞的火箭，也是写在纸上的文字行。它是本站自己的图形，与 Shadowrocket 的应用图标无关。
import sharp from 'sharp';
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const pub = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
mkdirSync(pub, { recursive: true });
const font = "'Microsoft YaHei','PingFang SC','Noto Sans SC',sans-serif";

// 图形本体，画在 64×64 的画布上
const glyph = `
  <path d="M32 9c7.200 7 11.500 15.400 11.500 24.500h-23C20.500 24.400 24.800 16 32 9Z" fill="#ff6a3d"/>
  <circle cx="32" cy="24.500" r="3.400" fill="#fff"/>
  <rect x="20.500" y="37.500" width="23" height="6" rx="3" fill="#fff"/>
  <rect x="25" y="47.500" width="14" height="6" rx="3" fill="#7cc4ff"/>`;

export const mark = (size = 64, rounded = true) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#153572"/><stop offset="1" stop-color="#071a3d"/></linearGradient></defs>
  <rect width="64" height="64" rx="${rounded ? 14 : 0}" fill="url(#g)"/>${glyph}
</svg>`;

// 横版组合：图形 + 站名
const lockup = (dark) => `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="240" viewBox="0 0 880 240">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#153572"/><stop offset="1" stop-color="#071a3d"/></linearGradient></defs>
  ${dark ? '<rect width="880" height="240" fill="#071a3d"/>' : ''}
  <g transform="translate(40,40) scale(2.5)"><rect width="64" height="64" rx="14" fill="${dark ? '#12306b' : 'url(#g)'}"/>${glyph}</g>
  <text x="236" y="122" font-family="${font}" font-size="84" font-weight="700" fill="${dark ? '#ffffff' : '#071a3d'}">小火箭博客</text>
  <text x="240" y="176" font-family="${font}" font-size="30" font-weight="500" letter-spacing="6" fill="${dark ? '#9fb6e6' : '#55627a'}">SHADOWROCKET BLOG</text>
</svg>`;

const png = (svg, size) => sharp(Buffer.from(svg), { density: 300 }).resize(size, size).png().toBuffer();

// 把若干 PNG 打包成 .ico（ICO 容器内直接存 PNG）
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

writeFileSync(join(pub, 'favicon.svg'), mark(64));
writeFileSync(join(pub, 'logo-mark.svg'), mark(512));
writeFileSync(join(pub, 'logo.svg'), lockup(false));
writeFileSync(join(pub, 'favicon.ico'), ico(await Promise.all([16, 32, 48].map(async (s) => ({ size: s, buf: await png(mark(64), s) })))));
writeFileSync(join(pub, 'apple-touch-icon.png'), await png(mark(64, false), 180));
writeFileSync(join(pub, 'icon-192.png'), await png(mark(64), 192));
writeFileSync(join(pub, 'icon-512.png'), await png(mark(64), 512));
await sharp(Buffer.from(lockup(false)), { density: 200 }).png().toFile(join(pub, 'logo.png'));
await sharp(Buffer.from(lockup(true)), { density: 200 }).png().toFile(join(pub, 'logo-dark.png'));
writeFileSync(join(pub, 'site.webmanifest'), JSON.stringify({
  name: '小火箭博客', short_name: '小火箭博客', lang: 'zh-CN', start_url: '/', display: 'browser',
  background_color: '#f3f6fb', theme_color: '#071a3d',
  icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 2));
console.log('[brand] favicon.svg favicon.ico apple-touch-icon.png icon-192.png icon-512.png logo-mark.svg logo.svg logo.png logo-dark.png site.webmanifest');
