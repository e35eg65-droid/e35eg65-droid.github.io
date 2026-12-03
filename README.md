# BA4KZG · 王景宇的业余无线电台主页

线上地址：<https://e35eg65-droid.github.io/>（GitHub Pages，仓库 `e35eg65-droid.github.io`）

一个纯静态、无外部依赖的个人台站主页：呼号 **BA4KZG**，山东济宁，A 类操作证书（2026-07-27 发证）。
包含首页、科普长文、三张 ARISS SSTV 证书、自制 QSL 卡、作品列表与联系方式。

- 技术栈：手写 HTML + CSS + 原生 JS，无构建步骤、无 CDN、无追踪脚本
- 部署：GitHub Pages（支持自定义域名）
- 体积：约 3 MB（图片与 PDF 占大头）

## 一、直接发布到 GitHub Pages（3 分钟）

本目录就是「网站根目录」，可以直接作为一个仓库的根推送。

### 方式 A：网页上传（不用命令行）

1. 在 GitHub 新建仓库，例如 `ba4kzg.github.io`
   （仓库名用 `<你的用户名>.github.io` 时，访问地址就是 `https://<你的用户名>.github.io/`）
2. 把**本目录里的所有文件**上传到仓库根目录（拖拽即可，注意保留 `assets/`、`files/` 和 `.nojekyll`）
3. 仓库 **Settings → Pages** → Source 选 **Deploy from a branch**，分支 `main`、目录 `/ (root)`，保存
4. 等 1 分钟左右，访问 `https://<你的用户名>.github.io/`

> 如果仓库名不是 `<用户名>.github.io`，网址会变成 `https://<用户名>.github.io/<仓库名>/`。本站所有链接都是相对路径，子目录部署同样可用。

### 方式 B：命令行推送

```bash
cd 本目录
git init -b main
git add -A
git commit -m "BA4KZG station site"
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

推送后同样在 **Settings → Pages** 里选择 **Deploy from a branch** → `main` / `/ (root)`。


### 自定义域名

1. 把 `CNAME.example` 改名为 `CNAME`，内容只写一行你的域名，例如：
   ```
   ba4kzg.com
   ```
2. 在域名服务商处添加解析：
   - 根域名：`A` 记录指向 `185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`
   - 子域名：`CNAME` 记录指向 `<你的用户名>.github.io`
3. 仓库 **Settings → Pages → Custom domain** 填入域名，勾选 **Enforce HTTPS**

## 二、本地预览

任选一种（不要直接双击 `index.html`，否则相对路径与剪贴板会受限）：

```bash
python -m http.server 8787
# 或
npx serve .
```

然后打开 <http://127.0.0.1:8787/>。

## 三、需要你替换的占位内容

| 位置 | 现在的内容 | 说明 |
| --- | --- | --- |
| `index.html` 的 `<link rel="canonical">` | `https://e35eg65-droid.github.io/` | 已指向线上地址 |
| `index.html` / `article.html` 的 `og:image` | `assets/img/og-image.jpg` | 分享图，已是绝对可用的相对路径；如需绝对地址请补域名 |
| `article.html` 的 canonical | `https://e35eg65-droid.github.io/article.html` | 已指向线上地址 |
| `robots.txt`、`sitemap.xml` | `https://e35eg65-droid.github.io/` | 已指向线上地址 |
| `CNAME.example` | 示例域名 | 启用自定义域名时改名 |

## 四、目录结构

```
.
├── index.html               首页：台站状态面板、关于、电台与频点、三张证书、QSL、作品、联系
├── article.html             科普长文《什么是业余无线电》（含目录、两张地图、PDF 下载）
├── qsl-print.html           QSL 卡打印页（按 5.5 × 3.5 英寸排版，可直接双面打印）
├── 404.html                 自定义 404（自带样式，不依赖外部 CSS）
├── favicon.svg             站点图标
├── robots.txt / sitemap.xml
├── .nojekyll               让 GitHub Pages 原样发布（不做 Jekyll 处理）
├── CNAME.example           自定义域名模板
├── README.md
├── assets
│   ├── css/site.css        全部样式（设计变量、深浅两套排版、响应式、打印样式）
│   ├── js/site.js          UTC 时钟、频谱动画、摩尔斯电码播放、浅色灯箱、QSL 翻转、复制、滚动揭示
│   └── img/                证书、QSL 正反面、作品封面、地图、OG 图、图标
├── files
│   ├── what-is-ham-radio.pdf          科普文章 PDF（4 页）
│   ├── frequency-quick-reference.pdf  《业余无线电频率速查手册》
│   └── frequency-quick-reference.xlsx
└── (可选) CNAME                       启用自定义域名时由 CNAME.example 改名而来
```

## 五、内容速查

- 呼号：BA4KZG ｜ 姓名：王景宇 ｜ 类别：A 类 ｜ 发证：2026-07-27 ｜ QTH：山东省济宁市（CQ 24 / ITU 44）
- 设备：宝锋 UV-5R（144–146 / 430–440 MHz，5 W）
- 证书：ARISS SSTV Award No. **331125**（Series 33 学生教育）、**330693**（Series 34 ARISS 硬件）、**351578**（Series 35 太空记忆）
- 邮箱：e35eg65@gmail.com

## 六、素材与版权

- 三张 ARISS SSTV 证书图片、旅顺 203 高地照片由站主本人提供。
- 两张分区地图出自站主本人的科普文章排版稿。
- QSL 卡、作品封面、OG 分享图、站点图标为程序化生成的设计稿。
- 站点内容为个人业余无线电台主页，与 ARISS、IARU、CRAC 等机构无隶属关系；法规与频点信息以官方发布为准。
