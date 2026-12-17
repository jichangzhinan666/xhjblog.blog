import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE, BRANDS, CATEGORIES, fmtDate } from '../lib/site';
import { TESTS } from '../data/tests';

export const GET: APIRoute = async () => {
  const posts = await getCollection('posts');
  const protos = await getCollection('protocols');
  const urls: { loc: string; lastmod: string }[] = [];
  const add = (p: string, d = SITE.updated) => urls.push({ loc: SITE.url + p, lastmod: d });

  ['/', '/jichang/', '/xieyi/', '/guzhang/', '/gongju/', '/gongju/jiexi/', '/gongju/guize/', '/gongju/liuliang/', '/blog/', '/about/', '/fangfa/', '/privacy/', '/terms/'].forEach((p) => add(p));
  // /zhuanti/* 分类页为 noindex，不进 sitemap（见 docs/seo/KEYWORD-CONFLICT-AUDIT.md）
  protos.forEach((p) => add(`/xieyi/${p.id}/`, fmtDate(p.data.updated)));
  posts.forEach((p) => add(`/blog/${p.id}/`, fmtDate(p.data.updated)));
  BRANDS.forEach((b) => add(`/jichang/${b.slug}/`, '2026-12-17'));
  add('/jianrong/'); add('/jiage/'); add('/download/'); add('/academy/');
  (await getCollection('guides')).forEach((g) => add(`/${g.data.route}/`, fmtDate(g.data.updated)));
  (await getCollection('topics')).forEach((t) => add(`/${t.id}/`, fmtDate(t.data.updated)));
  add('/ceshi/', '2026-12-17');
  TESTS.forEach((t) => add(`/ceshi/${t.slug}/`, '2026-12-17'));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
