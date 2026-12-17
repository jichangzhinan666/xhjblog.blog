---
title: 小火箭 VLESS 与 REALITY 节点：公钥、Short ID 等字段说明
name: VLESS / REALITY
dataName: VLESS
scheme: vless://
oneLine: 资料库里出现最多的协议。REALITY 节点要公钥、Short ID、SNI 三样齐全，缺一个就会导入成功却超时。
description: 说明 Shadowrocket 里 VLESS 节点的字段：UUID、TLS、XTLS 流控、传输方式，以及 REALITY 所需的公钥、Short ID 和 SNI 分别对应链接里的哪个参数，节点导入后超时该查什么。
order: 2
updated: 2026-12-16
faq:
  - q: 小火箭支持 VLESS REALITY 吗？
    a: 支持。VLESS 节点的编辑页里有公钥和 Short ID 两个字段，就是给 REALITY 用的。通过订阅导入时这些字段会自动填入，前提是机场的订阅里带了相应参数。
  - q: REALITY 节点导入后全部超时怎么办？
    a: 先用节点链接解析器看链接里有没有 pbk（公钥）和 sni 两个参数。缺了就是订阅下发不完整，需要找客服。参数齐全的话，再按节点超时的通用顺序排查网络和测试方法。
  - q: VLESS 和 VMess 有什么区别？
    a: VLESS 是 VMess 的精简版，去掉了协议自身的加密和时间校验，把安全性交给外层的 TLS 或 REALITY。所以 VLESS 一定要搭配 TLS 或 REALITY 使用，单独的 VLESS 不加密。
  - q: 资料里只写了 VLESS，没写 REALITY，是哪一种？
    a: 资料库多数只记录到协议名这一层。具体是 VLESS + TLS 还是 VLESS + REALITY，要看实际下发的节点，把链接贴进解析器，看“安全层”一栏就知道。
---

## VLESS 和 REALITY 的关系

VLESS 是一种很薄的代理协议，只负责身份认证（用一个 UUID）和转发，本身不做加密。加密和伪装交给外面一层：

- **VLESS + TLS**：外层是标准 TLS，需要节点有自己的域名和证书。
- **VLESS + REALITY**：外层借用某个真实网站的 TLS 握手特征，不需要节点自己的证书，客户端凭一把公钥来确认连上的是真正的服务端。

资料库 34 家机场里，写明协议的有 20 家，其中 17 家列出了 VLESS，是出现最多的协议。有一家在协议后面注明了“配合 TLS / REALITY”。

## 小火箭里的字段

类型选 VLESS 后的主要字段如下。订阅导入时自动填写。

| 字段 | 链接里的参数 | 含义 |
|---|---|---|
| 地址、端口 | `@` 后面的部分 | 节点服务器 |
| UUID | `@` 前面的部分 | 你的身份标识 |
| TLS | `security=tls` 或 `reality` | 是否启用安全层 |
| XTLS | `flow` | 流控方式，常见值 `xtls-rprx-vision` |
| 公钥 | `pbk` | REALITY 服务端公钥 |
| Short ID | `sid` | REALITY 的短标识 |
| Peer 名称 | `sni` | TLS 握手时声明的域名 |
| 传输方式 | `type` | `tcp`、`ws`、`grpc` 等 |
| 路径、Host | `path`、`host` | WebSocket 或 gRPC 传输时使用 |

字段的中文叫法以 App 当前版本为准，对应关系不变。

## 一条 REALITY 链接长什么样

```
vless://UUID@example.com:443?encryption=none&security=reality&sni=www.example.org&fp=chrome&pbk=公钥&sid=短ID&type=tcp&flow=xtls-rprx-vision#节点名
```

逐段看：`security=reality` 声明用 REALITY；`sni` 是借用握手特征的那个网站域名，注意它和节点地址通常不是同一个；`pbk` 是公钥；`sid` 是 Short ID；`flow` 是流控；`fp` 是模拟的浏览器指纹。

## 导入成功却连不上，按这个顺序查

1. **公钥是否存在。**没有 `pbk`，客户端无法完成握手。这是最常见的缺失。
2. **SNI 是否存在且未被改动。**REALITY 的 SNI 必须是服务端配置的那个域名，手动改成节点地址反而会失败。
3. **Short ID。**部分服务端允许为空，但如果服务端配置了而订阅没带，同样连不上。
4. **流控与传输方式是否匹配。**`xtls-rprx-vision` 用于 TCP 传输；如果传输方式是 WebSocket 或 gRPC，流控一栏应为空。

前三项都属于机场下发的参数问题，自己改不了，把[解析器](/gongju/jiexi/)的提示发给客服最快。

## 手动添加时的注意点

机场只给单条链接时，复制链接后回到小火箭首页，通常会提示从剪贴板导入，直接确认即可，不必逐项手填。一定要手填的话，UUID、公钥这类长字符串务必整段复制，不要手打。
