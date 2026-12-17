// 生成 public/og.png（1200x630）。仅在需要更换分享图时手动运行：node scripts/make-og.mjs
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'og.png');
const font = "'Microsoft YaHei','PingFang SC','Noto Sans SC',sans-serif";
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="a" cx="85%" cy="0%" r="70%"><stop offset="0" stop-color="#1d55c4"/><stop offset="1" stop-color="#071a3d" stop-opacity="0"/></radialGradient>
    <radialGradient id="b" cx="0%" cy="100%" r="60%"><stop offset="0" stop-color="#3a2416"/><stop offset="1" stop-color="#071a3d" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#071a3d"/><rect width="1200" height="630" fill="url(#a)"/><rect width="1200" height="630" fill="url(#b)"/>
  <g fill="#fff" opacity=".6"><circle cx="140" cy="120" r="2"/><circle cx="420" cy="80" r="1.5"/><circle cx="700" cy="150" r="2"/><circle cx="980" cy="90" r="1.5"/><circle cx="1080" cy="300" r="2"/><circle cx="860" cy="480" r="1.5"/><circle cx="300" cy="520" r="2"/></g>
  <g transform="translate(80,84) scale(1.375)"><rect width="64" height="64" rx="14" fill="#12306b" stroke="#ffffff" stroke-opacity=".18"/><path d="M32 9c7.200 7 11.500 15.400 11.500 24.500h-23C20.500 24.400 24.800 16 32 9Z" fill="#ff6a3d"/><circle cx="32" cy="24.500" r="3.400" fill="#fff"/><rect x="20.500" y="37.500" width="23" height="6" rx="3" fill="#fff"/><rect x="25" y="47.500" width="14" height="6" rx="3" fill="#7cc4ff"/></g>
  <text x="192" y="124" font-family="${font}" font-size="40" font-weight="700" fill="#fff">小火箭博客</text>
  <text x="192" y="162" font-family="${font}" font-size="22" fill="#9eaad3">xhjblog.blog · 非 Shadowrocket 官方</text>
  <text x="80" y="310" font-family="${font}" font-size="70" font-weight="700" fill="#fff">2027 小火箭机场推荐</text>
  <text x="80" y="392" font-family="${font}" font-size="36" fill="#ffb648">Shadowrocket 订阅、VPN 梯子与节点选购指南</text>
  <rect x="80" y="470" width="1040" height="2" fill="#ffffff" opacity=".15"/>
  <text x="80" y="536" font-family="${font}" font-size="28" fill="#c7cfec">34 家机场品牌库 · 订阅兼容性 · 配置教程与排障</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile(out);
console.log('[og] ->', out);
