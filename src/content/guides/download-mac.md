---
route: download/mac
title: Mac 小火箭下载与安装｜苹果电脑版 Shadowrocket 指南
h1: Mac 小火箭下载与安装：苹果电脑版 Shadowrocket
description: 在 Mac 上安装 Shadowrocket 的说明：Mac App Store 的获取方式与系统要求、首次启动时的网络扩展与 VPN 配置授权、菜单栏使用方式、与其他代理软件并存时的冲突，以及和 iPhone 上不一样的地方。
crumbs:
  - { name: 下载中心, href: /download/ }
  - { name: Mac, href: /download/mac/ }
lead: Mac 上的 Shadowrocket 同样只来自 App Store，没有可以单独下载的安装包。它和手机上的版本是同一个应用，但 macOS 的授权方式和使用习惯有些不同。
device: mac
updated: 2026-12-17
sources:
  - { label: App Store：Shadowrocket 应用页面, href: "https://apps.apple.com/us/app/shadowrocket/id932747118" }
  - { label: 开发者网站：shadowlaunch.com, href: "https://shadowlaunch.com/" }
related:
  - { href: /blog/ipad-mac-appletv/, label: iPad、Mac 与 Apple TV 上怎么用 }
  - { href: /blog/xiaohuojian-he-clash/, label: 小火箭与 Clash 的区别 }
  - { href: /apple-id/, label: 商店地区与 Apple ID 核对 }
  - { href: /blog/daoru-dingyue/, label: 怎么导入订阅链接 }
faq:
  - q: Mac 可以用小火箭吗？
    a: 可以。核对当日，App Store 的 Shadowrocket 页面在适用设备里列有 Mac，并标注需要 macOS 10.15 或更高版本。获取渠道是 Mac App Store，没有独立的 dmg 或 pkg 安装包。
  - q: 有没有 Shadowrocket 的 dmg 安装包？
    a: 没有官方的 dmg 或 pkg 安装包。网上以此为名的文件来源无法确认，不要安装。Mac 上的正版只能通过 Mac App Store 获取。
  - q: iPhone 上买过，Mac 上要再买吗？
    a: 用购买时的同一个 Apple 账户登录 Mac App Store，查看应用页面的按钮。显示为下载图标就不需要再买。是否包含在同一次购买里，以你看到的页面为准。
  - q: Mac 上装了 Clash，还能装小火箭吗？
    a: 可以同时安装，但不建议同时开启。两个代理软件都会尝试接管系统的网络，同时运行容易互相干扰。用其中一个的时候，把另一个完全退出。
---

## Mac 上的支持状态

2026-12-17 核对美国区 App Store 的 Shadowrocket 页面，适用设备一栏列有 iPhone、iPad、Mac 和 Apple TV，Mac 的系统要求标注为 macOS 10.15 或更高版本。

本站早先的文章里写过“只有 Apple 芯片的 Mac 可以安装它的 iPad 版”。按这次核对到的页面信息，这个说法已经过时，现在以 App Store 页面标注的系统要求为准。至于你的 Mac 能不能装，最可靠的判断方式是在 Mac App Store 里打开应用页面，看下载按钮是否可用。

查看自己的系统版本：点屏幕左上角的苹果菜单 → 关于本机。

## 从 Mac App Store 获取

<ol class="flow"><li>登录账户</li><li>搜索并核对开发者</li><li>下载</li><li>允许系统授权</li><li>添加订阅</li></ol>

1. 打开 Mac 上的 App Store，点左下角的账户，确认登录的是用于购买的 Apple 账户。
2. 搜索 Shadowrocket，进入应用页面，核对开发者为 Shadow Launch Technology Limited。
3. 点获取或下载按钮。以前用同一账户买过的，按钮会直接显示为下载。

搜不到的原因和手机上一样：账户的商店地区没有上架。Mac App Store 使用的账户可以和 iCloud 使用的账户不同，在 App Store 的账户菜单里单独登录即可。

## 首次启动时的系统授权

macOS 对接管网络的应用管得比 iOS 更细，第一次连接时可能依次遇到：

- **添加 VPN 配置的请求**。和 iPhone 上一样，允许。
- **网络扩展或系统扩展的提示**。系统设置里可能要求你确认允许这个应用的扩展运行。
- **登录密码验证**。

具体弹出哪些提示、在系统设置的哪个面板里确认，随 macOS 版本不同而不同，按屏幕上的说明操作。授权完成后，菜单栏会出现 VPN 状态。

## 和 iPhone 上不一样的地方

**菜单栏**。核对当日，App Store 上的版本更新说明里提到为 macOS 增加了在菜单栏启动的选项。也就是说 Mac 上可以不保留主窗口，从菜单栏开关和切换。具体样式以你安装的版本为准。

**终端和开发工具**。命令行程序不一定会走系统的代理设置。浏览器能访问而终端里的工具不行，通常是这个原因，需要在小火箭里使用能接管全部流量的隧道方式，或者给终端单独设置代理环境变量。

**其他代理软件**。Mac 上很多人已经装了 Clash 系列的客户端。两者不要同时开，详见[小火箭与 Clash 的区别](/blog/xiaohuojian-he-clash/)。

**睡眠与唤醒**。合盖再打开之后，连接有时需要几秒恢复。长时间没有恢复，手动关开一次。

## 添加订阅并验证

Mac 上需要重新添加订阅，iPhone 上的节点不会自动同步过来：

1. 复制订阅链接。
2. 在小火箭里新建，类型选 Subscribe，粘贴并保存。
3. 做一次延迟测试，选一个节点连接。
4. 用浏览器打开一个需要代理的网站验证。

导入方式的细节见[怎么导入订阅链接](/blog/daoru-dingyue/)。

## 常见的安装与连接问题

| 现象 | 先查什么 |
|---|---|
| Mac App Store 搜不到 | App Store 登录账户的商店地区 |
| 按钮是灰的或提示不兼容 | 系统版本是否达到页面标注的要求 |
| 打开开关没反应 | 系统设置里是否还有未确认的扩展或 VPN 授权 |
| 浏览器正常，终端不通 | 终端程序没有走代理 |
| 连上后很快断开 | 是否有另一个代理或 VPN 软件在运行 |

更多症状见[故障排查](/guzhang/)。
