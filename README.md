# Rakers · Quantumult X 重写与分流

适用于 Quantumult X 1.9.0。重写与分流独立订阅，不包含整机配置、节点或证书。v1.4 起使用本仓库编写的响应脚本，URL 固定到完整提交号。

## 分流订阅

[Rakers.list](Rakers.list) 供分流资源使用。每行规则指定自己的策略，订阅时不强制覆盖策略，关闭资源解析器。默认出口保留在本地配置中。若客户端不接受空资源，请在添加第一条规则后再启用。

```text
https://raw.githubusercontent.com/Rakers1024/QuantumultX-Rewrite/main/Rakers.list
```

## 重写订阅

在 Quantumult X 的重写资源中添加下方地址，关闭资源解析器。首次使用时手动更新，确认加载后开启重写。HTTPS 重写需要已安装并信任的个人 MitM 证书。请勿分享证书、密钥或带凭据的请求日志。

```text
https://raw.githubusercontent.com/Rakers1024/QuantumultX-Rewrite/main/Rakers.snippet
```

订阅跟随 main。希望固定首版时，可将地址中的 main 改成 v1.0.0。若从其他合集迁移，先停用重叠的重写资源，再检查本地 MitM 列表。不要同时订阅固定版和更新版。

## 重写 v1.4.1 · iOS App

收到 X 个人主页帖子加载异常反馈后，暂停 X 的首页、关注页和网页重写，并移除 x.com、api.x.com、api.twitter.com 的解密。原订阅地址不变，手动更新后重连。尚未在出现问题的 iPhone 上确认恢复。

| 订阅方式 | 覆盖范围 |
| --- | --- |
| [Rakers.snippet](https://raw.githubusercontent.com/Rakers1024/QuantumultX-Rewrite/main/Rakers.snippet) | 原地址继续更新，593 条。加入 YouTube 播放与信息流处理，更新 Instagram 时间线 |
| [Rakers-All.snippet](https://raw.githubusercontent.com/Rakers1024/QuantumultX-Rewrite/main/Rakers-All.snippet) | 单独使用，598 条。包含主订阅和 TikTok、抖音的实验规则 |
| [Native.snippet](https://raw.githubusercontent.com/Rakers1024/QuantumultX-Rewrite/main/Native.snippet) | 可选增量 5 条，供保留主订阅并希望独立开关实验规则时使用 |

合并版请停用另外两份。实验规则增加 5 个解密主机，可能影响登录与加载。未在 iPhone 验证。详见[支持范围、脚本审查、测试和回退](V1.4.md)。希望保持无 JS 可固定到 [v1.3.0](https://raw.githubusercontent.com/Rakers1024/QuantumultX-Rewrite/v1.3.0/Rakers.snippet)。

## 重写 v1.3.0

584 条原生重写，含 513 条独立请求拦截和 71 条 JSON 响应处理。新增 YouTube、X、TikTok、抖音的网页规则，Instagram 时间线与快拍规则，以及微博、贴吧、知乎、斗鱼、腾讯新闻、爱奇艺、芒果 TV 和优酷的部分广告处理。

**MitM 范围由 418 增至 429 个精确主机**，包含 x.com 和 i.instagram.com。路径匹配不限制同主机的 HTTPS 解密范围。查看[新增主机、测试及客户端限制](V1.3.md)。需要保留旧版可固定到 [v1.2.0](https://raw.githubusercontent.com/Rakers1024/QuantumultX-Rewrite/v1.2.0/Rakers.snippet)。

## 重写 v1.2.0

554 条原生重写，含 511 条请求拦截和 43 条 JSON 响应处理。本版新增 79 条，覆盖哔哩哔哩推荐与开屏、12306 广告接口、高德地图、知乎、酷我音乐、美团及更多应用。订阅地址不变。

**MitM 范围由 368 个增至 418 个精确主机。** 详见[新增主机、逐项索引与测试说明](V1.2.md)。如需保留之前的解密范围，可固定订阅 [v1.1.0](https://raw.githubusercontent.com/Rakers1024/QuantumultX-Rewrite/v1.1.0/Rakers.snippet)。

## 重写 v1.1.0

单一订阅合并了 475 条原生重写，其中 443 条拦截独立请求，32 条按字段处理 JSON。下游无需再订阅旧合集。此前版本仍可通过 [v1.0.0](https://raw.githubusercontent.com/Rakers1024/QuantumultX-Rewrite/v1.0.0/Rakers.snippet) 获取。

**更新前请注意**　MitM 列表从 39 个主机扩展到 368 个精确主机。启用后，客户端可以解密这些主机上其他路径的 HTTPS 流量。仅在接受这一范围时使用，证书固定也可能导致部分应用连接失败。需要较小范围可固定首版，或维护本地副本并同时删去不需要的路径和主机。

- 新增爱奇艺、芒果 TV、哔哩哔哩漫画、微博、什么值得买、菜鸟、IT之家、快手、万达电影等应用的部分广告处理。
- 优先使用限定域名、路径和查询参数的原生规则，避免全局匹配。订阅不运行外部脚本，不注入网页，不修改安全响应头。保留原有 YouTube 独立广告请求处理，不覆盖二进制播放器广告。
- 通过 Foundation 正则 2,865 个 URL 样例和 jq 240 个 JSON 样例。未在 iPhone 上逐个验证，样例覆盖不代表应用实测。参见[迁移记录](MIGRATION.md)。

## 重写 v1.0.0

45 条原生重写，39 个精确主机。按应用注释，可在文件中搜索名称。

| 范围 | 处理方式 |
| --- | --- |
| 豆瓣、贴吧、起点、米游社、腾讯新闻等 | 拦截独立的开屏、横幅或广告素材请求 |
| 淘宝、闲鱼、拼多多、美团等 | 只匹配选定的广告接口，保留其他请求 |
| 高德、腾讯地图、马蜂窝等 | 拦截开屏接口及对应素材目录 |
| QQ 音乐、YouTube 等 | YouTube 只处理独立的 player/ad_break 请求，无法覆盖所有视频广告 |
| 知乎、酷安、小红书 | 用 jsonjq 处理特定广告字段，保留普通内容、分页和未知对象 |

## 范围与维护

- HTTPS 解密按主机生效，范围比重写路径更广。移除某个应用时应同时检查末尾的 hostname。无需某个主机的其他重写时再移除该主机。
- 不做网页脚本注入、登录跳转、凭据采集或安全响应头修改。避免金融、支付、医疗和微信风险提示接口。
- 只在本仓库修改订阅文件。上游只用于核对接口路径和字段，不自动同步。提交前检查精确域名、路径边界、查询参数以及无广告、异常结构下的 JSON 输出。
- 首版通过本地正则与 jq 样例检查。App 版本、接口变化、证书固定和缓存都可能影响效果，尚未在 iPhone 上逐项验证。若应用异常，先停用订阅重试。

## 参考资料

[圈 X 官方语法](https://github.com/crossutility/Quantumult-X/blob/master/sample.conf) · [开屏接口](https://ddgksf2013.top/rewrite/StartUpAds.conf) · [应用接口与字段](https://github.com/fmz200/wool_scripts/tree/main/Scripts) · [广告接口](https://github.com/blackmatrix7/ios_rule_script/tree/master/rewrite/QuantumultX) · [YouTube 请求路径](https://github.com/falconchen/shell/tree/main/quantumultx/YouTube)
