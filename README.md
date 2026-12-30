# 首尔慢游 2027 · 专属地图导航攻略

纯静态、零构建依赖（无需 Node / npm / Webpack）、专为手机单手操作优化的 PWA 旅行地图网页应用。包含 2027 年 1 月 1 日–1 月 5 日完整 5 天首尔行程、核实精确经纬度、OSM / Esri 免 Key 双底图、实时 GPS 距离测算、Naver Map / Uber 跨平台一键深度跳转、全屏问路大字卡、4 Tab 随身急救锦囊与本地打卡持久化。

---

## 目录文件

- `index.html` — 主页面、地图与卡片分屏、全屏问路大字卡弹窗、随身急救锦囊弹窗
- `styles.css` — 移动端优先竖屏分屏 + 桌面端（≥900px）左右分屏暖白杂志风样式，完整适配 iOS 安全区
- `data.js` — 5 天核实坐标、中英韩三语地名地址、美食/避坑与随身锦囊数据（挂载于 `window.TRIP_DATA`）
- `app.js` — Leaflet 地图渲染、双向联动、实时 GPS、Naver/Uber 深度跳转、本地存储与 PWA 离线注册
- `manifest.json` / `sw.js` / `icon.svg` — PWA 添加到主屏幕与离线缓存支持

---

## GitHub Pages 3 分钟免费部署（手机开启实时 GPS 必做）

> 💡 手机浏览器安全策略要求 **HTTPS** 才能开启实时 GPS 定位与 PWA 添加到主屏幕。用 GitHub Pages 托管完全免费，3 分钟即可上线：

1. **新建仓库**
   - 打开 [GitHub](https://github.com/new)，新建一个公开仓库（例如 `seoul-trip-2027`），点 **Create repository**。
2. **上传全部文件（直接拖拽即可）**
   - 在新建的空仓库页面点击 **uploading an existing file**。
   - 将本文件夹里的全部 8 个文件（`index.html`、`styles.css`、`data.js`、`app.js`、`manifest.json`、`sw.js`、`icon.svg`、`README.md`）一起拖进上传区，点 **Commit changes**。
3. **开启 GitHub Pages**
   - 进入仓库顶部 **Settings** → 左侧 **Pages**。
   - **Build and deployment → Source** 选 `Deploy from a branch`，**Branch** 选 `main`、文件夹选 `/ (root)`，点 **Save**。
   - 等待约 1 分钟刷新页面，顶部会出现你的专属 HTTPS 链接：`https://<你的用户名>.github.io/seoul-trip-2027/`。
4. **添加到手机主屏幕（当原生 App 用）**
   - **iPhone (Safari)**：打开上述链接 → 点击底部分享按钮 `↑` → **添加到主屏幕** → 完成！
   - **Android (Chrome)**：打开上述链接 → 点击右上角菜单 `⋮` → **添加到主屏幕 / 安装应用** → 完成！

---

## 本地一键自动部署（日常更新只需 1 条命令）

首次绑定 GitHub 仓库后，每次本地修改完代码或行程，只需运行：

```bash
./deploy.sh "更新 Day 2 晚餐推荐"
```

脚本会自动完成：
1. 校验 `data.js`、`app.js`、`sw.js` 语法与 `manifest.json` 格式；
2. 自动刷新 `sw.js` 缓存版本号（手机端刷新立刻拿到最新页面，不卡旧缓存）；
3. 自动 `git commit` + `git push origin main`，触发 GitHub Pages（因已附带 `.nojekyll`，约 10–25 秒上线）。

---

## 本地预览方式

如需在电脑本地预览（不建议直接双击 `file://` 打开测定位）：

```bash
python3 -m http.server 8080
```

然后浏览器打开 `http://127.0.0.1:8080/` 即可体验。
