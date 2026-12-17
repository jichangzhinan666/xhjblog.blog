# TECHNICAL_SEO_AUDIT · 技术 SEO 审计

执行日期：2026-12-16　审计对象：本地 `dist/` 构建产物与本地预览服务（未部署）

机器可读结果：`docs/audit-result.json`（由 `npm run audit` 生成，含每个页面的 title、H1、描述长度与正文字数）。

> 2026-12-17 更新：加入推荐排序与测速记录后重新运行，HTML 80 个、可索引 79 个、sitemap 79 条，22 项 PASS、1 项 WARNING、0 项 FAIL。站内现有 6 张图片，全部带 alt、宽高属性并延迟加载。V1 的命中增加到 5 处，均为“本次样本响应率 100%”这类如实引用或否定句。新增页面在 375px 视口下无横向溢出。下表为 2026-12-16 首次审计的记录。

## 1. 自动审计（scripts/audit.mjs）

最后一次运行：22 项 PASS，1 项 WARNING，0 项 FAIL；HTML 73 个，其中可索引 72 个。

| ID | 检查项 | 方法 | 结果 | 状态 |
|---|---|---|---|---|
| T1 | Title 存在且唯一 | 解析每个 HTML 的 `<title>` | 缺失 0，重复 0 | PASS |
| T2 | Title 长度 10–48 字符 | 同上 | 超出 0 | PASS |
| D1 | Meta description 存在且唯一 | 解析 meta | 缺失 0，重复 0 | PASS |
| D2 | Description 长度 50–160 | 同上 | 超出 0 | PASS |
| H1 | 每页恰好一个 H1 且不重复 | 正则统计 `<h1>` | 异常 0，重复 0 | PASS |
| C1 | Canonical 为自身绝对地址 | 与文件路径比对 | 不一致 0 | PASS |
| C2 | `lang="zh-CN"` | 解析 html 标签 | 异常 0 | PASS |
| S1 | JSON-LD 可解析 | `JSON.parse` 每段 | 72 段全部可解析 | PASS |
| S2 | FAQPage 与可见内容一致 | 问题文本须出现在正文 | 不一致 0 | PASS |
| L1 | 内部链接可达 | 每个 href 对应到 dist 文件 | 失效 0 | PASS |
| L2 | 页内锚点有效 | href 的 # 片段对应目标页 id | 失效 0 | PASS |
| L3 | 内部链接带结尾斜线 | 与 `trailingSlash: always` 一致 | 不带斜线 0 | PASS |
| L4 | 无孤立页 | 统计站内入链 | 孤立 0 | PASS |
| A1 | 推广链接属性 | 含 `code=` 的外链须带 `sponsored nofollow` | 68 处，缺失 0 | PASS |
| A2 | 不加载第三方资源 | 扫描 script / link / img / iframe 的外部地址 | 0 个 | PASS |
| I1 | 图片 alt | 扫描 `<img>` | 站内没有 img 标签（视觉全部为 CSS 与内联 SVG） | N/A |
| M1 | Sitemap 覆盖 | sitemap 地址与可索引页逐一比对 | 72 / 72，多余 0 | PASS |
| M2 | robots.txt | 允许抓取并声明 Sitemap | 符合 | PASS |
| M3 | RSS、favicon、og.png、404 | 文件存在性 | 全部存在 | PASS |
| W1 | 正文汉字数 ≥ 400 | 统计 `<main>` 内汉字 | 偏薄 0；全站约 10 万汉字 | PASS |
| V1 | 结论性措辞 | 关键词扫描 | 1 处，为否定句 | WARNING（已人工复核） |
| V2 | 非官方声明 | 每页包含声明文本 | 73 / 73 | PASS |
| F1 | 文内数字与资料库一致 | 重新计算比对 | 一致 | PASS |

## 2. 浏览器实机检查（本地预览）

| 检查项 | 方法 | 结果 | 状态 |
|---|---|---|---|
| 桌面端渲染 | 截图首页、协议手册、文章页 | 布局正常 | PASS |
| 移动端横向溢出 | 375px 视口下用 iframe 逐一加载 sitemap 的 72 个地址，比较 scrollWidth | 首轮发现品牌页与档案索引页溢出，修复后复查为 0 | PASS |
| 控制台错误 | 读取工具页与档案页的 console | 无错误 | PASS |
| 节点链接解析器 | 输入示例、缺参 REALITY、旧式 VMess、Base64 订阅正文、Clash YAML、订阅地址 | 输出与提示符合预期 | PASS |
| 规则片段生成器 | 输入含协议头、通配符和非法行的域名 | 规范化正确，非法行被忽略 | PASS |
| 订阅流量信息解读 | 示例与非法输入 | 换算正确，非法输入有提示 | PASS |
| 档案筛选与排序 | 按 Trojan 筛选、按状态筛选、按价格排序 | 结果为 2 家 / 14 家 / 最低 ¥12，与资料一致 | PASS |

## 3. 未执行或无法执行

| 检查项 | 原因 | 状态 |
|---|---|---|
| 线上状态码、HTTPS、重定向（www 与非 www、http 到 https） | 站点未部署 | PENDING |
| 线上 404 是否返回 404 状态码 | 取决于托管平台配置 | PENDING |
| Core Web Vitals / Lighthouse | 未运行；页面无图片、无第三方脚本、CSS 单文件，预期负担很轻，但没有实测数字 | PENDING |
| 富媒体结果验证（Bing Markup Validator） | 需线上地址 | PENDING |
| 缓存与压缩头 | 取决于托管平台 | PENDING |
| 低版本浏览器兼容 | 未测试；使用了 `clamp()`、`backdrop-filter`、`<details>` | PENDING |

## 4. 已实现的技术 SEO 清单

服务端可读的静态 HTML；唯一 Title / Description / H1；自引用 Canonical；BreadcrumbList、Article / BlogPosting / TechArticle、FAQPage、WebSite、Person、ItemList、WebApplication 结构化数据；Open Graph 与 1200×630 分享图；手写 sitemap（含 lastmod）；RSS；robots.txt；自定义 404（noindex）；IndexNow 密钥文件与提交脚本；标准 `<a>` 导航；无 JS 也可阅读全部正文。
