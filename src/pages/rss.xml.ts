import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../lib/site';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async () => {
  const posts = (await getCollection('posts')).sort((a, b) => a.data.order - b.data.order);
  const items = posts
    .map((p) => `    <item>\n      <title>${esc(p.data.title)}</title>\n      <link>${SITE.url}/blog/${p.id}/</link>\n      <guid isPermaLink="true">${SITE.url}/blog/${p.id}/</guid>\n      <pubDate>${p.data.published.toUTCString()}</pubDate>\n      <description>${esc(p.data.description)}</description>\n    </item>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n  <channel>\n    <title>${SITE.name} 博客</title>\n    <link>${SITE.url}/blog/</link>\n    <description>Shadowrocket（小火箭）使用教程、订阅配置与排障文章</description>\n    <language>zh-CN</language>\n${items}\n  </channel>\n</rss>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
