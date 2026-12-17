# SEO-CHANGELOG · 代码及 SEO 修改记录

日期：2026-12-17　检查点：git `6ced99e`（改造前，可用 `git checkout 6ced99e -- .` 回到改造前状态）

## 1. 站点身份

| 项目 | 改造前 | 改造后 |
|---|---|---|
| 站点名称 | 小火箭机场 | 小火箭博客 |
| 英文名 | — | Shadowrocket Blog |
| 标题后缀 | ` - 小火箭机场` | ` - 小火箭博客` |
| 分享图 | 旧名称 | 按新名称与首页标题重新生成 |

## 2. 首页

| 项目 | 改造后 |
|---|---|
| Title | 2027小火箭机场推荐｜Shadowrocket订阅、VPN与梯子选购指南 |
| H1 | 2027 小火箭机场推荐 |
| 副标题 | Shadowrocket 订阅、VPN 梯子与优质节点选购指南 |
| 宣传语 | 从客户端配置到机场服务，探索适合苹果设备的网络连接方案。 |
| Meta Description | 按任务书原文 |
| 首屏入口 | 探索小火箭机场 → `/jichang/`；查看小火箭使用指南 → `/xiaohuojian-jiaocheng/` |
| 模块 | 13 个，顺序见下 |

首页模块：① 首屏与核心介绍（含“客户端与机场两笔费用”对照表）② 站长推荐前 6 家品牌卡片 ③ 全部 34 家与兼容性一览表 ④ 兼容性五级分类 ⑤ VPN 与梯子知识专题 ⑥ 套餐价格比较 ⑦ 专线与网络性能 ⑧ Shadowrocket 客户端与协议手册 ⑨ 苹果设备使用教程 ⑩ 故障排查 ⑪ 最新文章 ⑫ FAQ ⑬ 数据来源、作者、推广披露与联系说明。

## 3. 新增页面（35 个）

- 专题页 11 个：`/xiaohuojian-vpn/` `/xiaohuojian-tizi/` `/shadowrocket-dingyue/` `/pianyi-jichang/` `/wending-jichang/` `/zhuanxian-jichang/` `/xiaohuojian-jiedian/` `/daliuliang-jichang/` `/iphone-xiaohuojian/` `/shadowrocket-xiazai/` `/xiaohuojian-jiaocheng/`
- 数据页 2 个：`/jianrong/`（兼容性数据库）、`/jiage/`（价格对比）
- 专题分类 1 个：`/zhuanti/xianlu/`
- 文章 21 篇：见 CONTENT-PLAN.md

## 4. 保留并修改的页面

| 页面 | 改动 |
|---|---|
| `/jichang/` | 表格改为品牌卡片；新增 11 个分类筛选、协议 / 线路 / 付款周期筛选、4 种排序；Title 改为“小火箭机场大全｜…” |
| `/jichang/{slug}/`（34） | 新增“Shadowrocket 兼容性记录”一节、品牌名称 / 成立时间 / 定位 / 优势 / 适用人群 / 付款周期 / 资料来源字段、“两个价格分开看”说明 |
| `/guzhang/` | Title 与 H1 改为“小火箭故障排查…” |
| `/zhuanti/dingyue/` | Title 与 H1 改为“小火箭配置教程…” |
| `/blog/` | Title 与 H1 去掉与站名重复的“小火箭博客” |
| `/fangfa/` | 新增“兼容性核查方法”一节 |
| `/gongju/` | 补上缺失的 H2 |
| 全站 | 导航改为 8 项；页脚重排为“机场与订阅 / 小火箭知识 / 本站”；配色改为深海蓝 + 浅灰蓝 + 火箭橙 |

未改动 URL 的页面：`/ceshi/` 及 5 个测速页、`/xieyi/` 及 6 个协议页、3 个工具页、原 15 篇文章、关于、隐私、条款。

## 5. 修改与新增的文件

**数据与脚本**
- `scripts/import-brands.mjs`：年付价正则修复；新增派生字段（`yearlyMin` `hasYearlySmall` `hasUnlimitedPack` `cycles` `isZhuanxian` `lineTags` `unlimitedDevices` `ownClient` `nodeTotal` `advantage` `compat`）；多段列表的优势与适用人群抽取；去除内部审核标记；删除未使用且有异常的 `minMonthly`
- `scripts/make-brand.mjs`：新名称与配色
- `scripts/audit.mjs`：未改逻辑（F1 的期望值沿用）

**配置与库**
- `src/content.config.ts`：新增 `topics` 集合；文章分类增加 `xianlu`
- `src/lib/site.ts`：站点名称、导航、`COMPAT` 分级、筛选口径函数
- `src/lib/schema.ts`：WebSite 名称与描述

**组件与页面**
- 新增 `src/components/BrandCard.astro`
- 新增 `src/pages/[topic].astro`、`src/pages/jianrong.astro`、`src/pages/jiage.astro`
- 重写 `src/pages/index.astro`、`src/pages/jichang/index.astro`
- 修改 `src/pages/jichang/[slug].astro`、`src/pages/zhuanti/[cat].astro`、`src/pages/guzhang/index.astro`、`src/pages/blog/index.astro`、`src/pages/fangfa.astro`、`src/pages/gongju/index.astro`、`src/pages/sitemap.xml.ts`、`src/layouts/Base.astro`
- `src/styles/global.css`：配色变量与卡片、筛选条、首屏副标题样式

**内容**
- 新增 `src/content/topics/*.md` 11 个
- 新增 `src/content/posts/*.md` 21 个；`dns-shezhi` 标题缩短 4 个字以满足长度上限

## 6. 没有做的事

- 没有部署，没有运行 `npm run indexnow`，没有改动域名与任何推广链接。
- 没有删除或改名任何已存在的 URL，因此没有设置 301。
- 没有安装新的第三方框架或依赖。
- 没有添加指向站长其他站点的互链。
- 没有使用任何品牌 Logo 图片（未提供）。
- 没有新增任何未经验证的优惠信息。

## 7. 2026-12-17 追加：Logo 与界面收敛

- 新增 `scripts/make-brand.mjs`，生成 `favicon.svg` `favicon.ico` `apple-touch-icon.png` `icon-192.png` `icon-512.png` `logo-mark.svg` `logo.svg` `logo.png` `logo-dark.png` `site.webmanifest`。
- 页头、页脚、分享图改用新图形；`<head>` 增加 ico、apple-touch-icon、manifest。
- 配色收敛：橙色只用于主按钮、Logo 与推荐名次标签，其余强调色统一为科技蓝；导航当前项改为浅蓝底；页头改白底；首屏去掉暖色光晕并减弱星点。
- 首页推荐区由前 6 家改为全部 21 家卡片。

## 8. 2026-12-17 追加：站长提供的 Logo 与紫色配色

- 第 7 节的自绘 Logo 已弃用。站长提供的 Logo 原图保存为 `source/logo-original.webp`；`scripts/make-brand.mjs` 改为从原图裁切生成 `logo-mark.png` `favicon.ico` `favicon-32.png` `icon-192.png` `icon-512.png` `apple-touch-icon.png` `logo.png` `logo-dark.png` `og.png`，并删除旧的 svg 图形与 `make-og.mjs`。
- 强调色由蓝 / 橙改为 Logo 的紫色系：链接与小标题 `#6d47e8`，主按钮与推荐名次标签为青到紫的渐变，深色区块改为深靛紫 `#150f33`，浅底改为淡紫灰 `#f7f6fc`。
- 品牌卡片顶部与档案页加入站长桌面 LOGO 文件夹中的 29 张品牌图（`scripts/import-logos.mjs`）。
- 占位词“未收录”全站统一为“待更新”。
- **风险记录（WARNING）**：站长提供的 Logo 图形与 Shadowrocket 应用图标的样式相近。本站仍在每页页眉声明非官方，但以相近图形作为站标会增加被误认为官方、或被权利人投诉的可能。
