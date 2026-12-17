# MAINTENANCE · 后续维护计划

日期：2026-12-17

## 1. 常用命令

```
npm run dev        # 本地开发
npm run verify     # 导入资料 + 构建 + 审计（提交前必跑）
npm run indexnow   # 部署后向 Bing 提交全部地址；加 -- --dry 只预览
node scripts/make-brand.mjs   # 重新生成分享图
```

## 2. 资料库更新

1. 新版 MD 放入 `source/`，修改 `scripts/import-brands.mjs` 顶部的 `SRC` 与写入的日期。
2. `node scripts/import-brands.mjs --report`，逐行核对协议、入门价、优惠码、测试记录。
3. `npm run verify`。审计 F1 项会指出文章里写死的数字是否与新资料不符。
4. 数据类文章（计费、优惠码、退款、设备数、专线）里的家数需要重算后改文。

## 3. 站长可直接改的开关

| 位置 | 作用 |
|---|---|
| `scripts/import-brands.mjs` → `RANK` | 站长推荐排序 |
| `scripts/import-brands.mjs` → `OVERRIDES` | 站长确认后覆盖某品牌字段，需写确认日期 |
| `src/lib/site.ts` → `CHEAP_MAX`、`BIG_MIN` | “便宜”“大流量”的口径 |
| `src/lib/site.ts` → `SITE.showCoupons` | 是否展示未复核的优惠码 |
| `src/data/tests.ts` | 站长测速记录；新增一条即多一个测速页 |

## 4. 兼容性数据库的维护

升级某家的等级必须有对应证据，并写进 `OVERRIDES`：

| 想标为 | 需要的证据 |
|---|---|
| A 可直接导入 | 用户中心直接显示订阅链接或一键导入的截图 / 确认 |
| C 仅指定套餐 | 客服或官网写明的套餐条件 |
| “本站导入测试”通过 | 实际在小火箭里添加订阅并连通的日期、套餐、结果 |

没有证据时保持现状。来源冲突时标 E，不自动判为支持。

## 5. 新增内容

- 文章：在 `src/content/posts/` 加 `.md`，字段见 `src/content.config.ts`。sitemap、RSS、专题页、首页“最新文章”自动包含。
- 专题页：在 `src/content/topics/` 加 `.md`，`list` 字段选择附表类型。
- 新增后在 `docs/seo/KEYWORD-MAP.md` 登记 URL 与主关键词，确认不与已有页面的意图重复。

## 6. 上线后的保护规则

站点有收录或排名之后：

- 不随意改已收录页面的 URL、Title、H1、Canonical。确需调整时一对一 301，并同步内链与 sitemap。
- 不删除已收录页面。
- IndexNow 只通知真实新增、更新或删除的地址。
- 大改之前先 `git commit` 并记录当时的 Webmaster Tools 数据。

## 7. 定期事项

| 频率 | 事项 |
|---|---|
| 每次资料库更新 | 第 2 节流程 |
| 每月 | 导出 Webmaster Tools 的查询与页面数据；对照 KEYWORD-MAP 看哪些页面有曝光无点击、哪些完全没有曝光 |
| 每月 | 抽查 5 家机场的官网价格与订阅政策 |
| 每月 | 对比本站与 `SRjichangtuijian.blog` 在“小火箭机场推荐”等相同查询下的表现 |
| Shadowrocket 大版本更新后 | 对照 App 核对导入订阅、全局路由、延迟测试、按需连接等描述 |
| 2027 年底前 | 更新首页与相关页面中的年份 |

### 客户端官方信息（每 90 天）

打开 App Store 的 Shadowrocket 页面和开发者网站，对照 `src/data/academy.ts` 里的 `APP`：价格、版本、大小、适用设备、系统要求、家人共享。有变化就改字段和 `checked` 日期，再执行 `npm run verify`。核查清单见 `SOFTWARE-SOURCE-VERIFICATION.md`。

### 新写的 Markdown

写完执行 `node scripts/fix-bold.mjs`。中文标点后面紧跟文字时，`**粗体。**` 不会被渲染，脚本会把句末标点移到粗体外面。审计的 V3 项会拦住漏网的。

## 8. 需要站长手动在 Bing Webmaster Tools 检查的内容

1. 站点验证与 sitemap 提交状态。
2. “URL 检查”：首页、`/jichang/`、`/jianrong/`、任意一篇文章是否可抓取、可索引。
3. 索引页面数是否接近 114。
4. 抓取错误、被排除的页面及原因。
5. 核心词的曝光、点击、平均排名：小火箭机场推荐、机场推荐小火箭、Shadowrocket机场推荐、小火箭VPN、小火箭梯子、小火箭订阅推荐、小火箭节点推荐。
6. Keyword Research 里上述关键词的搜索量，用来替换 KEYWORD-MAP 中的“待验证”。

## 9. 不做的事

测速排行、性能评分、未执行的“实测”、免费节点、订阅转换、共享账号、安装包分发、站群互链、隐藏文字与关键词堆砌。


## 测速图更换或新增

1. 把延迟图放到 `public/ceshi/`，命名为 `{slug}-yanchi-{时段四位数}.webp`。
2. 在 `src/data/tests.ts` 里核对图片宽高和各项读数；`zones`（区块读法）和 `panel`（时段与人群建议的分析）要按新图重写，图上没有的内容不补。
3. 运行 `node scripts/make-test-thumbs.mjs` 重新生成列表页缩略图。
4. 运行 `npm run verify`。
