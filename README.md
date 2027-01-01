# XL 沐雪音乐网页版静态壳

<!-- XL_VERSION_START -->
当前线上版本：**V3.32**  
最近更新时间：2027-01-01 08:37:11（北京时间）  

- 手动同步（始终可用）：在 GitHub 仓库 Actions 页打开 **Deploy XL Music Shell**，点击 **Run workflow**；
- 自动同步开关：修改仓库根目录 `sync-config.json` 中的 `autoSync`（`true` 开启、`false` 关闭），控制 push 与每 15 分钟定时同步；关闭后仅保留手动同步；
- 当前版本也记录在根目录 `VERSION` 与 `version.json`。
<!-- XL_VERSION_END -->

## 说明

- 静态壳（HTML/CSS/JS/图标）由 GitHub Pages 免费托管，不占用华为云隧道流量；
- 登录、授权、搜索、榜单、通知等 API 请求通过 `js/api-base.js` 指向华为云隧道，隧道只走接口与少量 JSON；
- 音频播放与下载优先手机直连音乐源 CDN，不在服务器中转；
- `Deploy XL Music Shell` 工作流会从隧道拉取最新 `shell.tar.gz` 静态壳并发布到 Pages；支持手动触发与自动同步（由 `sync-config.json` 的 `autoSync` 开关控制，定时每 15 分钟检查一次）。
