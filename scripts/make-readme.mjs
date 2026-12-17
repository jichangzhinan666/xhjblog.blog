// 由资料库生成仓库首页的 README.md：小火箭下载安装教学 + 34 家机场核心信息。
// 用法：node scripts/make-readme.mjs（或 npm run readme）。资料库或下载信息更新后重新运行。
// 机场字段全部取自 src/data/brands.json，缺失的写“待更新”，不在这里手工补。
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (p) => readFileSync(join(root, p), 'utf8');
const SITE = 'https://xhjblog.blog';
const db = JSON.parse(read('src/data/brands.json'));
const academy = read('src/data/academy.ts');
const tests = read('src/data/tests.ts');

const pick = (k) => { const m = academy.match(new RegExp(`${k}: '([^']+)'`)); if (!m) throw new Error(`academy.ts 缺少 ${k}`); return m[1]; };
const APP = { developer: pick('developer'), appId: pick('appId'), store: pick('store'), checked: pick('checked'), usPrice: pick('usPrice'), version: pick('version'), size: pick('size'), ios: pick('ios'), ipados: pick('ipados'), macos: pick('macos'), tvos: pick('tvos') };
const LESSONS = [...academy.matchAll(/no: (\d+), stage: (\d), title: '([^']+)', href: '([^']+)'/g)].map((m) => ({ no: +m[1], stage: +m[2], title: m[3], href: m[4] }));
const TESTED = [...tests.matchAll(/slug: '([a-z0-9]+)', brand: '([^']+)',\s+window: '([^']+)'/g)].map((m) => ({ slug: m[1], brand: m[2], window: m[3] }));

const or = (v) => (v == null || v === '' || (Array.isArray(v) && v.length === 0) ? '待更新' : Array.isArray(v) ? v.join('、') : String(v));
const cell = (v) => or(v).replace(/\|/g, '｜').replace(/\s*\n\s*/g, ' ');
const yuan = (n) => `¥${n}`;
const entry = (b) => (b.entry ? `${yuan(b.entry.monthly)}/月 · ${b.entry.gbPerMonth} GB` : '待更新');
const coupon = (b) => (b.coupon?.code ? `\`${b.coupon.code}\`${b.coupon.discount ? `（${b.coupon.discount}）` : ''}` : '待更新');
const aff = (b) => `[前往官网](${b.aff})`;
const page = (b) => `${SITE}/jichang/${b.slug}/`;

const brands = [...db.brands].sort((a, b) => a.rank - b.rank);
const featured = brands.filter((b) => b.featured);
const others = brands.filter((b) => !b.featured);

const quickTable = (list) => [
  '| # | 机场 | 入门套餐 | 线路类型 | 协议 | 节点数 | 优惠码 | 官网（推广链接） | 完整档案 |',
  '|---|---|---|---|---|---|---|---|---|',
  ...list.map((b) => `| ${b.rank} | **${b.name}** | ${entry(b)} | ${cell(b.lineType)} | ${cell(b.protocols)} | ${cell(b.nodeTotal)} | ${coupon(b)} | ${aff(b)} | [档案](${page(b)}) |`),
].join('\n');

const block = (b) => {
  const t = TESTED.find((x) => x.slug === b.slug);
  const rows = [
    ['资料库记录的定位', b.positioning],
    ['入门套餐', b.entry ? `${b.entry.name}：${yuan(b.entry.monthly)}/月，每月 ${b.entry.gbPerMonth} GB` : null],
    ['最高流量档', b.maxGb ? `每月 ${b.maxGb} GB` : null],
    ['付款周期', b.cycles],
    ['节点地区', b.regions],
    ['线路类型', b.lineType],
    ['协议', b.protocols],
    ['倍率', b.multiplier],
    ['同时在线设备', b.devices],
    ['小火箭订阅怎么拿', b.subGet],
    ['优惠码', b.coupon?.code ? `\`${b.coupon.code}\`${b.coupon.discount ? `，${b.coupon.discount}` : ''}${b.coupon.applies ? `；适用：${b.coupon.applies}` : ''}${b.coupon.excludes ? `；不适用：${b.coupon.excludes}` : ''}` : null],
    ['试用', b.support?.trial],
    ['退款', b.support?.refund],
    ['支付方式', b.support?.pay],
    ['客服渠道', b.support?.channel],
  ];
  return [
    `### ${b.rank}. ${b.name}`,
    '',
    '| 项目 | 资料库记录 |',
    '|---|---|',
    ...rows.map(([k, v]) => `| ${k} | ${cell(v)} |`),
    '',
    `**${aff(b).replace('前往官网', `${b.name}官网（推广链接）`)}** · [${b.name}完整档案与套餐明细](${page(b)})${t ? ` · [${b.name}测速图解读（${t.window}）](${SITE}/ceshi/${b.slug}/)` : ''}`,
    '',
  ].join('\n');
};

const stageName = { 1: '基础入门', 2: '设备与配置', 3: '网络优化与选购' };
const lessons = [1, 2, 3].map((s) => `**${stageName[s]}**\n\n${LESSONS.filter((l) => l.stage === s).map((l) => `${l.no}. [${l.title}](${SITE}${l.href})`).join('\n')}`).join('\n\n');

const md = `# 小火箭博客 · Shadowrocket 小火箭下载安装教学与机场推荐

[xhjblog.blog](${SITE}/) 的源码仓库。这一页把站内最常用的两部分内容整理在一起：**Shadowrocket（小火箭）怎么从正规渠道下载和安装**，以及 **${brands.length} 家机场的核心资料**（套餐、线路、协议、小火箭订阅获取方式、优惠码与官网入口）。

> **阅读前请知道**
>
> - 本站是第三方资讯站，与 Shadowrocket 开发者和 App Store 没有隶属关系，不是官方网站，不提供安装包、Apple 账号或节点。
> - 机场官网链接是**推广链接**，通过它购买时站长可能获得佣金，这不会增加你的费用。
> - 机场的先后顺序是站长的主观推荐，不是测速名次，也不是评分。
> - 机场资料来自站长整理的资料库（原始资料日期 ${db.sourceDate}，${db.auditDate} 整理），不是逐家购买测试的结果。资料里没有的写“待更新”。价格、优惠和订阅规则以各家官网结算页为准。

## 目录

- [一、Shadowrocket 小火箭是什么](#一shadowrocket-小火箭是什么)
- [二、正版下载：只认 App Store](#二正版下载只认-app-store)
- [三、各设备能不能装](#三各设备能不能装)
- [四、iPhone 与 iPad 安装步骤](#四iphone-与-ipad-安装步骤)
- [五、导入订阅并验证连接](#五导入订阅并验证连接)
- [六、常见安装问题](#六常见安装问题)
- [七、十二节教学课程](#七十二节教学课程)
- [八、${brands.length} 家机场速览](#八${brands.length}-家机场速览)
- [九、站长推荐的 ${featured.length} 家机场](#九站长推荐的-${featured.length}-家机场)
- [十、其他收录的 ${others.length} 家机场](#十其他收录的-${others.length}-家机场)
- [十一、测速记录](#十一测速记录)
- [十二、选机场前先核对](#十二选机场前先核对)
- [关于这个仓库](#关于这个仓库)

## 一、Shadowrocket 小火箭是什么

Shadowrocket 是一款运行在苹果设备上的代理客户端，中文用户习惯叫它“小火箭”。它本身**不带任何节点**，也不是 VPN 服务：

- **小火箭**是客户端，在 App Store 一次性付费购买。
- **机场**是提供节点和订阅链接的服务商，按月或按年付费。

两者是两件事。装好小火箭之后节点列表是空的，需要把机场给的订阅链接导入进去才能使用。详见[认识 Shadowrocket 小火箭](${SITE}/blog/shadowrocket-shi-shenme/)和 [Shadowrocket 客户端知识中心](${SITE}/shadowrocket/)。

## 二、正版下载：只认 App Store

正版 Shadowrocket 只有一个获取渠道：苹果的 App Store。下载前核对三项，三项都对得上才是正版。

| 核对项 | 内容 |
|---|---|
| 应用名称 | Shadowrocket |
| 开发者（销售商） | ${APP.developer} |
| App Store 应用 ID | ${APP.appId} |
| 官方页面 | [apps.apple.com/us/app/shadowrocket/id${APP.appId}](${APP.store}) |
| 价格 | 一次性付费，美国区标价 ${APP.usPrice}，其他地区以当地 App Store 页面为准 |
| 版本与大小 | ${APP.version}，${APP.size} |
| 系统要求 | ${APP.ios}；${APP.ipados}；${APP.macos}；${APP.tvos} |

以上是 ${APP.checked} 在美国区 App Store 页面上核对的内容，版本和价格会变化。

**几条底线：**

- 小火箭没有在中国大陆区 App Store 上架，搜不到是账户的商店地区问题，不是应用下架了。核对方法见[商店地区与 Apple ID 核对](${SITE}/apple-id/)。
- 任何自称“小火箭官网下载”的网站、IPA 安装包、描述文件都不是正规渠道，本站不提供，也不建议使用。辨别方法见[小火箭官网是哪个](${SITE}/blog/guanwang-zhenjia/)。
- 不要使用别人共享的 Apple 账号下载，原因见[共享账号的风险](${SITE}/blog/gongxiang-zhanghao-fengxian/)。

完整说明见[下载中心](${SITE}/download/)。

## 三、各设备能不能装

| 设备 | 有没有 Shadowrocket | 怎么获取 | 教程 |
|---|---|---|---|
| iPhone | 有，官方支持（${APP.ios}） | App Store 购买下载 | [iPhone 安装教程](${SITE}/download/iphone/) |
| iPad | 有，官方支持（${APP.ipados}） | 与 iPhone 是同一次购买 | [iPad 安装教程](${SITE}/download/ipad/) |
| Mac | 有，官方支持（${APP.macos}） | Mac App Store 下载 | [Mac 安装指南](${SITE}/download/mac/) |
| Windows | **没有**官方版本 | 使用其他代理客户端或机场的官方客户端 | [Windows 客户端指南](${SITE}/download/windows/) |
| Android | **没有**官方版本 | 使用其他代理客户端或机场的官方客户端 | [Android 客户端指南](${SITE}/download/android/) |
| Linux | **没有**官方版本 | 使用开源代理客户端 | [Linux 客户端指南](${SITE}/download/linux/) |

网上名为“小火箭 Windows 版”“小火箭安卓版”的安装包都不是 Shadowrocket 开发者发布的，来源无法核实，不要安装。

## 四、iPhone 与 iPad 安装步骤

**安装前核对：**

1. **系统版本**：设置 → 通用 → 关于本机，需要 ${APP.ios}（iPad 为 ${APP.ipados}）。
2. **商店地区**：设置 → 点你的姓名 → 媒体与购买项目，查看账户的国家或地区。大陆区搜不到这款应用。

**购买与安装：**

1. 打开 App Store，搜索 Shadowrocket。
2. 点进应用页面，往下翻到“信息”一栏，确认开发者是 **${APP.developer}**。名字相近、图标相似的应用一直存在，开发者对不上的不是同一个软件。
3. 点价格按钮，用面容、指纹或密码确认购买。如果按钮是云朵图标，说明这个账户买过，可以直接重新下载，不会再次收费。
4. 下载完成后打开，节点列表是空的，这是正常状态。
5. 添加节点并第一次打开顶部开关时，系统会请求“添加 VPN 配置”，点允许并用锁屏密码或面容确认。授权只需要做一次。

Mac 的安装方式相同，在 Mac App Store 里搜索并核对开发者即可，详见 [Mac 安装指南](${SITE}/download/mac/)。

## 五、导入订阅并验证连接

1. 从机场拿到订阅链接并复制。本页收录的机场都需要购买套餐后联系客服开通或索取订阅，见下方各家的“小火箭订阅怎么拿”。
2. 在小火箭首页点右上角的加号，类型选 Subscribe，粘贴链接后保存。
3. 点“连通性测试”，节点后面出现毫秒数。
4. 选一个节点，打开开关，用浏览器打开一个平时需要代理才能访问的网站。

订阅链接等同于账号凭证，不要发给别人，也不要贴到公开的地方。完整说明见[怎么导入订阅链接](${SITE}/blog/daoru-dingyue/)和[订阅链接的安全](${SITE}/blog/dingyue-lianjie-anquan/)；节点全部超时先看[排障索引](${SITE}/guzhang/)。

## 六、常见安装问题

| 现象 | 常见原因 | 处理方向 |
|---|---|---|
| 搜索不到应用 | 账户所在地区没有上架 | 核对商店地区 |
| 提示此 App 在你所在的国家或地区不可用 | 同上，或点开的是其他地区的链接 | 用对应地区的账户登录 App Store |
| 无法完成购买 | 付款方式不适用于该地区，或余额不足 | 检查付款方式与余额 |
| 提示需要更新的系统版本 | 系统低于要求 | 升级系统 |
| 以前买过却显示价格 | 当前登录的不是购买时的账户 | 换回购买时的账户 |
| 下载一直转圈 | 网络问题或存储空间不足 | 换网络，清理空间 |

所有情况都不需要、也不应该去网站下载安装包或描述文件。

## 七、十二节教学课程

站内的[教学学院](${SITE}/academy/)把上面的内容拆成十二节，按顺序看即可：

${lessons}

## 八、${brands.length} 家机场速览

第 1 到 ${featured.length} 位是站长的推荐排序，第 ${featured.length + 1} 到 ${brands.length} 位是资料库里的其他收录，不分先后。“入门套餐”是各家最低一档的常规月付套餐。

${quickTable(brands)}

**关于小火箭订阅：** 这 ${brands.length} 家在资料库里的记录都是“支持导入小火箭等第三方客户端，但订阅链接需要购买后联系客服开通或索取”。本站没有对任何一家做过小火箭实际导入测试。各家是否按套餐限制订阅资格，资料里没有注明，下单前请向客服确认。逐家的依据见[订阅兼容性数据库](${SITE}/jianrong/)，价格横向对比见[机场价格表](${SITE}/jiage/)。

## 九、站长推荐的 ${featured.length} 家机场

以下每家的内容都取自资料库。“资料库记录的定位”是品牌资料里的说法，不是本站的测试结论。

${featured.map(block).join('\n')}
## 十、其他收录的 ${others.length} 家机场

这 ${others.length} 家不在站长的推荐排序里，资料同样来自资料库。

${others.map(block).join('\n')}
## 十一、测速记录

站长提供了 ${TESTED.length} 家机场的节点延迟测试图，站内逐张做了解读：

${TESTED.map((t) => `- [${t.brand}测速记录](${SITE}/ceshi/${t.slug}/)：北京时间 ${t.window}`).join('\n')}

这些图分别测于一天里不同的时段，只有延迟、没有下载速度，每家只有一次样本，测试方法与环境没有经过第三方独立核验，**不能用来给机场排名次**。读法见[机场测速图怎么看](${SITE}/blog/cesutu-zenme-kan/)和[测速记录总览](${SITE}/ceshi/)。

## 十二、选机场前先核对

1. **订阅资格**：你打算买的那一档套餐能不能拿到小火箭订阅，下单前问客服。
2. **协议**：资料里写的协议是不是小火箭支持的类型，见[协议手册](${SITE}/xieyi/)。
3. **先买最短周期**：用月付套餐在自己常用的时段（尤其是晚上八点到十一点）试几天，再决定要不要买长周期。
4. **看清规则**：流量是否每月重置、是否限制设备数、能否退款，各家不同，上面的表格里有资料库的记录。

更完整的思路见[小火箭机场怎么选](${SITE}/blog/xiaohuojian-jichang-zenme-xuan/)和[机场推荐总览](${SITE}/jichang/)。

---

## 关于这个仓库

Astro 7 静态站点，唯一的直接依赖是 \`astro\`。

\`\`\`
npm install
npm run dev       # 本地开发
npm run verify    # 构建 + 审计，产物在 dist/
npm run readme    # 由资料库重新生成本页
\`\`\`

部署：把 \`dist/\` 上传到任意静态托管，站点地址固定为 \`${SITE}\`（在 \`astro.config.mjs\`）。

\`\`\`
source/                     站长提供的原始资料（作者、品牌资料库），只读
scripts/import-brands.mjs   原始资料 -> src/data/brands.json
scripts/make-readme.mjs     资料库 -> README.md（本页）
scripts/audit.mjs           构建后审计
src/data/                   品牌资料、测速记录、下载与教学数据
src/content/                文章、协议手册、专题页、下载与设备指南（Markdown）
src/pages/                  页面模板
docs/、docs/seo/            策略、关键词、审计、变更记录与维护文档
\`\`\`

内容约束：前 ${featured.length} 位为站长指定的推荐排序，页面标明为主观推荐；不打分、不写未执行的测试；缺失字段写“待更新”；推广链接在页面披露并带 \`rel="sponsored nofollow"\`；全站声明非 Shadowrocket 官方；不提供任何安装包、描述文件或账号。

本页由 \`scripts/make-readme.mjs\` 生成，请不要直接手改。
`;

writeFileSync(join(root, 'README.md'), md, 'utf8');
console.log(`README.md 已生成：${md.length} 字符，${brands.length} 家机场（推荐 ${featured.length}，其他 ${others.length}），课程 ${LESSONS.length} 节，测速 ${TESTED.length} 家`);
