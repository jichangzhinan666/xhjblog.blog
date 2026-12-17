# CONTENT-PLAN · 原创内容规划

日期：2026-12-17

## 1. 现有文章审计

改造前 15 篇，覆盖入门 2、配置 3、排障 3、选购 4、安全 3。缺口：iOS 多设备与换机、DNS / 按需连接等配置细节、线路与性能概念、套餐计费与售后、订阅与隐私安全。

## 2. 本次新增 21 篇（现共 36 篇，全部已发布）

| 专题 | slug | 标题方向 | 独立意图 |
|---|---|---|---|
| 入门 | ipad-mac-appletv | iPad、Mac、Apple TV 上怎么用 | 多设备 |
| 入门 | beifen-huanji | 换手机或重装后怎么恢复 | 迁移 |
| 配置 | dns-shezhi | DNS 怎么设置 | DNS |
| 配置 | anxu-lianjie | 按需连接与自动重连 | 自动连接 / 断开 |
| 配置 | jiedian-erweima-fenxiang | 节点二维码与分享 | 扫码导入 |
| 配置 | daili-gongxiang-diannao | 给电脑共享代理 | 代理共享 |
| 排障 | rizhi-zenme-kan | 日志怎么看 | 用日志定位 |
| 排障 | wangsu-man-paicha | 网速慢怎么排查 | 慢 |
| 排障 | haodian-fare | 耗电、发热 | 耗电 |
| 选购 | yuefu-nianfu-liuliangbao | 月付、年付、流量包怎么算 | 计费 |
| 选购 | youhuima-zenme-yong | 优惠码怎么用 | 优惠码限制 |
| 选购 | tuikuan-shiyong-zhengce | 退款和试用政策 | 售后 |
| 选购 | duo-shebei-gongyong | 多设备共用 | 设备数 |
| 选购 | guanfang-kehuduan-haishi-xiaohuojian | 官方客户端还是小火箭 | 客户端选择 |
| 线路 | iepl-iplc-zhuanxian | IEPL 和 IPLC 专线 | 专线概念 |
| 线路 | zhongzhuan-zhilian-bgp | 中转、直连、BGP | 线路名词 |
| 线路 | yuansheng-ip-jiakuan | 原生 IP、家宽 IP | 出口属性 |
| 线路 | yanchi-ceshi-fangfa | 延迟测试三种方法 | 测速方法 |
| 线路 | liumeiti-ai-jiedian | 流媒体与 AI 工具为什么挑节点 | 出口与地区 |
| 安全 | dingyue-lianjie-anquan | 订阅链接的安全 | 泄露与重置 |
| 安全 | jichang-neng-kandao-shenme | 机场能看到什么 | 隐私边界 |

每篇正文约 1260–1610 个汉字，6–8 个二级标题，4 条 FAQ，4–7 个站内链接。新增专题分类“线路与性能”（`/zhuanti/xianlu/`）。

## 3. 写作与核查方式

- 21 篇由三个并行的写作代理按统一简报（`drafts/BRIEF.md`）撰写，主流程审核后并入。简报规定：不编造经历与测试、不编造数字、不排名、不承诺安全与匿名、不提供任何账号或节点、链接只能指向站内已存在的地址。
- 涉及机场的数字全部由 node 脚本从 `src/data/brands.json` 计算，写作代理在交稿报告里附了脚本输出。其间资料库的年付字段被修正过一次，数据类文章已按修正后的数据重算。
- 自动检查：frontmatter 由构建时的 schema 校验；全部草稿扫描了外链、禁用词（亲测、实测、最快、最稳、首选、绝对等）；`npm run audit` 检查内链、标题长度与重复。
- 人工抽查：通读了退款政策一篇的正文，其余以自动检查和交稿报告为准。**没有逐篇逐句人工校对（WARNING）。**

## 4. 需要站长或有设备的人复核的内容

1. **界面入口与开关名称。**按需连接、代理共享、日志、二维码、iCloud 相关的具体位置，文章统一写“以 App 当前版本为准”，没有在真机上核对。
2. **Apple TV 与家人共享。**是否与 iPhone 版同一次购买、是否支持家人共享，文章写的是“以 App Store 页面为准”。
3. **线路名词文章**提到 CN2、9929、CMI，只作为一般性名词出现，没有展开。
4. **数据类文章**（计费、优惠码、退款、设备数）里的家数是 2026-12-09 资料库的统计，资料库更新后需要重算。

## 5. 独立专题页（11 个，非文章）

`/xiaohuojian-vpn/`、`/xiaohuojian-tizi/`、`/shadowrocket-dingyue/`、`/pianyi-jichang/`、`/wending-jichang/`、`/zhuanxian-jichang/`、`/xiaohuojian-jiedian/`、`/daliuliang-jichang/`、`/iphone-xiaohuojian/`、`/shadowrocket-xiazai/`、`/xiaohuojian-jiaocheng/`。

正文各自撰写，其中 7 个在正文后附一张按不同口径从资料库生成的表格；连同附表，每页约 1100–2500 个汉字（`docs/audit-result.json`）。“稳定小火箭机场”一页因为没有可比的长期数据，写的是判断方法而不是名单。

## 6. 后续选题（未写，需要真实依据再动笔）

| 选题 | 需要的依据 |
|---|---|
| 各机场订阅格式与导入实录 | 站长实际在小火箭里导入并记录 |
| 晚高峰同条件多家对比 | 同一网络、同一时段、同一方法的测试 |
| 小火箭各版本更新说明 | 对照 App Store 更新日志 |
| 带截图的图文教程 | 站长自己拍摄的界面截图 |
| WireGuard、Snell 协议页 | 有读者需求时 |
| 按 Bing 实际查询补文章 | Webmaster Tools 的查询数据 |

没有依据之前，这些选题不发布。

## 7. 没有保留为草稿的内容

本次 21 篇全部通过检查并发布，没有因资料不足而搁置的草稿。`drafts/` 目录保存写作简报和交稿原件，已加入 `.gitignore`，不参与构建。
