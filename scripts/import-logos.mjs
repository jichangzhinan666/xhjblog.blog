// 把站长提供的机场品牌 Logo（桌面 LOGO 文件夹）缩到宽 480 的 webp（保持比例），放到 public/logos/{slug}.webp，
// 并写出 src/data/logos.json（slug -> 宽高）。用法：node scripts/import-logos.mjs "C:\\Users\\USERR\\Desktop\\LOGO"
import sharp from 'sharp';
import { readdirSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = process.argv[2];
if (!src) { console.error('请给出 Logo 文件夹路径'); process.exit(2); }

// 文件名里的品牌名 -> slug
const MAP = {
  灵动云: 'lingdongyun', 暮光加速: 'muguang', 微风网络: 'weifeng', 飞猫云: 'feimaoyun', 大佬云: 'dalaoyun', 飞V: 'flyv',
  隐形人: 'yinxingren', 浪网: 'langwang', 无忧: 'wuyou', Firefly: 'firefly', 全球云: 'quanqiuyun', 唯兔云: 'weituyun',
  灵猫: 'lingmao', 闪跃: 'shanyue', 梯子云: 'tiziyun', 星岛梦: 'xingdaomeng', 光速云: 'guangsuyun', U1S1: 'u1s1',
  极连云: 'jilianyun', 光年梯: 'guangnianti', Sogo云: 'sogoyun', 宇宙云: 'yuzhouyun', 二猫云: 'ermaoyun', 一翻云: 'yifanyun',
  边缘节点: 'bianyuanjiedian', 可信云: 'kexinyun', 速界: 'sujie', 快狸: 'kuaili', 跨界: 'kuajieyun',
};

const out = join(root, 'public', 'logos');
mkdirSync(out, { recursive: true });
const done = []; const skipped = [];
for (const f of readdirSync(src).sort()) {
  if (!/\.(webp|png|jpe?g)$/i.test(f)) continue;
  const name = f.replace(/^\d+_/, '').replace(/\.[^.]+$/, '').split('_')[0];
  const slug = MAP[name];
  if (!slug) { skipped.push(f); continue; }
  const meta = await sharp(join(src, f)).metadata();
  const info = await sharp(join(src, f)).resize({ width: 480, withoutEnlargement: true }).webp({ quality: 82 }).toFile(join(out, slug + '.webp'));
  done.push({ slug, file: f, w: info.width, h: info.height });
}
writeFileSync(join(root, 'src', 'data', 'logos.json'), JSON.stringify(Object.fromEntries(done.map((d) => [d.slug, { w: d.w, h: d.h }])), null, 1));
console.log(done.map((d) => `${d.slug.padEnd(16)} <- ${d.file} (${d.w}x${d.h})`).join('\n'));
console.log(`[logos] ${done.length} 个已导入；未匹配：${skipped.join('、') || '无'}`);
