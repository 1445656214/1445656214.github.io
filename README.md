# XL 沐雪音乐 V2.85 网页版静态壳

- 静态壳（HTML/CSS/JS/图标）由 GitHub Pages 免费托管，不占用华为云隧道流量；
- 登录、授权、搜索、榜单、通知等 API 请求通过 `js/api-base.js` 指向华为云隧道 `https://525xhvqo-8790.devbridge-s2.hwtunnel.com`，隧道只走接口与少量 JSON；
- 音频播放与下载优先手机直连音乐源 CDN，不在服务器中转；
- `Deploy XL Music Shell V2.85` 工作流会在每次推送时从隧道拉取最新 `shell.tar.gz` 静态壳并发布到 Pages。
