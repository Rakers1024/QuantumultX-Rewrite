# Rakers · v1.1.0 迁移记录

按原有六个入口获取快照。只参考公开接口与字段，重新编写原生表达式。以下链接供人工核对，订阅本身不会加载这些脚本。上游分支内容会变化。

| 上游 | URL 重写行 | 脚本调用 | 不同脚本地址 |
|---|---:|---:|---:|
| [YouTube 去广告](https://raw.githubusercontent.com/falconchen/shell/main/quantumultx/YouTube/YouTubeNoAds.snippet) | 4 | 4 | 2 |
| [去开屏](https://ddgksf2013.top/rewrite/StartUpAds.conf) | 498 | 27 | 25 |
| [应用去广告](https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rewrite/QuantumultX/Advertising/Advertising.conf) | 751 | 0 | 0 |
| [小程序与应用净化](https://raw.githubusercontent.com/fmz200/wool_scripts/main/QuantumultX/rewrite/rewrite.snippet) | 1657 | 237 | 88 |
| [网页净化](https://raw.githubusercontent.com/limbopro/Adblock4limbo/main/Adblock4limbo.conf) | 130 | 78 | 1 |
| [轻量去广告](https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rewrite/QuantumultX/AdvertisingLite/AdvertisingLite.conf) | 1236 | 0 | 0 |

共 4,276 条 URL 重写行，包含重复、冲突、宽泛路径和 346 条脚本调用。116 个直接脚本地址按内容去重为 115 份。追踪网页注入链中静态可识别的同域链接，额外检查 65 份 JavaScript 和 1 份 JSON。动态拼接地址和运行时行为不能由此穷尽。

对独立的广告接口按主机与路径重新限定。跳过无法定位主机的宽泛匹配、混合业务接口、非广告 UI 改动、未知用途、金融与健康敏感场景、重定向、安全提示干预和外部代码。重复规则合并，部分跨域表达式拆成多条。旧资源中夹带的 2,794 条分流与一条非标准银行规则未导入。原生重写总数与上游行数不对应。

## 直接脚本逐项处理

所有远程 JavaScript 均已排除。表中“部分”只表示用本地原生规则覆盖了指定行为，不表示完整复刻。未迁移也不等同于该脚本恶意。行号对应本次来源快照。

| 入口 | 原脚本 | 调用行 | 处理 |
|---|---|---|---|
| YouTube 去广告 | [request.min.js](https://raw.githubusercontent.com/falconchen/shell/main/quantumultx/YouTube/dist/request.min.js) | 12, 15, 21 | 部分 · 保留独立 ad_break，跳过请求体改写 |
| YouTube 去广告 | [response.min.js](https://raw.githubusercontent.com/falconchen/shell/main/quantumultx/YouTube/dist/response.min.js) | 18 | 部分 · 不改播放器二进制响应 |
| 去开屏 | [dict.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/refs/heads/master/dict.js) | 40, 710 | 部分 · 369 出行开屏空对象 |
| 去开屏 | [555Ad.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/refs/heads/master/555Ad.js) | 44 | 跳过 · 未确认可独立迁移的广告行为 |
| 去开屏 | [123pan.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/refs/heads/master/123pan.js) | 52 | 跳过 · 混淆或编码内容 |
| 去开屏 | [12306.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/refs/heads/master/12306.js) | 61 | 跳过 · 依赖请求体动态返回 |
| 去开屏 | [amdc.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/refs/heads/master/amdc.js) | 76 | 跳过 · 未确认可独立迁移的广告行为 |
| 去开屏 | [ahfs.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/refs/heads/master/ahfs.js) | 78 | 跳过 · 未确认可独立迁移的广告行为 |
| 去开屏 | [baidumap.js](https://raw.githubusercontent.com/app2smile/rules/master/js/baidumap.js) | 88 | 跳过 · 未确认可独立迁移的广告行为 |
| 去开屏 | [baishitv.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/master/baishitv.js) | 122 | 跳过 · 未确认可独立迁移的广告行为 |
| 去开屏 | [caixinads.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/refs/heads/master/caixinads.js) | 149 | 跳过 · 未确认可独立迁移的广告行为 |
| 去开屏 | [fly.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/refs/heads/master/fly.js) | 246 | 跳过 · 未确认可独立迁移的广告行为 |
| 去开屏 | [hanglvzongheng.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/refs/heads/master/hanglvzongheng.js) | 303 | 跳过 · 未确认可独立迁移的广告行为 |
| 去开屏 | [iqiyi_open_ads.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/refs/heads/master/iqiyi_open_ads.js) | 339 | 部分 · 限定两个主机的 adSlots |
| 去开屏 | [ithome.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/refs/heads/master/ithome.js) | 343 | 部分 · IT之家仅按广告标签过滤 |
| 去开屏 | [startup.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/refs/heads/master/startup.js) | 352 | 跳过 · 未确认可独立迁移的广告行为 |
| 去开屏 | [jd_json.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/refs/heads/master/jd_json.js) | 356 | 跳过 · 混淆或编码内容 |
| 去开屏 | [coolapk.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/refs/heads/master/coolapk.js) | 409, 410 | 跳过 · 混淆或编码内容 |
| 去开屏 | [quark.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/master/quark.js) | 418 | 跳过 · 混淆或编码内容 |
| 去开屏 | [abchina.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/master/abchina.js) | 570 | 跳过 · 银行接口 |
| 去开屏 | [pupumarket.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/master/pupumarket.js) | 601 | 跳过 · 未确认可独立迁移的广告行为 |
| 去开屏 | [pinganads.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/master/pinganads.js) | 609 | 跳过 · 健康服务接口 |
| 去开屏 | [qidian.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/refs/heads/master/qidian.js) | 637 | 跳过 · 未确认可独立迁移的广告行为 |
| 去开屏 | [shunfeng_json.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/refs/heads/master/shunfeng_json.js) | 678 | 跳过 · 未确认可独立迁移的广告行为 |
| 去开屏 | [stay.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/refs/heads/master/stay.js) | 687 | 跳过 · 未确认可独立迁移的广告行为 |
| 去开屏 | [smzdm_json.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/refs/heads/master/smzdm_json.js) | 708 | 跳过 · 未确认可独立迁移的广告行为 |
| 去开屏 | [zhihu_openads.js](https://raw.githubusercontent.com/ddgksf2013/Scripts/refs/heads/master/zhihu_openads.js) | 1003 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [12306.js](https://raw.githubusercontent.com/kokoryh/Script/master/js/12306.js) | 51 | 跳过 · 依赖请求体动态返回 |
| 小程序与应用净化 | [51card.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/51card.js) | 161, 162 | 跳过 · 金融服务 |
| 小程序与应用净化 | [555Ad.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/555Ad.js) | 173 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [cainiao.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/cainiao/cainiao.js) | 264, 1146, 1150, 1152 | 部分 · 菜鸟横幅和广告字段 |
| 小程序与应用净化 | [myBlockAds.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/myBlockAds.js) | 265, 266, 5013, 5014, 6319 | 部分 · 淘宝独立开屏接口 |
| 小程序与应用净化 | [adrive.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/adrive/adrive.js) | 391, 392 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [cnftp.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/cnftp.js) | 466, 467, 468, 469, 471, 473, 475, 477, 479, 481, 487, 491, 493, 3653, 3655, 3656, 3658, 3662, 3663, 3666, 6969, 6971, 6973, 6977, 6979, 6981 | 部分 · 爱奇艺广告位与芒果频道广告 |
| 小程序与应用净化 | [baidumap.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/baidumap.js) | 830 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [tieba-json.js](https://raw.githubusercontent.com/app2smile/rules/master/js/tieba-json.js) | 860 | 部分 · 贴吧独立开屏 |
| 小程序与应用净化 | [tieba-proto.js](https://raw.githubusercontent.com/app2smile/rules/master/js/tieba-proto.js) | 861 | 部分 · 仅拦截独立广告请求，不处理二进制 |
| 小程序与应用净化 | [bohe_ads.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/bohe/bohe_ads.js) | 913, 925, 927 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [bilibiliManga.js](https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/bilibiliManga.js) | 1061, 1062, 1063, 1064 | 部分 · 只过滤首页商城图片卡片 |
| 小程序与应用净化 | [blued.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/blued.js) | 1095 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [caixinAd.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/caixin/caixinAd.js) | 1129 | 跳过 · 混淆或编码内容 |
| 小程序与应用净化 | [dianping.js](https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/dianping.js) | 1307, 1319 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [didiAds.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/didi/didiAds.js) | 1358, 1359, 1360, 1361, 1362, 1364, 1365, 1366, 1367, 1369 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [dianyinglieshou.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/dianyinglieshou.js) | 1411 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [ddxq.js](https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/ddxq.js) | 1447, 1449, 1457 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [BahamutAnimeAds.js](https://raw.githubusercontent.com/NobyDa/Script/master/Bahamut/BahamutAnimeAds.js) | 1513 | 跳过 · 额外网络请求与原始请求头 |
| 小程序与应用净化 | [wechatApplet.js](https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/wechatApplet.js) | 1606, 1608 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [fly.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/fly.js) | 1692 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [flyert.js](https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/flyert.js) | 1695 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [fenbi.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/fenbi.js) | 1720 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [foliday.js](https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/foliday.js) | 1774 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [umetrip_ads.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/umetrip/umetrip_ads.js) | 2592 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [freshippo.js](https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/freshippo.js) | 2633 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [huifutianxia_ads.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/huifutianxia_ads.js) | 2785, 2786 | 跳过 · 支付服务 |
| 小程序与应用净化 | [ithome.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/ithome/ithome.js) | 2821 | 部分 · IT之家广告标签 |
| 小程序与应用净化 | [ccblife.js](https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/ccblife.js) | 2872 | 跳过 · 银行相关 |
| 小程序与应用净化 | [alicdn.js](https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/alicdn.js) | 2874 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [jingdong.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/jingdong/jingdong.js) | 3017 | 跳过 · 涉及订单等混合接口 |
| 小程序与应用净化 | [jingxiAd.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/jingxiAd.js) | 3047 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [coolapk.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/coolapk.js) | 3110, 3111, 3112 | 部分 · 酷安 sponsorCard |
| 小程序与应用净化 | [kuwo.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/kuwo/kuwo.js) | 3194, 3196, 3197, 3198, 3199 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [quark.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/quark.js) | 3203 | 跳过 · 混淆或编码内容 |
| 小程序与应用净化 | [adsense.js](https://raw.githubusercontent.com/app2smile/rules/master/js/adsense.js) | 3246 | 部分 · 独立广告 SDK 请求 |
| 小程序与应用净化 | [keep.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/keep.js) | 3288, 3292, 3294, 3296 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [ltsst-ad.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/lvtusuishenting/ltsst-ad.js) | 3440 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [lawson.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/lawson.js) | 3445, 3446 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [mafengwo.js](https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/mafengwo.js) | 3559 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [mdb.js](https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/mdb.js) | 3585 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [maimai_ads.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/maimai/maimai_ads.js) | 3602, 3604 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [mlxx.js](https://github.com/fmz200/wool_scripts/raw/main/Scripts/mlxx/mlxx.js) | 3695 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [meiyou_ads.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/meiyou/meiyou_ads.js) | 3763, 3764 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [miguvideo_ads.js](https://raw.githubusercontent.com/fmz200/wool_scripts/refs/heads/main/Scripts/miguvideo/miguvideo_ads.js) | 3807 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [PupuSplashAds.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/PupuSplashAds.js) | 4130, 4131, 4132, 4134, 4136, 4138 | 部分 · 独立广告接口 |
| 小程序与应用净化 | [qmai.js](https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/qmai.js) | 4219 | 部分 · 小程序独立广告详情 |
| 小程序与应用净化 | [qidian.js](https://raw.githubusercontent.com/app2smile/rules/master/js/qidian.js) | 4230 | 部分 · 仅迁移开屏和广告接口 |
| 小程序与应用净化 | [51job.js](https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/51job.js) | 4314, 4316 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [QuDa.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/QuDa.js) | 4341 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [rrtv_json.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/rrtv_json.js) | 4450, 4454, 4456, 4458, 4460, 4462, 4464, 4466, 4468 | 部分 · 广告资源路径 |
| 小程序与应用净化 | [reddit.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/reddit.js) | 4504 | 跳过 · 共享 GraphQL 与内容分级字段 |
| 小程序与应用净化 | [smzdm_ads.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/smzdm/smzdm_ads.js) | 4577, 4578, 4579, 4580, 4581 | 部分 · 过滤 model_type 为 ads 的记录 |
| 小程序与应用净化 | [Smzdm.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/smzdm/Smzdm.js) | 4582, 4584, 4585, 4586, 4587, 4588, 4589, 4590 | 部分 · 列表中的 ad_banner_id |
| 小程序与应用净化 | [soda.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/soda.js) | 4840 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [req_replace_body.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/template/req_replace_body.js) | 4899, 5834 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [soul_ads.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/soul/soul_ads.js) | 4906, 4907, 4908, 4909, 4910, 4911, 4912, 4913, 4914, 4915, 4916, 4917 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [spotify-qx-header.js](https://raw.githubusercontent.com/app2smile/rules/master/js/spotify-qx-header.js) | 4926 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [spotify-proto.js](https://raw.githubusercontent.com/app2smile/rules/master/js/spotify-proto.js) | 4927 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [spotify-json.js](https://raw.githubusercontent.com/app2smile/rules/master/js/spotify-json.js) | 4928 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [qq-news.js](https://raw.githubusercontent.com/app2smile/rules/master/js/qq-news.js) | 5127 | 部分 · 广告组件，不记录正文 |
| 小程序与应用净化 | [tuhu.js](https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/tuhu.js) | 5260, 5261, 5262 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [vgtime.js](https://raw.githubusercontent.com/app2smile/rules/master/js/vgtime.js) | 5508 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [dict-youdao-ad.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/youdao/dict-youdao-ad.js) | 5716 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [wyy.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/wyy/wyy.js) | 5751, 5752, 5753, 5754, 5755, 5756, 5757 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [weibo_lite.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/weibo/weibo_lite.js) | 5818, 5819, 5820 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [weibo_ads.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/weibo/weibo_ads.js) | 5843, 5846, 5849, 5852, 5855, 5858, 5859, 5862, 5865, 5866, 5869 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [weibo_main.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/weibo/weibo_main.js) | 5872 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [weibo_launch.js](https://raw.githubusercontent.com/zmqcherish/proxy-script/main/weibo_launch.js) | 5878 | 部分 · 仅清空 JSON 开屏缓存 |
| 小程序与应用净化 | [weibo_main.js](https://raw.githubusercontent.com/zmqcherish/proxy-script/main/weibo_main.js) | 5881, 5884 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [weibo_vip.js](https://github.com/fmz200/wool_scripts/raw/main/Scripts/weibo/weibo_vip.js) | 5887 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [UnblockURLinWeChat.js](https://raw.githubusercontent.com/zZPiglet/Task/master/asset/UnblockURLinWeChat.js) | 5906 | 跳过 · 微信安全提示及外部跳转 |
| 小程序与应用净化 | [wnbz.js](https://raw.githubusercontent.com/Sliverkiss/QuantumultX/main/AdBlock/xmApp/wnbz.js) | 5924 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [goofish.js](https://raw.githubusercontent.com/ishowshu/qx/refs/heads/main/script/goofish.js) | 6117, 6119, 6121, 6123, 6125, 6127, 6129 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [xjsp.js](https://raw.githubusercontent.com/NobyDa/Script/master/QuantumultX/File/xjsp.js) | 6133 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [xiaohongshu.js](https://github.com/fmz200/wool_scripts/raw/main/Scripts/xiaohongshu/xiaohongshu.js) | 6200, 6201, 6202, 6204, 6205, 6207, 6211, 6212, 6213, 6214 | 部分 · 开屏和推荐广告 |
| 小程序与应用净化 | [xmApp.js](https://raw.githubusercontent.com/Sliverkiss/QuantumultX/main/AdBlock/xmApp/xmApp.js) | 6240 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [xiaotucc.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/xiaotucc.js) | 6349 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [usmile.js](https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/usmile.js) | 6448 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [X_ads.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/X/X_ads.js) | 6703 | 跳过 · 共享社交时间线接口 |
| 小程序与应用净化 | [yx.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/yx.js) | 7000 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [youtube.response.js](https://raw.githubusercontent.com/Maasea/sgmodule/refs/heads/master/Script/Youtube/youtube.response.js) | 7191 | 跳过 · 二进制响应 |
| 小程序与应用净化 | [zhangshanggongjiao.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/zhangshanggongjiao.js) | 7218 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [cmschina.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/cmschina/cmschina.js) | 7269 | 跳过 · 证券服务 |
| 小程序与应用净化 | [zhihu.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/zhihu/zhihu.js) | 7301, 7302, 7305, 7307, 7309, 7312, 7322, 7324, 7326, 7330, 7333 | 部分 · 推荐流与问题页广告字段 |
| 小程序与应用净化 | [airchina.js](https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/airchina.js) | 7421 | 跳过 · 未确认可独立迁移的广告行为 |
| 小程序与应用净化 | [picc_ads.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/picc/picc_ads.js) | 7446, 7448 | 跳过 · 保险服务 |
| 小程序与应用净化 | [zhuanzhuan.js](https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/zhuanzhuan/zhuanzhuan.js) | 7575 | 跳过 · 未确认可独立迁移的广告行为 |
| 网页净化 | [Adblock4limbo.js](https://raw.githubusercontent.com/limbopro/Adblock4limbo/main/Adguard/Adblock4limbo.js) | 79, 81, 83, 85, 87, 89, 91, 93, 95, 97, 99, 101, 103, 105, 107, 109, 111, 113, 115, 117, 119, 121, 123, 125, 127, 129, 131, 133, 135, 137, 139, 141, 143, 145, 147, 149, 151, 153, 155, 157, 159, 161, 163, 165, 167, 169, 171, 173, 175, 177, 179, 181, 183, 185, 187, 189, 191, 193, 195, 197, 199, 201, 203, 205, 207, 209, 211, 213, 215, 217, 219, 221, 223, 225, 227, 229, 231, 233 | 跳过 · 网页脚本注入及安全头改写 |
