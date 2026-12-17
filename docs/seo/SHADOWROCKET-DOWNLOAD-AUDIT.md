# SHADOWROCKET-DOWNLOAD-AUDIT · 下载中心建设前后审计

日期：2026-12-17　范围：首页空白区域、下载中心、Apple ID 核对、教学学院、客户端知识中心

## 1. 建设前的状态

| 项目 | 建设前 | 问题 |
|---|---|---|
| 首页“关于本站”与“站长推荐”之间 | 两个模块各有 64px 上下留白，合计 128px；右侧目录比正文短约 230px | 读者反馈的空白区域，实测 1120px 宽度下成立 |
| 下载内容 | 只有 `/shadowrocket-xiazai/` 一个专题页 | 没有分设备说明；没有逐项核对的官方资料 |
| 教程内容 | 只有 `/xiaohuojian-jiaocheng/` 一个七步路线页 | 没有课程编号和上下节关系 |
| Mac 支持的说法 | 7 个文件写的是“只有 Apple 芯片的 Mac 可以安装 iPad 版” | 与 App Store 当前标注不符（见第 3 节） |
| 粗体渲染 | 55 个 Markdown 文件、372 处 `**文字。**后文` 原样输出星号 | CommonMark 对中文标点后的结束标记不识别，属于旧问题 |

## 2. 这次建设的内容

| 地址 | 类型 | 正文汉字 | 说明 |
|---|---|---|---|
| `/download/` | 下载中心 | 2067 | 正版身份核对资料、六张设备卡片、获取流程、不要这样获取 |
| `/download/iphone/` | 设备指南 | 1943 | LESSON 04 |
| `/download/ipad/` | 设备指南 | 1581 | 已购恢复、家人共享 |
| `/download/mac/` | 设备指南 | 1724 | LESSON 05；更正了旧说法 |
| `/download/windows/` | 设备指南 | 2210 | LESSON 06；无官方版本，无下载按钮 |
| `/download/android/` | 设备指南 | 2053 | LESSON 07；无官方版本，无下载按钮 |
| `/download/linux/` | 设备指南 | 1778 | 无官方版本，无下载按钮 |
| `/apple-id/` | 核对指南 | 2311 | LESSON 03；四项核对 |
| `/academy/` | 教学学院 | 1884 | 三阶段十二节课 |
| `/shadowrocket/` | 客户端知识中心 | 1688 | 客户端全貌与站内入口 |

合并掉的页面：`/shadowrocket-xiazai/` 并入 `/download/`，`/xiaohuojian-jiaocheng/` 并入 `/academy/`。站内 5 个文件的链接已改。站点尚未部署，旧地址没有被收录过，所以没有做跳转。

首页在“关于本站”和推荐模块之间新增三个模块：下载与正版购买说明（含六张设备卡片）、商店地区与 Apple ID 核对（四张卡片）、教学学院（十二节课精简卡片）。相邻模块的上下留白由 64px 降到约 42px。

## 3. 核对中发现并更正的事实

App Store 页面的适用设备里列有 Mac，系统要求标注为 macOS 10.15 或更高版本。站内原先“只有 Apple 芯片的 Mac 能装 iPad 版”的说法已在以下位置更正：

- `src/content/posts/ipad-mac-appletv.md`（10 处，含一条 FAQ）
- `src/content/posts/guanwang-zhenjia.md`（2 处）
- `src/content/posts/daili-gongxiang-diannao.md`、`xiaohuojian-he-clash.md`、`src/content/topics/iphone-xiaohuojian.md`、`src/pages/index.astro`（各 1 处）

本站没有在 Intel 芯片的 Mac 上实际安装验证，页面里写的是“以 Mac App Store 的下载按钮是否可用为准”。

## 4. 安全边界的落实

| 要求 | 落实方式 | 检查 |
|---|---|---|
| 不提供安装文件 | 项目内没有任何 ipa、apk、exe、dmg、msi、deb、AppImage、pkg、mobileconfig 文件 | 文件扫描 0 个 |
| 不链接到安装包 | 审计新增 V4：全站 href 不得以上述扩展名结尾 | PASS，0 处 |
| 非官方系统不设下载按钮 | Windows、Android、Linux 卡片与页面只有“安装教程”入口 | 预览核对：三张卡片内 App Store 链接 0 个 |
| 不冒充官方 | 每页顶部非官方声明；下载中心与首页模块内再次写明 | 审计 V2 PASS，123/123 |
| 不收集 Apple 账户信息 | 全站没有任何表单字段要求填写账户、密码或验证码 | 新增页面内 input 元素为 0 |
| 不使用虚构截图 | 没有截图；步骤用文字和 HTML 流程条表示 | 新增页面 img 仅有页头 Logo |
| 不虚构学习数据 | 没有学员人数、评分、证书 | 学院页面写明 |

## 5. 外部链接

新增页面的外链只有三类：App Store 应用页面、开发者网站 shadowlaunch.com、Apple 官方支持文档。没有链接到任何第三方下载站，也没有为 Windows、Android、Linux 的具体客户端提供下载地址（页面只说明类型和核查方法）。

## 6. 没有做到的

- 没有真实设备上的安装验证和截图。
- 美国区以外的售价和上架状态没有逐区核对。
- Windows、Android、Linux 页面没有点名推荐具体客户端的下载地址，这是有意为之：本站无法为第三方软件的安全性背书。
