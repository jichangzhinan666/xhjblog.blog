---
title: 小火箭 TUIC 节点：UUID、拥塞控制与 ALPN 字段说明
name: TUIC
dataName: null
scheme: tuic://
oneLine: 另一种基于 QUIC 的协议，同样走 UDP。认证需要 UUID 和密码两项，排查思路和 Hysteria2 一致。
description: 说明 Shadowrocket 里 TUIC 节点的字段：UUID 与密码、拥塞控制算法、ALPN、UDP 中继模式分别是什么意思，tuic:// 链接怎么读，以及它和 Hysteria2 在使用上的相同点与区别。
order: 6
updated: 2026-12-16
faq:
  - q: 小火箭支持 TUIC 吗？
    a: 支持，节点类型列表里有 TUIC。目前通行的是 TUIC v5，认证需要 UUID 和密码两项。
  - q: TUIC 和 Hysteria2 应该选哪个？
    a: 两者都基于 QUIC，使用上的限制相同：都走 UDP，都会受到网络限制 UDP 的影响。差别主要在拥塞控制策略，实际表现因线路而异。机场提供哪种就用哪种，都提供的话各试一下。
  - q: TUIC 节点超时怎么办？
    a: 和 Hysteria2 的排查顺序一样：先换网络确认是不是 UDP 被限制，再换同一机场的 TCP 类协议节点对比，最后核对链接里的 UUID 和密码是否齐全。
---

## TUIC 是什么

TUIC 也是建立在 QUIC 上的代理协议。和 Hysteria2 相比，它更贴近标准 QUIC 的行为，拥塞控制可以在几种常见算法里选择，并且对 UDP 流量的转发做了专门设计。

它和 Hysteria2 共享同一个前提：走 UDP。所以凡是 Hysteria2 会遇到的网络限制问题，TUIC 同样会遇到。

本站资料库里没有机场列出 TUIC。这一页供手头有 TUIC 节点的读者对照字段。

## 小火箭里的字段

| 字段 | 链接里的参数 | 含义 |
|---|---|---|
| 地址、端口 | `@` 后面的部分 | 节点服务器 |
| UUID | `@` 前、冒号之前 | 身份标识 |
| 密码 | `@` 前、冒号之后 | 认证密码 |
| 拥塞控制 | `congestion_control` | 常见值 `bbr`、`cubic` |
| ALPN | `alpn` | 通常为 `h3` |
| Peer 名称 | `sni` | TLS 握手声明的域名 |
| UDP 中继模式 | `udp_relay_mode` | `native` 或 `quic` |

字段名称以 App 当前版本为准。

## tuic:// 链接

```
tuic://UUID:密码@example.com:443?congestion_control=bbr&alpn=h3&sni=example.com#节点名
```

和其他协议不同的地方在于，`@` 前面有两段，用冒号隔开，前一段是 UUID，后一段是密码。只有一段的链接是不完整的，[节点链接解析器](/gongju/jiexi/)会提示缺少密码。

## 各参数不需要自己调

拥塞控制、ALPN、中继模式都要和服务端的配置对应，由机场通过订阅下发。自己改动只会导致连不上。了解它们是为了在节点不通时，能看出是哪一项缺失或明显不对。

## 排查顺序

TUIC 节点不通时，按[Hysteria2 的排查顺序](/xieyi/hysteria2/)来即可：换网络、换协议、换测试方法、核对参数。两者的原因分布几乎一样，绝大多数是当前网络对 UDP 的限制。
