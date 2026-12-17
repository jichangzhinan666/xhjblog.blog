---
title: 小火箭 VMess 节点：UUID、额外 ID 与传输方式字段说明
name: VMess
dataName: null
scheme: vmess://
oneLine: V2Ray 时代的主力协议。对手机时间敏感，系统时间偏差超过一分半钟就会连不上。
description: 说明 Shadowrocket 里 VMess 节点的字段：UUID、额外 ID、加密算法、传输方式与 TLS 的含义，vmess:// 链接的 JSON 结构，以及 VMess 特有的时间同步问题该怎么排查。
order: 5
updated: 2026-12-16
faq:
  - q: VMess 节点突然全部连不上，其他协议正常，是什么原因？
    a: 先检查手机的系统时间。VMess 的认证依赖时间戳，客户端和服务端的时间相差超过大约 90 秒就会认证失败。到系统设置里打开自动设置时间，通常就能恢复。
  - q: 额外 ID 应该填多少？
    a: 按机场给的填，订阅导入的不用动。现在通行的是 0，表示使用较新的 AEAD 认证方式。不为 0 的是旧式写法，新版服务端大多已经不再支持。
  - q: VMess 过时了吗？
    a: 它仍然可用，但新部署的节点更多选择 VLESS。本站资料库里写明协议的机场都没有列出 VMess，可以侧面说明这个趋势。如果你的机场只提供 VMess，正常使用没有问题。
---

## VMess 是什么

VMess 是 V2Ray 项目最初设计的协议。它用一个 UUID 做身份认证，协议内部自带加密，同时可以搭配多种传输方式，比如直接走 TCP、包在 WebSocket 里、或者走 gRPC，外面还可以再套一层 TLS。

灵活的代价是字段多。一条 VMess 节点涉及的参数比 Shadowsocks 和 Trojan 都多，手动填写容易出错。

本站资料库 34 家机场中，写明协议的都没有列出 VMess。这一页主要供手头恰好有 VMess 节点的读者对照。

## 小火箭里的字段

| 字段 | JSON 里的键 | 含义 |
|---|---|---|
| 地址、端口 | `add`、`port` | 节点服务器 |
| UUID | `id` | 身份标识 |
| 额外 ID | `aid` | 通行值为 0 |
| 算法 | `scy` | 协议内加密方式，常见 `auto` |
| 传输方式 | `net` | `tcp`、`ws`、`grpc`、`h2` 等 |
| Host | `host` | WebSocket 等传输的伪装域名 |
| 路径 | `path` | WebSocket 路径或 gRPC 服务名 |
| TLS | `tls` | 是否套 TLS |
| Peer 名称 | `sni` | TLS 握手声明的域名 |

## vmess:// 链接的结构

和其他协议不同，VMess 链接最通行的写法是把一段 JSON 做 Base64 编码：

```
vmess://eyJ2IjoiMiIsInBzIjoi6IqC54K55ZCNIiwiYWRkIjoiZXhhbXBsZS5jb20iLCJwb3J0IjoiNDQzIiwiaWQiOiJVVUlEIiwiYWlkIjoiMCIsIm5ldCI6IndzIiwidGxzIjoidGxzIn0
```

解码之后是这样的内容：

```json
{"v":"2","ps":"节点名","add":"example.com","port":"443","id":"UUID","aid":"0","net":"ws","tls":"tls"}
```

小火箭还有一种自有的 VMess 写法，参数放在问号后面，只有小火箭自己导出的链接才会是这种格式。两种写法[节点链接解析器](/gongju/jiexi/)都能拆开。

## VMess 特有的问题：时间

VMess 在认证时会用到当前时间，客户端和服务端的时间差必须在约 90 秒以内。手机时间不准的常见原因有：手动改过时间或时区、长时间没有联网同步、越狱或改机软件干预。

排查方法很简单：打开系统设置里的日期与时间，确认“自动设置”是开着的。

## 其他常见出错点

- **传输方式和路径不匹配。**WebSocket 传输需要正确的路径，路径错了服务端会直接拒绝。
- **TLS 开关与服务端不一致。**服务端启用了 TLS 而客户端没开，或者反过来。
- **Host 与 Peer 名称填反。**前者是 HTTP 层的域名，后者是 TLS 层的域名，套 CDN 的节点两者通常相同。
