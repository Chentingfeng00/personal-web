# 陈亭丰 · 游戏 UX 设计作品集网站

以《陈亭丰作品集2026.pdf》为内容源制作的游戏 UX 设计师个人作品集网站。

## 本地预览

直接双击 `index.html` 即可，或在目录内运行：

```bash
python -m http.server 8642
# 浏览器打开 http://127.0.0.1:8642/
```

## 目录结构

```
personal web/
├── index.html              # 主页面
├── css/style.css           # 样式
├── js/main.js              # 交互（翻页查看器、滚动动画等）
├── assets/
│   ├── portfolio-web.pdf   # 压缩后的作品集 PDF（约 5.9MB，嵌入/下载用）
│   ├── pages/              # 26 页 WebP 展示图（1600×900）
│   └── thumbs/             # 26 张缩略图（480×270）
└── build/                  # 构建工作文件（OCR 结果、渲染脚本等，无需上传）
```

> `build/` 与原 PDF 不需要上传到 GitHub。

## 部署到 GitHub Pages（后续计划）

1. 在 GitHub 上创建仓库：
   - 用户主页站：`<用户名>.github.io`（访问地址为 `https://<用户名>.github.io`）
   - 或项目仓库（任意名），访问地址为 `https://<用户名>.github.io/<仓库名>/`
2. 把 `personal web/` 目录下的 **全部内容**（不含 `build/`）作为仓库根目录提交：

```bash
cd "personal web"
git init
git add index.html css js assets
git commit -m "portfolio site"
git branch -M main
git remote add origin https://github.com/<用户名>/<仓库名>.git
git push -u origin main
```

3. 仓库 Settings → Pages → Source 选 `main` 分支 `/ (root)`，保存后 1–2 分钟生效。
4. 若使用项目仓库（非 `<用户名>.github.io`），所有资源均为相对路径，无需修改。

## 内容来源说明

- 站点文字内容（个人经历、三个案例的背景/目标/方案/价值）均 OCR 自原 PDF；
- 关键信息（公司、学校、邮箱、电话）已经 3 倍分辨率二次 OCR 核对；
- PDF 因 Figma 导出字体无 ToUnicode 映射无法直接提取文本，故全量走 OCR；
- 嵌入的 `portfolio-web.pdf` 为逐页重压缩版本（70MB → 5.9MB），原画质 PDF 可另行提供下载链接。


更新于 2026-10-27：六个设计项目，26 页在线预览；portfolio-original.pdf 为用户提供的完整原始文件，portfolio-web.pdf 为浏览用压缩版本。页面内容以新版 PDF 为准；保留现有联系方式展示范围。

公开发布沿用无电话设置：下载 PDF、在线预览 PDF 和页面图均已隐藏手机号；用户提供的原始文件保留在网站目录之外，不修改。
