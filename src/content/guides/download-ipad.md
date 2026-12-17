---
route: download/ipad
title: iPad 小火箭下载与安装｜已购恢复、家人共享与分屏
h1: iPad 小火箭下载与安装教程
description: iPad 安装 Shadowrocket 的说明：在 iPhone 上买过之后怎样在 iPad 上免费恢复下载、家人共享是否可用、Wi-Fi 版与蜂窝版的差别、分屏使用时的注意点，以及订阅需要在 iPad 上重新添加的原因。
crumbs:
  - { name: 下载中心, href: /download/ }
  - { name: iPad, href: /download/ipad/ }
lead: 多数人是先在 iPhone 上买了小火箭，再想装到 iPad 上。这种情况不用再买一次，要处理的是账户和订阅两件事。
device: ipad
updated: 2026-12-17
sources:
  - { label: App Store：Shadowrocket 应用页面, href: "https://apps.apple.com/us/app/shadowrocket/id932747118" }
  - { label: 开发者网站：shadowlaunch.com, href: "https://shadowlaunch.com/" }
related:
  - { href: /download/iphone/, label: iPhone 安装教程 }
  - { href: /blog/ipad-mac-appletv/, label: iPad、Mac 与 Apple TV 上怎么用 }
  - { href: /blog/duo-shebei-gongyong/, label: 一个订阅几台设备一起用 }
  - { href: /apple-id/, label: 商店地区与 Apple ID 核对 }
faq:
  - q: iPhone 上买过小火箭，iPad 还要再买吗？
    a: 不用。在 iPad 的 App Store 里登录购买时用的那个 Apple 账户，应用页面的按钮会显示为云朵图标，点一下就能下载，不会再次扣费。前提是两台设备用的是同一个账户。
  - q: iPad 上的小火箭和 iPhone 上的功能一样吗？
    a: 是同一个应用，功能和设置项一致，只是界面按更大的屏幕排布。节点、订阅和配置不会自动出现在 iPad 上，需要重新添加订阅。
  - q: 家人的 iPad 可以用我买的小火箭吗？
    a: App Store 页面注明这款应用支持家人共享，最多六名家庭成员。前提是你们已经组成了家人共享群组，并且群组的设置允许共享购买项目。具体以 App Store 页面和系统里的家人共享设置为准。
  - q: iPad 没有插卡，只用 Wi-Fi 能用小火箭吗？
    a: 可以。小火箭接管的是设备的网络流量，Wi-Fi 和蜂窝数据都一样。只有 Wi-Fi 的 iPad 离开无线网络就没有网络可用，这与小火箭无关。
---

## iPad 上的两种情况

**以前没买过**。流程和 iPhone 完全一样：核对商店地区、在 App Store 里核对开发者、购买下载。可以直接按[iPhone 安装教程](/download/iphone/)操作，这里不重复。

**已经在 iPhone 上买过**。这是更常见的情况，下面主要讲它。

## 已购应用怎么恢复到 iPad

<ol class="flow"><li>登录同一账户</li><li>找到已购项目</li><li>点云朵下载</li><li>重新添加订阅</li></ol>

1. 在 iPad 上打开 App Store，点右上角头像，确认登录的是当初购买小火箭的那个 Apple 账户。
2. 搜索 Shadowrocket，或者在头像页面的已购项目里找到它。
3. 按钮显示为云朵图标，点它下载。

如果按钮显示的是价格，说明当前账户没有购买记录。先别点购买，回头检查是不是登录了另一个账户。账户与购买记录的核对方法见[商店地区与 Apple ID 核对](/apple-id/)。

系统要求方面，App Store 页面标注 iPad 需要 iPadOS 13.0 或更高版本。

## 订阅和配置不会自动过来

应用装好了，节点列表是空的。iPhone 上的订阅、节点和自己改过的规则，不会自动出现在 iPad 上。

- **订阅**：在 iPad 上重新添加一次同一条订阅链接。步骤见[怎么导入订阅链接](/blog/daoru-dingyue/)。
- **配置文件**：自己写过规则的话，可以存到 iCloud 再在 iPad 上取用，入口以 App 当前版本为准。只用默认配置就不需要处理。

同一条订阅能不能在两台设备上同时用，取决于机场的设备数限制。资料库里多数机场写的是不限同时在线设备数，个别按套餐限制台数，见[一个订阅几台设备一起用](/blog/duo-shebei-gongyong/)。两台设备共用同一份流量。

## iPad 上使用时的几点不同

**分屏与多窗口**。小火箭接管的是整台设备的网络，不管前台开着几个应用，规则对它们同样生效。不需要把小火箭留在屏幕上。

**Wi-Fi 版与蜂窝版**。两者在小火箭里没有区别。蜂窝版在切换 Wi-Fi 和蜂窝数据时，隧道需要重新建立，偶尔要手动把开关关掉再打开。

**长时间放置**。iPad 常常几天不碰。系统可能在后台回收网络扩展，再次使用时看一眼状态栏有没有 VPN 图标。

**和其他 VPN 类应用**。iPadOS 同一时间也只有一个 VPN 配置在工作。iPad 上如果装了学校或公司的管理配置、其他代理应用，它们会互相顶替。

## 首次启动的授权

和 iPhone 相同：添加节点后第一次打开开关，系统请求添加 VPN 配置，允许并验证密码即可。这个授权是按设备的，iPhone 上允许过，iPad 上还要再允许一次。

## 安装失败时先查什么

- 按钮显示价格而不是云朵：账户不是购买时的那个。
- 搜不到应用：当前账户的商店地区没有上架。
- 提示系统版本不够：升级 iPadOS，或者设备已不支持所需版本。
- 家人共享下看不到：群组没有开启购买项目共享，或者购买者隐藏了这笔购买。

其余问题与 iPhone 相同，排查入口见[故障排查](/guzhang/)。
