# BING_VALIDATION · Bing 实际验证状态

记录日期：2026-12-16

站点尚未部署，以下各项目前都没有可验证的线上数据。本文件不包含任何预测性的收录或排名结论。

| # | 项目 | 当前状态 | 完成条件 |
|---|---|---|---|
| 1 | 站点部署到 https://xhjblog.blog | PENDING | 上传 `dist/`；确认首页、任一文章页、`/sitemap.xml`、`/robots.txt` 可访问 |
| 2 | 不存在的地址返回 404 状态码 | PENDING | 访问一个随机路径，状态码应为 404 而不是 200 |
| 3 | http → https、www → 非 www 的 301 | PENDING | 托管平台配置 |
| 4 | Bing Webmaster Tools 站点验证 | PENDING | 需站长账号；验证文件或 meta 标签加入后重新构建 |
| 5 | 提交 sitemap | PENDING | 在 Webmaster Tools 提交 `https://xhjblog.blog/sitemap.xml` |
| 6 | IndexNow 提交 | PENDING | 部署后运行 `npm run indexnow`。脚本会先检查密钥文件 `https://xhjblog.blog/8c6253b13243080b197e28369688bdd7.txt` 是否可访问 |
| 7 | 抓取与索引覆盖 | PENDING | 提交后 1–2 周查看“URL 检查”与索引页面数 |
| 8 | 查询、曝光、点击、平均排名 | PENDING | 有数据后导出，对照 URL_KEYWORD_MAP.md |
| 9 | 关键词搜索量 | PENDING | Webmaster Tools 的 Keyword Research；用于替换 KEYWORD_RESEARCH.md 中的“待验证” |
| 10 | 结构化数据验证 | PENDING | Bing Markup Validator 抽查首页、一篇文章、一个档案页 |
| 11 | 与 SRjichangtuijian.blog 的同词表现 | PENDING | 两站都有数据后比对相同查询 |

## 已在本地确认的前置条件

- sitemap 含 72 个地址，与可索引页一一对应（`npm run audit` M1 项）。
- robots.txt 允许抓取并声明 sitemap。
- 每页有唯一 Title、Description、H1 和自引用 Canonical。
- IndexNow 密钥文件已放在 `public/`，构建后位于站点根目录。

## 关于排名目标

“核心关键词首页及前三”是努力方向。能否达到取决于收录情况、竞争站点、域名历史以及站点组合层面的风险（见 DIFFERENTIATION_REPORT.md），这些目前都没有数据，不作承诺。
