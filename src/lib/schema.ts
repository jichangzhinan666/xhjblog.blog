import { SITE } from './site';

const abs = (p: string) => new URL(p, SITE.url).href;

export const personLd = () => ({
  '@type': 'Person',
  '@id': abs('/about/#author'),
  name: SITE.author,
  url: abs('/about/'),
  description: '网络连接技术研究爱好者，长期观察机场与 VPN 行业变化。',
});

export const websiteLd = () => ({
  '@type': 'WebSite',
  '@id': abs('/#website'),
  url: abs('/'),
  name: SITE.name,
  alternateName: ['小火箭机场手册', 'xhjblog'],
  description: '面向 Shadowrocket（小火箭）用户的独立机场手册。',
  inLanguage: 'zh-CN',
  publisher: { '@id': abs('/about/#author') },
});

export const faqLd = (items: { q: string; a: string }[]) =>
  items.length
    ? {
        '@type': 'FAQPage',
        mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }
    : null;

export const articleLd = (o: { path: string; title: string; description: string; published: string; modified: string; type?: string }) => ({
  '@type': o.type ?? 'BlogPosting',
  '@id': abs(o.path) + '#article',
  mainEntityOfPage: abs(o.path),
  headline: o.title,
  description: o.description,
  datePublished: o.published,
  dateModified: o.modified,
  inLanguage: 'zh-CN',
  author: { '@id': abs('/about/#author') },
  publisher: { '@id': abs('/about/#author') },
  image: abs('/og.png'),
});

export const clean = (arr: (object | null)[]) => arr.filter(Boolean) as object[];
