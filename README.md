# tom · 个人主页与技术作品集

> **AI 全栈开发** 方向个人主页，纯原生静态单页站点（原生 HTML / CSS / JS，零第三方前端框架），支持桌面端与移动端自适应及弱网首屏降级。

---

## 目录结构

```text
├── index.html                  # 页面结构与全部语义化区块
├── DESIGN.md                   # 视觉设计系统说明
├── README.md                   # 项目说明文档
├── .gitignore                  # Git 忽略规则
└── assets/
    ├── css/
    │   └── style.css           # Design Tokens、版式与响应式样式
    ├── fonts/                  # 自托管子集字体
    ├── js/
    │   └── main.js             # 滚动高亮、移动端折叠导航、视频加载与复制交互
    └── media/                  # 首屏视频/封面、花廊素材与作品截图
```

---

## 本地运行与预览

```bash
# 使用 Python 内置 HTTP 服务
python -m http.server 8080

# 或使用 Node.js / npx
npx serve .
```

启动后在浏览器打开 `http://localhost:8080` 即可预览。

---

## 部署方式

- **Cloudflare Pages**：连接本仓库，Build command 留空，Build output directory 填 `/` 即可自动部署。
- **GitHub Pages**：在仓库 `Settings -> Pages` 中选择 `Deploy from a branch`，指向 `main` 分支 `/ (root)`。
