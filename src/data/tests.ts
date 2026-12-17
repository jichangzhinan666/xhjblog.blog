// 站长提供的测速图数据（2026-12-17 录入）。数字逐项取自图片，不做补全；图上没有的写 null。
export interface Region { name: string; nodes: number; ok: number; timeout: number; avg: number | null; min: number | null; max: number | null }
export interface SpeedNode { name: string; server: string; time: string; down: number; up: number; latency: number; jitter: number; loss: string; streaming: number; gaming: number; video: number }
export interface TestRecord {
  slug: string;            // 对应 /jichang/{slug}/
  brand: string;
  window: string;          // 北京时间时段
  windowLabel: string;     // 图上的时段属性
  date: string;            // 测试日期（资料库记录）
  source: string;          // 图上的数据来源说明
  image: { src: string; w: number; h: number; alt: string };
  sample: { nodes: number; ok: number; timeout: number; note?: string };
  avg: number; min: number; max: number; minNode?: string; maxNode?: string;
  regions: Region[];
  low: [string, number][];
  high: [string, number][];
  timeouts: string[];
  aux?: { auto: number; failover: number; direct: number };
  observations: string[];
  srNotes: string[];
  speedtest?: { image: { src: string; w: number; h: number; alt: string }; window: string; tool: string; nodes: SpeedNode[]; notes: string[] };
  otherRecords?: { when: string; detail: string }[];
}

export const TESTS: TestRecord[] = [
  {
    slug: 'lingdongyun', brand: '灵动云',
    window: '20:00–21:00', windowLabel: '晚间网络核心高峰期', date: '2026-11-29',
    source: '站长提供的灵动云官方客户端截图',
    image: { src: '/ceshi/lingdongyun-yanchi-2000.webp', w: 1874, h: 2000, alt: '灵动云 60 个节点延迟测试图：2026-11-29 北京时间 20:00–21:00，新加坡、香港、台湾、日本、美国逐节点延迟，平均 41.8 ms' },
    sample: { nodes: 60, ok: 60, timeout: 0, note: '已去除重复截图、自动选择、故障转移和 DIRECT，只统计有延迟读数的实际节点' },
    avg: 41.8, min: 10, max: 103, minNode: '新加坡4', maxNode: '美国7',
    regions: [
      { name: '新加坡', nodes: 10, ok: 10, timeout: 0, avg: 11.7, min: 10, max: 18 },
      { name: '香港', nodes: 20, ok: 20, timeout: 0, avg: 27.1, min: 26, max: 29 },
      { name: '台湾', nodes: 10, ok: 10, timeout: 0, avg: 36.6, min: 34, max: 39 },
      { name: '日本', nodes: 10, ok: 10, timeout: 0, avg: 48.8, min: 46, max: 52 },
      { name: '美国', nodes: 10, ok: 10, timeout: 0, avg: 99.5, min: 96, max: 103 },
    ],
    low: [['新加坡4', 10], ['新加坡1', 11], ['新加坡2', 11], ['新加坡3', 11], ['新加坡5', 11], ['新加坡6', 11]],
    high: [['美国7', 103], ['美国4', 101], ['美国1', 100], ['美国3', 100], ['美国6', 100], ['美国8', 100]],
    timeouts: [],
    observations: [
      '60 个节点在这一小时内全部有读数，没有超时节点。',
      '新加坡延迟最低：10 个节点里 9 个在 10–12 ms，只有新加坡10 是 18 ms。',
      '香港最整齐：20 个节点全部落在 26–29 ms，最高和最低只差 3 ms，换哪个节点读数都差不多。',
      '台湾 10 个节点在 34–39 ms，日本 10 个节点在 46–52 ms。',
      '美国 10 个节点在 96–103 ms，是五个地区里最高的。跨太平洋的距离决定了这个量级。',
      '亚洲四个地区合计 50 个节点，读数都在 52 ms 以内。',
    ],
    srNotes: [
      '这组读数来自灵动云官方客户端的界面，不是在小火箭里测的。同一个节点放进小火箭，用 ICMP、TCP、CONNECT 三种方法测出来的数字会各不相同，CONNECT 通常最高。',
      '资料库记录灵动云的协议是 Shadowsocks。站长已确认购买套餐后需要联系客服索取订阅链接，拿到订阅才能在小火箭里复现这张图。',
      '香港 20 个节点读数几乎一样，说明选节点时不必纠结编号，随便选一个，不通再换。',
    ],
    speedtest: {
      image: { src: '/ceshi/lingdongyun-speedtest.webp', w: 1851, h: 2000, alt: '灵动云新加坡、日本、美国、香港四个节点的 Cloudflare Speed Test 测速报告：下载、上传、延迟、抖动与丢包率' },
      window: '01:08–01:15（凌晨，图上未标注日期）', tool: 'Cloudflare Speed Test，IPv4',
      nodes: [
        { name: '新加坡节点', server: 'Singapore', time: '1:08:44', down: 104, up: 50.9, latency: 23.2, jitter: 3.84, loss: '0%', streaming: 4, gaming: 4, video: 4 },
        { name: '日本节点', server: 'Tokyo', time: '1:10:56', down: 81.4, up: 43.4, latency: 96, jitter: 11.8, loss: '0%', streaming: 4, gaming: 3, video: 4 },
        { name: '美国节点', server: 'Salt Lake City', time: '1:13:24', down: 57.5, up: 47.5, latency: 203, jitter: 8.94, loss: '0%', streaming: 4, gaming: 1, video: 4 },
        { name: '香港节点', server: 'Hong Kong', time: '1:15:25', down: 94.7, up: 50.4, latency: 54.8, jitter: 6.58, loss: '未测出', streaming: 3, gaming: 1, video: 2 },
      ],
      notes: [
        '下载和上传是 Cloudflare 测速页给出的第 90 百分位数值，四个节点各测了一次，前后共约 7 分钟。',
        '测试时间是凌晨 1 点多，属于一天里网络最空闲的时段，不代表晚高峰的速度。',
        '下载速度同时受测试者本地宽带的限制，图上没有注明本地带宽，所以这些数字不能当作节点的带宽上限。',
        '这里的延迟（23–203 ms）比上面客户端延迟图（10–103 ms）高，是因为两者量的不是同一段路：测速页量的是经过节点到 Cloudflare 测速服务器的完整往返。',
        '流媒体、游戏、视频通话的 1–5 分是 Cloudflare 测速页自动给出的场景评分，不是本站的评分。',
        '香港节点的丢包率一项没有测出结果，图上标为 N/A。',
      ],
    },
    otherRecords: [
      { when: '2026-11-10 10:54', detail: 'IPCheck.ing（Cloudflare 测速，东京服务器），日本5 节点：下载 191.43 Mbps，上传 2.17 Mbps，延迟 107.85 ms，抖动 121.6 ms。' },
      { when: '2026-10-28 21:26–21:45（晚高峰，中国联通）', detail: '香港：下载 10.8 / 上传 16 Mbps，延迟 84 ms；新加坡：下载 13.2 / 上传 18.7 Mbps，延迟 64 ms；美国：下载 7.07 / 上传 9.06 Mbps，延迟 101 ms。当时的结论是适合网页、AI 与 720p 视频，不适合 1080p 以上或大文件下载。' },
    ],
  },
  {
    slug: 'muguang', brand: '暮光加速',
    window: '01:00–02:00', windowLabel: '凌晨网络低峰期', date: '2026-11-30 至 2026-12-02 之间',
    source: '站长提供的原套餐测试图整理',
    image: { src: '/ceshi/muguang-yanchi-0100.webp', w: 1326, h: 2000, alt: '暮光加速 60 个节点延迟测试图：北京时间 01:00–02:00，日本、台湾、香港、新加坡、美国各地区延迟，平均 71.8 ms' },
    sample: { nodes: 60, ok: 60, timeout: 0 },
    avg: 71.8, min: 42, max: 110, maxNode: '美国03',
    regions: [
      { name: '日本', nodes: 10, ok: 10, timeout: 0, avg: 44.5, min: 42, max: 50 },
      { name: '台湾', nodes: 10, ok: 10, timeout: 0, avg: 61.2, min: 59, max: 63 },
      { name: '香港', nodes: 20, ok: 20, timeout: 0, avg: 70.8, min: 68, max: 87 },
      { name: '新加坡', nodes: 10, ok: 10, timeout: 0, avg: 80.4, min: 77, max: 85 },
      { name: '美国', nodes: 10, ok: 10, timeout: 0, avg: 103.1, min: 97, max: 110 },
    ],
    low: [['日本01', 42], ['日本06', 42], ['日本08', 42], ['日本09', 42], ['日本04', 45], ['日本05', 45], ['日本07', 45], ['日本02', 46]],
    high: [['美国03', 110], ['美国07', 107], ['美国10', 105], ['美国04', 104], ['美国08', 104]],
    timeouts: [],
    aux: { auto: 79, failover: 79, direct: 6 },
    observations: [
      '60 个节点全部有读数，没有超时。',
      '日本延迟最低：10 个节点在 42–50 ms，其中 4 个是 42 ms。',
      '台湾 10 个节点在 59–63 ms，高低只差 4 ms。',
      '香港 20 个节点平均 70.8 ms，多数在 68 ms 上下，最高一个到 87 ms。',
      '新加坡 77–85 ms，美国 97–110 ms。',
      '和常见的“香港、新加坡最低”不同，这张图里延迟最低的是日本和台湾。',
    ],
    srNotes: [
      '测试时间是凌晨 1 点到 2 点，一天里网络最空的时候。这张图回答的是“空闲时段的基准延迟是多少”，不能回答晚高峰的表现。',
      '资料库记录暮光加速的协议是 VLESS。在小火箭里做延迟测试，建议把测试方法设为 CONNECT，否则读数可能偏离实际。',
      '如果你主要用日本或台湾节点，这张图的读数对你有参考意义；主要用香港节点的话，注意有个别节点比其他的高出近 20 ms。',
      '图里的“自动选择 79 ms、故障转移 79 ms”是客户端策略组的读数，小火箭的订阅里没有这两项，可以忽略。',
    ],
  },
  {
    slug: 'flyv', brand: '飞V',
    window: '17:00–18:00', windowLabel: '傍晚网络预高峰期', date: '2026-11-30 至 2026-12-02 之间',
    source: '站长提供的原套餐测试截图整理',
    image: { src: '/ceshi/flyv-yanchi-1700.webp', w: 1325, h: 2000, alt: '飞V（FLYV）60 个节点延迟测试图：北京时间 17:00–18:00，59 个节点有响应，平均 39.6 ms，美国04 超时' },
    sample: { nodes: 60, ok: 59, timeout: 1 },
    avg: 39.6, min: 9, max: 104, minNode: '新加坡07 / 新加坡08', maxNode: '美国05',
    regions: [
      { name: '新加坡', nodes: 10, ok: 10, timeout: 0, avg: 11.3, min: 9, max: 15 },
      { name: '香港', nodes: 20, ok: 20, timeout: 0, avg: 25.4, min: 23, max: 34 },
      { name: '台湾', nodes: 10, ok: 10, timeout: 0, avg: 35.3, min: 31, max: 38 },
      { name: '日本', nodes: 10, ok: 10, timeout: 0, avg: 46.8, min: 45, max: 52 },
      { name: '美国', nodes: 10, ok: 9, timeout: 1, avg: 99.7, min: 97, max: 104 },
    ],
    low: [['新加坡07', 9], ['新加坡08', 9], ['新加坡04', 10], ['新加坡09', 10], ['新加坡03', 11], ['新加坡05', 11]],
    high: [['美国05', 104], ['美国08', 103], ['美国09', 101], ['美国06', 100], ['美国07', 99]],
    timeouts: ['美国04'],
    aux: { auto: 49, failover: 49, direct: 13 },
    observations: [
      '60 个节点里 59 个有读数，1 个超时（美国04），这次样本的响应率是 98.3%。',
      '新加坡延迟最低：10 个节点在 9–15 ms。',
      '香港 20 个节点在 23–34 ms，平均 25.4 ms。',
      '台湾 31–38 ms，日本 45–52 ms。',
      '美国 9 个有读数的节点在 97–104 ms。',
      '新加坡、香港、台湾、日本四个地区的 50 个节点全部有读数。',
    ],
    srNotes: [
      '17:00–18:00 是晚高峰开始之前的一小时，负载正在上升但还没到顶。它比凌晨的读数更接近日常，但仍然不是 20:00–23:00 的情况。',
      '资料库记录飞V的协议是 Shadowsocks。小火箭里 Shadowsocks 节点开销小，延迟测试用 TCP 或 CONNECT 都有参考价值。',
      '美国04 在这次测试里超时。单个节点一次超时不说明问题，在小火箭里遇到时直接换同地区的其他节点即可。',
      '图里的 DIRECT 13 ms 是不经过代理直连的读数，用来对照测试者本地网络的状态，和节点无关。',
    ],
  },
  {
    slug: 'yinxingren', brand: '隐形人',
    window: '07:00–08:00', windowLabel: '早间网络上升期', date: '2026-11-30 至 2026-12-02 之间',
    source: '站长提供的原套餐节点测试整理（协议 VLESS）',
    image: { src: '/ceshi/yinxingren-yanchi-0700.webp', w: 1330, h: 2000, alt: '隐形人 60 个节点延迟测试图：北京时间 07:00–08:00，57 个节点有响应，平均 74.0 ms，日本04、日本05、新加坡08 超时' },
    sample: { nodes: 60, ok: 57, timeout: 3 },
    avg: 74.0, min: 53, max: 114,
    regions: [
      { name: '日本', nodes: 10, ok: 8, timeout: 2, avg: 54.1, min: 53, max: 55 },
      { name: '香港', nodes: 20, ok: 20, timeout: 0, avg: 66.0, min: 65, max: 68 },
      { name: '台湾', nodes: 10, ok: 10, timeout: 0, avg: 70.1, min: 67, max: 78 },
      { name: '新加坡', nodes: 10, ok: 9, timeout: 1, avg: 73.4, min: 72, max: 75 },
      { name: '美国', nodes: 10, ok: 10, timeout: 0, avg: 110.6, min: 109, max: 114 },
    ],
    low: [], high: [],
    timeouts: ['日本04', '日本05', '新加坡08'],
    aux: { auto: 71, failover: 71, direct: 7 },
    observations: [
      '60 个节点里 57 个有读数，3 个超时（日本04、日本05、新加坡08），这次样本的响应率是 95.0%。',
      '日本有读数的 8 个节点延迟最低，在 53–55 ms；但 10 个日本节点里有 2 个超时。',
      '香港 20 个节点全部有读数，而且非常集中：65–68 ms，高低只差 3 ms。',
      '台湾 67–78 ms，新加坡 9 个有读数的节点在 72–75 ms。',
      '美国 10 个节点在 109–114 ms。',
      '图上特别注明：节点名称里带“IEPL”字样，不代表线路类型经过独立核验。',
    ],
    srNotes: [
      '这是五张延迟图里超时节点最多的一张（3 个）。测试时段是早上 7 点到 8 点，样本只有一次，不能据此判断这些节点平时是否可用。',
      '资料库记录隐形人的协议是 VLESS（配合 TLS / REALITY）。REALITY 节点在小火箭里超时，先确认订阅里带了公钥和 Short ID，再怀疑节点本身。',
      '香港 20 个节点读数集中，日本节点读数更低但有超时。在小火箭里可以把香港作为默认选择，日本节点先测一下再用。',
      '美国节点 110 ms 上下，在几张图里略高，但仍属于跨太平洋线路的正常量级。',
    ],
  },
  {
    slug: 'tiziyun', brand: '梯子云',
    window: '14:00–15:00', windowLabel: '下午办公网络平稳期', date: '2026-11-30 至 2026-12-02 之间',
    source: '站长提供的原套餐节点测试整理',
    image: { src: '/ceshi/tiziyun-yanchi-1400.webp', w: 1333, h: 2000, alt: '梯子云 49 个节点延迟测试图：北京时间 14:00–15:00，48 个节点有响应，平均 81.8 ms，日本01 超时，香港04 与香港20 超过 200 ms' },
    sample: { nodes: 49, ok: 48, timeout: 1, note: '只统计截图里名称和结果都能识别的 49 个节点；没有展示出来的新加坡01、新加坡06 不计入' },
    avg: 81.8, min: 57, max: 207, minNode: '台湾09', maxNode: '香港20',
    regions: [
      { name: '台湾', nodes: 10, ok: 10, timeout: 0, avg: 60.1, min: 57, max: 66 },
      { name: '新加坡', nodes: 8, ok: 8, timeout: 0, avg: 78.9, min: 75, max: 82 },
      { name: '香港', nodes: 20, ok: 20, timeout: 0, avg: 84.8, min: 68, max: 207 },
      { name: '美国', nodes: 10, ok: 10, timeout: 0, avg: 100.0, min: 97, max: 105 },
      { name: '日本', nodes: 1, ok: 0, timeout: 1, avg: null, min: null, max: null },
    ],
    low: [['台湾09', 57], ['台湾01', 58], ['台湾08', 58], ['台湾04', 59], ['台湾05', 59], ['台湾07', 59]],
    high: [['香港20', 207], ['香港04', 203]],
    timeouts: ['日本01'],
    observations: [
      '这张图的样本和其他几张不同：截图里能识别的节点只有 49 个，其中 48 个有读数，1 个超时（日本01），这次样本的响应率是 98.0%。',
      '台湾延迟最低：10 个节点在 57–66 ms。',
      '新加坡统计到 8 个节点，在 75–82 ms。',
      '香港 20 个节点平均 84.8 ms，但被两个异常值拉高了：香港04 是 203 ms，香港20 是 207 ms。',
      '美国 10 个节点在 97–105 ms。',
      '日本在截图里只识别到 1 个节点，而且超时，所以日本地区没有可用的延迟数据。',
    ],
    srNotes: [
      '日本只有 1 个节点样本而且超时，这张图对日本节点的情况没有说明力。经常需要日本节点的话，开通前请客服说明日本节点的数量和现状。',
      '香港有两个节点读数超过 200 ms，其余的集中得多。在小火箭里测一遍延迟，避开明显偏高的那几个就行。',
      '资料库记录梯子云的协议是 VLESS，订阅可用于 Clash、Shadowrocket 等客户端，需联系客服获取。',
      '14:00–15:00 是工作日下午，网络负载平稳。这个时段的读数不能代表晚高峰。',
    ],
  },
];

export const testOf = (slug: string) => TESTS.find((t) => t.slug === slug);
