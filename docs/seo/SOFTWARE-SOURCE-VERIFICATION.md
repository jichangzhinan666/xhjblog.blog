# SOFTWARE-SOURCE-VERIFICATION · 软件来源核查记录

核查日期：2026-12-17　核查人：建站过程中逐页读取，未使用第三方转述

数据文件：`src/data/academy.ts` 的 `APP` 与 `DEVICES`。页面上的官方信息全部取自这个文件，更新时只改这一处。

## 1. 核查的来源

| 来源 | 地址 | 用途 |
|---|---|---|
| App Store 应用页面（美国区） | https://apps.apple.com/us/app/shadowrocket/id932747118 | 名称、开发者、价格、版本、大小、适用设备、系统要求、家人共享 |
| 开发者网站 | https://shadowlaunch.com/ | 由 App Store 页面的“开发者网站”链接到达；确认平台范围 |
| Apple 支持文档 118283 | https://support.apple.com/zh-cn/118283 | 更改账户国家或地区的前提与等待期 |

## 2. 核查结果

| 项目 | 结果 | 依据 |
|---|---|---|
| 应用名称 | Shadowrocket | App Store |
| 开发者 | Shadow Launch Technology Limited | App Store |
| 应用 ID | 932747118 | App Store 地址 |
| 价格 | US$2.99，一次性付费 | App Store 美国区 |
| 核对时版本 | 2.2.93 | App Store |
| 大小 | 55.8 MB | App Store |
| 适用设备 | iPhone、iPad、Mac、Apple TV | App Store |
| 系统要求 | iOS 13.0、iPadOS 13.0、macOS 10.15、tvOS 17.0、visionOS 1.0 及以上 | App Store 兼容性信息 |
| 家人共享 | 支持，最多六名成员 | App Store |
| Windows 版 | 没有 | App Store 与开发者网站均未列出 |
| Android 版 | 没有 | 同上 |
| Linux 版 | 没有 | 同上 |
| 开发者网站是否提供安装包 | 没有，页面指向 App Store | shadowlaunch.com |

## 3. 各设备的结论与页面处理

| 设备 | 官方支持 | 页面上的入口 |
|---|---|---|
| iPhone | 是 | App Store 按钮 + 安装教程 |
| iPad | 是 | App Store 按钮 + 安装教程 |
| Mac | 是 | App Store 按钮 + 安装教程 |
| Apple TV | 是 | 下载中心表格内说明，链接到已有文章 |
| Windows | 否 | 仅安装教程，无下载按钮 |
| Android | 否 | 仅安装教程，无下载按钮 |
| Linux | 否 | 仅安装教程，无下载按钮 |

## 4. 没有核实的事项

- 美国区以外各地区的售价与上架状态。
- Intel 芯片 Mac 上的实际安装情况（页面依据的是 App Store 标注的 macOS 10.15 要求）。
- visionOS 上的实际使用情况，页面只写“页面列有系统要求”。
- 任何第三方 Windows、Android、Linux 客户端的安全性。本站没有为其中任何一个做过签名或校验值核对，所以页面不提供它们的下载地址。

## 5. 判定规则

1. 只有 App Store 页面和它链接到的开发者网站算官方来源。
2. 第三方网站自称官方、官网、官方下载的说法一律不采信。
3. 来源、安全性或分发权限有一项无法确认的，不给下载入口。
4. 数据有“核查日期”，超过 90 天应重新核对，方法见 `MAINTENANCE.md`。

## 6. 复核方法

打开第 1 节的三个地址，逐项对照 `src/data/academy.ts` 中的 `APP`。有变化时修改该文件的对应字段和 `checked` 日期，然后执行 `npm run verify`。
