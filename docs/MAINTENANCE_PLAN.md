# MAINTENANCE_PLAN · 长期维护计划

## 1. 资料库更新（最常发生）

1. 把新版品牌 MD 放进 `source/`，文件名改为 `brands-audit-YYYY-MM-DD.md`。
2. 修改 `scripts/import-brands.mjs` 顶部的 `SRC` 路径，以及写入 JSON 的 `sourceDate`、`auditDate`。
3. 运行 `node scripts/import-brands.mjs --report`，逐行看核对表：协议、入门价、支持系统数、优惠码、是否有测试记录。和新 MD 的标题对一遍。
4. 运行 `npm run verify`。`audit.mjs` 的 F1 项会指出文章里哪些写死的数字和新资料不一致，按提示改文章，再把 `audit.mjs` 里的 `expect` 同步更新。
5. 新增或删除品牌时，同步修改 `SLUGS` 数组。**已有品牌的 slug 不要改**，那是已发布的 URL。

## 2. 上线后的保护规则

站点一旦有收录或排名，下列改动先备份、先看数据、可回滚：

- 首页与已收录页面的 Title、H1、Canonical、URL。
- 删除任何已收录页面（确需下线时做 301 到最接近的页面）。
- 整站重构。

## 3. 定期检查

| 频率 | 事项 |
|---|---|
| 每次资料库更新 | 第 1 节流程 |
| 每月 | 从 Bing Webmaster Tools 导出查询与页面数据；看哪些文章有曝光没点击（改 Title / 描述）、哪些完全没曝光 |
| 每月 | 抽 5 家机场，在官网核对入门价、订阅获取方式是否仍与档案一致 |
| Shadowrocket 大版本更新后 | 对照 App 检查导入订阅、全局路由、延迟测试方法三处描述 |
| 每季度 | 重新采集必应联想词，与 KEYWORD_RESEARCH.md 比对，补新出现的问题型查询 |

## 4. 内容扩展方向（按价值排序，均需有真实依据再写）

1. 给教程文章补自己拍摄的界面截图。
2. 按 Webmaster Tools 里实际出现的查询补文章，而不是按猜测。
3. 协议手册：WireGuard、ShadowsocksR、Snell（有读者需求时）。
4. 档案页：站长逐家核对订阅政策后，把“资格待确认 / 协议待确认”更新为核实结果，并记录核对日期。
5. 解析器：支持更多链接类型。

不做的方向：测速排行、评分、免费节点、订阅转换、任何未执行的“实测”。

## 5. 常用命令

```
npm run dev        # 本地开发
npm run build      # 导入资料并构建到 dist/
npm run audit      # 审计 dist/，结果写入 docs/audit-result.json
npm run verify     # build + audit
npm run indexnow   # 部署后向 Bing 提交全部地址（加 -- --dry 只预览）
node scripts/make-brand.mjs   # 重新生成分享图
```

## 6. 可调开关

- `scripts/import-brands.mjs` → `RANK`：站长推荐排序。按顺序填 slug，改完运行 `npm run verify`；`audit.mjs` 里 `expect` 的 `featured` 和 `top3` 要同步改，文章《小火箭机场怎么选》FAQ 里写了“21 家”和前三位名称，也要一起改。
- `src/lib/site.ts` → `SITE.showCoupons`：是否展示未复核的优惠码。
- `src/lib/site.ts` → `NAV`、`CATEGORIES`：导航与专题。
- 新增文章：在 `src/content/posts/` 加一个 `.md`，frontmatter 字段见 `src/content.config.ts`，sitemap、RSS、专题页会自动包含。
