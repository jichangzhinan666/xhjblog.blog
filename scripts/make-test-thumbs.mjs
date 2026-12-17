// 为 /ceshi/ 列表页生成测速图缩略图：取每张延迟图的上半部分（4:3），宽 640。
// 用法：node scripts/make-test-thumbs.mjs   换图或新增延迟图后运行一次。
import sharp from 'sharp';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const dir = join(fileURLToPath(new URL('..', import.meta.url)), 'public', 'ceshi');
for (const f of readdirSync(dir)) {
  if (!/-yanchi-\d{4}\.webp$/.test(f)) continue;
  const src = join(dir, f);
  const { width } = await sharp(src).metadata();
  const h = Math.round((width * 3) / 4);
  const out = join(dir, f.replace('.webp', '-thumb.webp'));
  const info = await sharp(src).extract({ left: 0, top: 0, width, height: h }).resize(640, 480).webp({ quality: 78 }).toFile(out);
  console.log(f, '->', f.replace('.webp', '-thumb.webp'), info.size, 'bytes');
}
