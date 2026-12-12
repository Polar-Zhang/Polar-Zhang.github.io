# 典雅学术风格个人主页 (Academic Personal Homepage)

这是一个专为**高校教师、博士后、博士生及科研学者**打造的学术个人主页。融合了**经典名校学者主页（Jon Barron / Stanford CS 范式）**的极简高效排版与**学术期刊专著（LaTeX Publication Environment）**的严谨印刷质感。

**零构建、零依赖、纯数据驱动**，本地双击即可直接打开，也可一键部署到 GitHub Pages。

---

## 📁 项目文件架构

```text
Personal HomePage/
├── index.html               # 学术主页入口 (个人简介、研究方向、动态、论文成果、教育与荣誉)
├── paper.html               # 论文独立深度解读页面 (支持双语摘要、多图画廊、上下篇切换)
├── server.js                # 本地预览轻量服务器 (纯 Node 原生，带路径边界校验)
├── README.md                # 项目文档与部署说明
│
├── css/
│   └── style.css            # 统一核心样式表 (含响应式布局与打印 PDF 适配)
│
├── js/
│   ├── data.js              # ★ 核心数据源 (个人资料、论文成果、配图、BibTeX 均在此维护)
│   ├── shared.js            # 共享 UI 工具、论文详情弹窗与多图灯箱画廊 (支持键盘 ←/→ 与 Esc)
│   ├── main.js              # 主页渲染、自适应布局、动态分类筛选与关键词检索引擎
│   └── paper.js             # 独立长文解读页面渲染与上下篇导航引擎
│
└── assets/
    └── images/
        ├── avatar.svg       # 个人肖像头像 (可替换为你的照片 avatar.jpg)
        └── papers/          # 论文架构图、实验对比图等资源目录
```

---

## ✨ 核心设计亮点

1. **经典学者排版与 LaTeX 印刷质感**：
   - 标题采用学术衬线字体（`EB Garamond` / 中文衬线回退），正文采用高易读无衬线字体，异步非阻塞加载字体以保证弱网下秒开。
   - 作者列表中本人姓名自动加粗并标注作者角色；会议与期刊荣誉采用经典学术暗红标注。
   - 内置 `@media print` 打印样式，浏览器按 `Ctrl + P` 即可导出干净的学术简历 PDF。

2. **交互式论文弹窗与配图解析系统**：
   - **紧凑列表 + 居中详情弹窗**：主页论文列表保持整齐易扫视，点击缩略图、标题或`详情与配图`即可弹出居中模态阅读窗，无需拉长页面或丢失浏览位置。
   - **弹窗内快捷翻阅与深度解析**：支持在弹窗顶部直接切换`上一篇` / `下一篇`，内置 **EN / 中文摘要切换**、**核心贡献**、**多图自适应画廊**、**研究动机/方法与实验详述**及 **一键复制 BibTeX**。
   - **多层叠加高清灯箱画廊**：在弹窗或详情页点击任意配图进入全屏灯箱查看（支持 `←` / `→` 切图、`Esc` 优先退出灯箱回到论文弹窗）。
   - **独立深度解读页（`paper.html`）**：提供左侧吸顶目录大纲、全文细节与独立分享链接；返回主页自动定位并高亮对应论文条目。

---

## 🚀 本地运行与预览

### 方式 1：使用内置 Node 轻量服务器（推荐）
在当前目录下运行：
```bash
node server.js
```
然后在浏览器访问：[http://127.0.0.1:8000](http://127.0.0.1:8000)

### 方式 2：直接双击打开（零环境依赖）
在文件管理器中直接双击 **`index.html`** 即可在默认浏览器中运行。

---

## ✏️ 如何替换为你的真实信息

只需编辑 **`js/data.js`** 文件（留空或设为 `"#"` 的链接会自动隐藏）：
1. **个人信息**：修改 `profile` 中的姓名、头衔、实验室、简介段落（支持 `**加粗**`）、`researchInterests` 及学术主页链接；
2. **更换头像**：将个人照片放入 `assets/images/` 并更新 `profile.avatar`；
3. **论文列表**：在 `papers` 数组中添加你的论文条目，在 `figures` 中配置图片路径、标题与图注（`Figure X.` 编号会自动生成）。

---

## 🌐 免费部署到 GitHub Pages

1. 在 GitHub 上新建仓库（如 `your-username.github.io` 或 `academic-homepage`）；
2. 推送本目录代码到 `main` 分支：
   ```bash
   git init
   git add .
   git commit -m "Publish academic homepage"
   git branch -M main
   git remote add origin https://github.com/your-username/your-repo.git
   git push -u origin main
   ```
3. 在仓库 **Settings → Pages** 中将 Source 设为 `main` 分支的 `/ (root)` 并保存，约 1 分钟后即可公网访问。
