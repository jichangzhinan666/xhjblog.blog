// 修正中文标点导致的粗体不渲染。
// CommonMark 规定：结束的 ** 前面是标点、后面紧跟文字时，不算结束标记。
// 「**系统版本。**打开设置」会原样输出星号。把句末标点移到粗体外面即可：「**系统版本**。打开设置」。
// 用法：node scripts/fix-bold.mjs        （只改 src/content 下的 .md 正文，不动 frontmatter）
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../src/content/', import.meta.url));
const PUNCT = '。，：；！？、）】」』”’…';
const OPEN = '（【「『“‘';
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.md') ? [p] : []; });

let files = 0, fixes = 0;
for (const f of walk(ROOT)) {
  const raw = readFileSync(f, 'utf8');
  const m = raw.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n/);
  const head = m ? m[0] : '';
  let body = raw.slice(head.length);
  let n = 0;
  // 结尾：**文字。**后文  →  **文字**。后文
  body = body.replace(new RegExp(`\\*\\*([^*\\n]+?)([${PUNCT}]+)\\*\\*(?=[^\\s*])`, 'g'), (_, a, p) => { n++; return `**${a}**${p}`; });
  // 开头：前文**“文字”**  →  前文“**文字**”
  body = body.replace(new RegExp(`(?<=[^\\s*])\\*\\*([${OPEN}]+)([^*\\n]+?)\\*\\*`, 'g'), (_, p, a) => { n++; return `${p}**${a}**`; });
  if (n) { writeFileSync(f, head + body); files++; fixes += n; }
}
console.log(`fix-bold: ${fixes} 处，${files} 个文件`);
