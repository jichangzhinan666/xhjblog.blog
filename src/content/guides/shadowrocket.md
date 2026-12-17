---
route: shadowrocket
title: Shadowrocket 小火箭｜客户端功能、正版下载与使用教程
h1: Shadowrocket 小火箭客户端知识中心
description: Shadowrocket（小火箭）是什么样的客户端：它的功能、支持的设备与系统要求、正版获取渠道、和机场服务的区别、客户端费用与订阅费用的区别，以及从下载、安装到配置、排障的全部教程入口。第三方整理，非官方网站。
crumbs:
  - { name: Shadowrocket 小火箭, href: /shadowrocket/ }
lead: 这一页是站内所有客户端知识的总入口。先用几分钟弄清 Shadowrocket 是什么、能做什么、从哪里来，再按需要进入下载、教程或排障。
updated: 2026-12-17
sources:
  - { label: App Store：Shadowrocket 应用页面, href: "https://apps.apple.com/us/app/shadowrocket/id932747118" }
  - { label: 开发者网站：shadowlaunch.com, href: "https://shadowlaunch.com/" }
related:
  - { href: /download/, label: Shadowrocket 下载中心 }
  - { href: /academy/, label: 小火箭教学学院 }
  - { href: /apple-id/, label: 商店地区与 Apple ID 核对 }
  - { href: /blog/shadowrocket-shi-shenme/, label: 小火箭是什么（详解） }
faq:
  - q: Shadowrocket 和小火箭是同一个东西吗？
    a: 是。Shadowrocket 是应用的正式名称，小火箭是中文用户根据它的火箭图标起的俗称。需要注意的是，网上一些叫小火箭加速器、小火箭 VPN 的服务是借用这个名字的第三方产品，与这款应用无关。
  - q: Shadowrocket 是谁开发的？
    a: App Store 页面显示的开发者是 Shadow Launch Technology Limited，开发者网站是 shadowlaunch.com。本站是第三方资讯站，与开发者没有任何关系。
  - q: Shadowrocket 能在哪些设备上用？
    a: 核对当日 App Store 页面列出的适用设备是 iPhone、iPad、Mac 和 Apple TV。没有 Windows、Android 和 Linux 版本，这些系统需要使用其他代理客户端。
  - q: 用 Shadowrocket 需要花哪些钱？
    a: 两笔。一笔是在 App Store 购买应用，一次性付费；另一笔是机场套餐，按月、按年或按流量付费，用来获得节点。两笔钱付给不同的对象，互不包含。
---

## Shadowrocket 是什么

Shadowrocket 是一款基于规则的网络代理客户端，中文用户叫它小火箭。App Store 对它的描述是面向 iPhone 和 iPad 的规则代理工具。

它做的事情可以概括成一句话：读取你提供的节点，按规则决定每个网络连接走代理还是直连。

它不做的事情同样重要：**不提供任何服务器或节点**。装好之后列表是空的，节点要从机场订阅或自建服务器得来。它不是 VPN 服务，也不是加速器。更完整的解释见[小火箭是什么](/blog/shadowrocket-shi-shenme/)和[小火箭 VPN 是什么](/xiaohuojian-vpn/)。

## 主要功能

下面是 App Store 应用介绍中列出的功能，按用途归了类：

| 用途 | 功能 |
|---|---|
| 接管流量 | 把设备上各应用的 HTTP、HTTPS、TCP 流量转给代理服务器，蜂窝网络下同样可用 |
| 分流规则 | 按域名、域名后缀、关键词、IP 段、IP 归属地写规则；可从网址或 iCloud 云盘导入规则文件 |
| 记录与统计 | 记录 HTTP、HTTPS、DNS 请求；统计 Wi-Fi、蜂窝、直连、代理各自的流量和速度 |
| DNS | 本地 DNS 映射；支持 DNS over HTTPS、DNS over TLS、DNS over QUIC |
| 进阶 | URL 重写、脚本过滤、多级代理、HTTPS 解密、按域名或 User-Agent 拦截 |
| 网络 | 支持 IPv6 |

支持的代理协议和每种节点类型的字段，见[协议手册](/xieyi/)。其中 HTTPS 解密需要安装并信任证书，普通使用不需要开启，也不建议按陌生教程去开。

## 支持的设备与系统

| 设备 | 支持状态 | 系统要求 | 安装指南 |
|---|---|---|---|
| iPhone | 官方支持 | iOS 13.0 或更高 | [iPhone 安装](/download/iphone/) |
| iPad | 官方支持 | iPadOS 13.0 或更高 | [iPad 安装](/download/ipad/) |
| Mac | 官方支持 | macOS 10.15 或更高 | [Mac 安装](/download/mac/) |
| Apple TV | 官方支持 | tvOS 17.0 或更高 | [多设备说明](/blog/ipad-mac-appletv/) |
| Windows | 无官方版本 | 不适用 | [Windows 客户端指南](/download/windows/) |
| Android | 无官方版本 | 不适用 | [Android 客户端指南](/download/android/) |
| Linux | 无官方版本 | 不适用 | [Linux 客户端指南](/download/linux/) |

以上为 2026-12-17 核对美国区 App Store 页面与开发者网站的结果，之后可能变化。

## 正版从哪里来

只有一个渠道：Apple 的 App Store。核对三项就能确认是不是正版：应用名称 Shadowrocket、开发者 Shadow Launch Technology Limited、应用 ID 932747118。

中国大陆区的 App Store 没有上架，需要使用其他地区的 Apple 账户。账户和地区怎么核对，见[商店地区与 Apple ID 核对](/apple-id/)；完整的获取说明见[下载中心](/download/)。

没有官方的安装包下载站，没有 Windows 版和安卓版。自称官网并提供这些内容的网站，辨别方法见[小火箭官网真假辨别](/blog/guanwang-zhenjia/)。

## 客户端和机场是两回事

| | Shadowrocket 客户端 | 机场服务 |
|---|---|---|
| 是什么 | 装在设备上的工具 | 提供节点的订阅服务 |
| 在哪买 | App Store | 机场官网 |
| 费用 | 一次性付费，核对当日美国区标价 US$2.99 | 按月、按年或按流量，需要续费 |
| 决定什么 | 规则、分流、操作方式 | 线路、流量、节点是否可用 |
| 出问题找谁 | 自己排查设置 | 机场客服 |

还有一个常被混淆的地方：**协议兼容不等于订阅拿得到**。小火箭支持某种协议，只说明它能连接这类节点；机场是否向你提供可用于小火箭的订阅，是机场的政策。本站资料库里的机场都需要购买后联系客服才能拿到订阅，逐家的记录在[订阅兼容性数据库](/jianrong/)。

## 跨设备使用的限制

- 应用的购买记录跟着 Apple 账户走。换设备、重装都要用购买时的账户。
- 节点、订阅和自己写的规则保存在各台设备本地，不会自动出现在另一台设备上，需要重新添加订阅。
- 同一份机场套餐能同时用在几台设备上，由机场的设备数限制决定。
- iPhone、iPad 上同一时间只有一个 VPN 配置在工作，其他 VPN 类应用会把它顶掉。

## 从这里去哪

**还没装**：[下载中心](/download/) → [Apple ID 核对](/apple-id/) → 对应设备的安装指南。

**装好了**：[教学学院](/academy/)按十二节课从导入订阅讲到选机场；只想尽快用上，直接看[怎么导入订阅链接](/blog/daoru-dingyue/)。

**出问题了**：[故障排查](/guzhang/)按症状给出第一步该查什么。

**要选机场**：[小火箭机场品牌库](/jichang/)和[小火箭机场怎么选](/blog/xiaohuojian-jichang-zenme-xuan/)。

## 关于本页

本站是第三方资讯与教学站，不代表 Shadowrocket 的开发团队，不是它的官方网站、客服或下载平台，也不提供应用安装文件。
