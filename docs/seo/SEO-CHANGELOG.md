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

## 9. 2026-12-17 追加：下载中心、Apple ID 核对与教学学院

### 首页

- 修掉“关于本站”和推荐模块之间的空白：两个模块的上下留白由 64px 降到约 42px，右侧目录补到 16 项。
- 在两者之间新增三个模块：`#download` Shadowrocket 下载与正版购买说明（含 `#zhengban` 身份核对框、`#devices` 六张设备卡片）、`#apple-id` 商店地区与 Apple ID 核对（四张卡片）、`#academy` 教学学院（十二节课）。
- 推荐模块 H2 改为“2027 小火箭机场推荐｜Shadowrocket 订阅兼容性与品牌选购”，上方加 21 家的快捷跳转，每张卡片有 `#b-{slug}` 锚点。
- 首页 Title、H1、描述没有改。

### 新增页面（10 个）

`/download/`、`/download/iphone/`、`/download/ipad/`、`/download/mac/`、`/download/windows/`、`/download/android/`、`/download/linux/`、`/apple-id/`、`/academy/`、`/shadowrocket/`。

### 合并的页面（2 个）

`/shadowrocket-xiazai/` → `/download/`，`/xiaohuojian-jiaocheng/` → `/academy/`。可索引页由 114 变为 122。

### 品牌卡片

新增三行：小火箭订阅（兼容性等级 + 订阅申请方式）、需联系客服、适用套餐；“最低实际订阅申请条件”沿用原有的“小火箭可用的最低套餐”一行，没有重复再列；底部新增相关课程与使用指南入口。资料库没有按套餐注明的字段显示“待更新”，没有填推测值。

### 导航

顶部导航改为：机场推荐、下载、教学学院、兼容性、价格、测速、协议、排障、博客。页脚“小火箭知识”一栏加入客户端知识中心、下载中心、Apple ID 核对、教学学院。

### 事实更正

Mac 支持的说法按 App Store 当前标注（macOS 10.15 或更高版本）更正，涉及 6 个文件 16 处，清单见 `SHADOWROCKET-DOWNLOAD-AUDIT.md`。

### 修复的旧问题

55 个 Markdown 文件里 372 处粗体因中文标点没有渲染，页面上直接显示星号。新增 `scripts/fix-bold.mjs` 修正，并在审计中加入 V3 防止再次出现。

### 新增与修改的文件

- 新增：`src/data/academy.ts`、`src/components/{DeviceCards,LessonCards,LessonHead,LessonFoot}.astro`、`src/pages/[...guide].astro`、`src/pages/download/index.astro`、`src/pages/academy/index.astro`、`src/content/guides/` 8 个文件、`scripts/fix-bold.mjs`、`docs/seo/` 3 份报告。
- 修改：`src/content.config.ts`（guides 集合）、`src/pages/index.astro`、`src/components/BrandCard.astro`、`src/layouts/Base.astro`、`src/lib/site.ts`、`src/styles/global.css`、`src/pages/sitemap.xml.ts`、`src/pages/blog/[slug].astro`、`src/pages/guzhang/index.astro`、`src/pages/xieyi/index.astro`、`scripts/audit.mjs`（V3、V4）。
- 删除：`src/content/topics/shadowrocket-xiazai.md`、`src/content/topics/xiaohuojian-jiaocheng.md`。

### 没有做的事

没有部署；没有提交 IndexNow；没有提供任何安装文件或第三方客户端下载地址；没有使用截图；没有使用 Course 结构化数据（原因见 `ACADEMY-CONTENT-PLAN.md`）。

## 10. 2026-12-17 追加：首页首屏标题、内容与 SEO 参数

只改了首页首屏和首页的 Title、描述；导航、背景、按钮样式、数据条、品牌卡片和其他模块没有动。

| 位置 | 修改前 | 修改后 |
|---|---|---|
| Title | 2027小火箭机场推荐｜Shadowrocket订阅、VPN与梯子选购指南 | 2026-2027 Shadowrocket 小火箭机场推荐｜下载、安装与订阅指南（41 字符） |
| Meta Description | 小火箭博客提供2027小火箭机场推荐、Shadowrocket订阅选购…… | 2026-2027 Shadowrocket 小火箭机场推荐与客户端知识指南，提供正版下载、设备安装、订阅配置……（100 字符，按指令原文） |
| 顶部标识 | 第三方资讯站 · 非 Shadowrocket 官方 | SHADOWROCKET · 小火箭知识百科与机场选购指南 |
| H1 | 2027 小火箭机场推荐 | 2026-2027 Shadowrocket 小火箭机场推荐（一个 H1，视觉上分两行） |
| 副标题 | Shadowrocket 订阅、VPN 梯子与优质节点选购指南 | Shadowrocket 订阅、安装、下载及 VPN 梯子与优质节点选购指南 |
| 宣传语 | 从客户端配置到机场服务，探索适合苹果设备的网络连接方案。 | 从正版客户端下载到机场订阅，探索更高效的网络连接体验。 |
| 首屏正文 | 无 | 两段，按指令原文 |
| 快捷标签 | 无 | 五个，分别指向 `/download/`、`/academy/`、`#tuijian`、`/shadowrocket-dingyue/`、`/xiaohuojian-vpn/` |
| 按钮一 | 探索小火箭机场 → `/jichang/` | 探索小火箭机场推荐 → `/jichang/` |
| 按钮二 | 查看小火箭使用指南 → `/academy/` | Shadowrocket 下载与安装 → `/download/` |
| 右侧卡片 | PRE-FLIGHT CHECK，三项提示，不可点击 | SHADOWROCKET · CONNECTION GUIDE，四项引导，分别链接 `/download/`、`/jianrong/`、`/xieyi/`、`/blog/xiaohuojian-jichang-zenme-xuan/` |
| 非官方说明 | 在首屏顶部标识里 | 移到首屏底部一行，并补上推广关系与排序性质；页面最顶部的通栏声明不变 |
| 分享图 og.png | 2027 小火箭机场推荐 | 2026-2027 / Shadowrocket 小火箭机场推荐 |

原右侧卡片里的三条资料（34 家都需购买后联系客服获取订阅、20 家写明协议及其余 14 家需确认、退路由官方客户端与付款周期决定）没有删除，移到首页“订阅兼容性的五个等级”模块下的“资料说明”框里，数字仍由资料库计算。

“小火箭机场推荐”标签指向首页自己的推荐模块 `#tuijian`，因为首页就是这个词的承接页；第一个按钮指向品牌库 `/jichang/`。

样式：H1 字号改为随宽度变化（桌面 2.5rem 封顶），Shadowrocket 与年份用蓝紫渐变字；窄屏下 H1 在“Shadowrocket”和“小火箭机场推荐”之间换行，不会断在词中间；480px 以下两个按钮各占一行。没有新增图片、字体或脚本。

修改的文件：`src/pages/index.astro`、`src/styles/global.css`、`scripts/make-brand.mjs`、`public/og.png`、`docs/seo/KEYWORD-MAP.md`。

## 11. 2026-12-17 追加：关键词争夺检查与第 1–4 项修复

检查报告见 `KEYWORD-CONFLICT-AUDIT.md`，新增脚本 `scripts/keyword-audit.mjs`。

| 页面 | 修改前的标题 | 修改后的标题 |
|---|---|---|
| `/zhuanti/` 六页 | 可收录 | noindex, follow；移出 sitemap |
| `/zhuanti/paizhang/` | 小火箭故障排查｜节点超时、连不上、订阅失败 | 小火箭排障文章合集｜节点超时、连不上、订阅失败 |
| `/shadowrocket/` | Shadowrocket 小火箭｜客户端功能、正版下载与使用教程 | Shadowrocket 客户端知识中心｜功能、适用设备与机场的区别 |
| `/blog/guanwang-zhenjia/` | 小火箭官网是哪个？假官网、电脑版与安卓版怎么辨别 | 小火箭官网是哪个？真假官网的常见特征与五条辨别方法 |
| `/blog/xiazai-he-meiqu-apple-id/` | 小火箭怎么下载：非国区 Apple ID 与正规购买流程 | 小火箭美区 ID 怎么准备：注册账号、礼品卡付款与购买流程 |
| `/iphone-xiaohuojian/` | 苹果手机小火箭怎么用｜iPhone安装、设置与省电 | 苹果手机小火箭怎么用｜iPhone（iOS）设置、授权与省电 |
| `/download/windows/` | Windows 网络代理客户端指南｜没有 Shadowrocket 版本怎么办 | 小火箭有 Windows 电脑版吗｜替代客户端与安装包来源核查 |
| `/download/android/` | Android 网络代理客户端指南｜安卓上的“小火箭”是什么 | 小火箭有安卓版吗｜Android 同名应用辨别与替代客户端 |
| `/download/mac/` | Mac Shadowrocket 安装指南｜App Store 获取与系统授权 | Mac 小火箭下载与安装｜苹果电脑版 Shadowrocket 指南 |
| `/jichang/{品牌}/` 34 页 | 某某小火箭怎么用｜订阅获取、协议与套餐资料 | 某某机场｜套餐价格、优惠码与小火箭订阅方式 |

三个设备页改的只是标题、H1 和描述开头，正文结论不变：Windows 和 Android 没有官方版本，页面不提供下载。

可索引页 122 → 116。修改的文件：`src/pages/zhuanti/[cat].astro`、`src/pages/sitemap.xml.ts`、`src/pages/jichang/[slug].astro`、`src/pages/ceshi/[slug].astro`、`src/pages/academy/index.astro`、`src/pages/index.astro`、`src/content/guides/` 4 个、`src/content/posts/` 6 个、`src/content/topics/iphone-xiaohuojian.md`。


## 12. 测速图换新版并补充读图解读（2026-12-17）

站长重新提供了五张延迟图（灵动云、暮光加速、飞V、隐形人、梯子云）。与旧图相比，数字和版式不变，标题栏和右下角多了制图方标注。

| 项目 | 处理 |
|---|---|
| 图片 | `public/ceshi/` 下五张 `*-yanchi-*.webp` 换为新版，文件名不变；宽度有 1 像素的变化，已同步到 `src/data/tests.ts` |
| 灵动云 Cloudflare 测速报告图 | 站长没有提供新版，沿用旧图（无制图方标注） |
| 测速页 `/ceshi/{slug}/` | 新增“这张图分几块，各看什么”（逐区块读法）和“图上的时段匹配与适合人群该怎么看”（哪些建议有数据支撑、哪些超出数据）两节 |
| 品牌档案页 `/jichang/{slug}/` | 五家的“测试记录”一节直接放入测速图，点击进入解读页 |
| 测速列表页 `/ceshi/` | 五张卡片加缩略图（`*-thumb.webp`，由 `scripts/make-test-thumbs.mjs` 生成） |
| 读数补充 | 灵动云、飞V 的新加坡读数（9–18 ms）低于大陆到新加坡的传播往返时间，页面注明它量到的更可能是入口或中转段 |

未做的事：没有新增任何测试数据；没有给图片上的网址加链接；图上的结论性用语（如连通率、适合 4K）没有照抄为本站结论。
