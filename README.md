# 小火箭机场 · xhjblog.blog

面向 Shadowrocket（小火箭）用户的独立机场手册。Astro 7 静态站点，唯一依赖是 `astro`。

## 运行

```
npm install
npm run dev       # 本地开发
npm run verify    # 构建 + 审计，产物在 dist/
```

部署：把 `dist/` 上传到任意静态托管，站点地址固定为 `https://xhjblog.blog`（在 `astro.config.mjs`）。

## 结构

```
source/                 站长提供的原始资料（作者、品牌资料库），只读
scripts/import-brands.mjs   原始 MD -> src/data/brands.json
scripts/audit.mjs           构建后审计
scripts/indexnow.mjs        部署后向 Bing 提交地址
src/lib/site.ts         站点配置、适配状态划分、问客服清单生成
src/content/posts/      14 篇博客文章（Markdown）
src/content/protocols/  6 篇协议手册（Markdown）
src/pages/              页面模板
docs/                   策略、关键词、差异化、审计与维护文档
```

## 内容规模

79 个可索引页：首页、34 家机场档案及索引、5 家测速记录及总览（数据在 `src/data/tests.ts`，图片在 `public/ceshi/`）、6 个协议页及索引、15 篇文章、5 个专题页、3 个本地工具及索引、故障症状索引、关于、编辑方法与披露、隐私政策、服务条款。

## 文档

| 文件 | 内容 |
|---|---|
| docs/BLOG_STRATEGY.md | 定位与内容支柱 |
| docs/KEYWORD_RESEARCH.md | 必应联想词与 SERP 记录 |
| docs/URL_KEYWORD_MAP.md | URL 与搜索意图映射 |
| docs/DIFFERENTIATION_REPORT.md | 与现有站点的差异和风险 |
| docs/CONTENT_AUDIT.md | 内容真实性审计 |
| docs/TECHNICAL_SEO_AUDIT.md | 技术 SEO 审计 |
| docs/FIX_REPORT.md | 已修复与待处理事项 |
| docs/BING_VALIDATION.md | 上线后的 Bing 验证清单 |
| docs/MAINTENANCE_PLAN.md | 维护流程与命令 |

## 约束

机场档案前 21 位为站长指定的推荐排序（在 `scripts/import-brands.mjs` 的 `RANK` 数组里改），页面标明为主观推荐；不打分、不写未执行的测试；推广链接带 `rel="sponsored nofollow"` 并在页面披露；全站声明非 Shadowrocket 官方。
