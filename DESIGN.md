# DESIGN.md — portfolio-v3「日光花穹与藤廊」

> 个人主页设计系统 · tom · AI 全栈开发工程师
> Seed Reference: `seed:9713ce3327b6e39e` · Taste-Skill Direction: `pinned-poster` (seed `692636192`)
> Mode: Experience / Persuade

## 1. 视觉世界与核心张力

- **世界观**：**日光花穹与藤廊（Sunlit Canopy & Living Corridor）**。
- **核心概念**：用用户自备的 100svh 全出血仰拍藤本月季蓝天视频与原生透明左侧花墙（自然生命力、生长感），对照极度克制、无阴影、无 1px 描边盒子的雾白与深松绿建筑排版（工程确定性、可编排、可自愈）。
- **明确拒绝**：白底圆角卡片网格、顶部极光光斑、毛玻璃导航胶囊、标题上方小胶囊（eyebrow）、`01/02/03` 编号、装饰渐变与静态阴影。

## 2. 色彩 Tokens（全暖白与日光亚麻体系，彻底去除深墨绿）

| Token | 值 | 角色 |
| --- | --- | --- |
| `--bg` | `#FAF8F4` | 主画布：日光暖白棉纸（与透明月季亮边缘自然融合） |
| `--surface` | `#F2EFE9` | 次级色带：柔暖亚麻浅石色（作品集、交互舞台、Skills、技术栈、页脚） |
| `--surface-strong` | `#E7E2D9` | 浅暖石悬停态与衬底 |
| `--ink` | `#1E1D1B` | 主文字：深炭黑（对比度 > 16:1） |
| `--muted` | `#5A5650` | 次级说明：暖灰石墨（对比度 > 6.4:1） |
| `--dark` | `#1E1D1B` | 主行为按钮底色（搭配 `--dark-ink: #FAF8F4`） |
| `--accent` | `#9A3B4A` | 玫瑰茜红（采自月季深花瓣，用于副标、时间、指标与链接强调，对比度 > 6.0:1） |
| `--accent-light` | `#F4B8C2` | 浅粉花瓣高光（首屏悬停与选中高亮） |

## 3. 排版系统（严格 2 字体 × 5 字阶）

- **Display**：自托管子集化 `TomSerif`（`Noto Serif SC` Variable Subset，262 KB），字重 `700`，字距 `-0.025em`，行高 `1.08–1.12`。
- **Body & UI**：自托管子集化 `TomSans`（`Noto Sans SC` Variable Subset，193 KB），字重 `400–600`，行高 `1.62`。
- **5 级字阶**：
  - `--step-display`: `clamp(2.5rem, 4.6vw, 4.5rem)`
  - `--step-title`: `clamp(1.875rem, 3vw, 2.75rem)`
  - `--step-head`: `clamp(1.375rem, 1.75vw, 1.625rem)`
  - `--step-body`: `1.0625rem` (17px)
  - `--step-small`: `0.875rem` (14px)
- 所有工程指标启用 `font-variant-numeric: tabular-nums`，所有标题启用 `text-wrap: balance` 且全端严格不超过 2 行。

## 4. 空间结构与左侧花廊系统

- **全站统一对称外边距**：`--gutter: clamp(20px, 3.5vw, 56px)`。
- **首屏（`#top`）**：完整 `100svh` 全出血视频舞台（`hero-canopy.mp4` + `hero-canopy-poster.jpg`），顶部悬浮居中白色半透明毛玻璃圆角胶囊导航（用户指定风格，高对比度深林炭黑字 + 胶囊形复制邮箱按钮），仅在左下文字下方叠加中性暗部护字蒙层，让上方花穹蓝天完整通透；无背景视频控制按钮（保留 `prefers-reduced-motion` 自动静止）。
- **跨缝连贯 S 型花廊系统（Zero `repeat-y`）**：
  - 首屏视频底缘衔接横向顶部垂挂花幔（`rose-top-garland.webp`），左上无缝汇入超长左侧连贯花墙（`rose-left-long.webp`），无切缝跨过概览区与 `edu_agent`；
  - `edu_agent` 与 `jsrev` 之间由连续 S 型波浪横藤桥（`rose-seam-bridge.webp`）从左横渡至右缘，无缝接入右侧专属攀援花墙（`rose-right-vine.webp`），跨缝贯通 `jsrev` 与 Agent 方法推演区；
  - 方法区与 Skills 交界处由镜像横藤桥回摆收轻，页脚以逆光大花特写（`rose-macro-backlit.webp`）收尾。移动端收敛隐藏两侧与横藤，保留首屏视频、轻垂顶幔与页脚大花。
- **页脚收束（`#contact`）**：采用大特写逆光月季（`rose-macro-backlit.webp`）贴左下收尾，与右侧深松联系区构成画册式终章。

## 5. 互动、动效与无障碍

- **核心实时互动（The Live Thing）**：`Agent 怎样把不确定变稳定`（`#method`）交互式链路推演面板，支持切换 4 条真实落地链路（多路混合 RAG、三层中间件自愈、`jsrev` 双引擎逆向、企业多源薪资自动核算），含完整键盘可达性与无 JS 默认内容兜底。
- **Skills 联动索引**：左侧 `sticky` 详情聚光栏 + 右侧 6 项无框列表；平板与手机端自动切换为行内手风琴展开。
- **渐进动效与减弱动态**：`IntersectionObserver` 错峰进场（`.js-ready` 渐进增强，无 JS 默认可见）、花廊轻量垂直视差、背景视频显式暂停/播放开关、`prefers-reduced-motion` 下自动暂停视频并关闭位移动效。

## 6. 资产来源与体积记录（Provenance）

所有视觉素材均为用户自有资产，并经 Pillow 裁切与无损品质优化（总图片体积由 26.0 MB 压缩至 1.04 MB）：
- `assets/media/hero-canopy.mp4` ← `assets/flowers/gemini_generated_video_f8f3e846.mp4`（用户自有仰拍月季花穹视频，1280×720，10s）
- `assets/media/hero-canopy-poster.jpg` ← 从 `hero-canopy.mp4` 抽取的 1280×720 真实首帧（298 KB）
- `assets/media/rose-arch-wall.webp` ← `assets/flowers/Gemini_Generated_Image_6417c9274c930a3b.png`（285 KB，原生 RGBA 透明）
- `assets/media/rose-macro-backlit.webp` ← `assets/flowers/Gemini_Generated_Image_6417c9274c930a3b (1).png`（264 KB，原生 RGBA 透明）
- `assets/media/rose-vine-mid.webp` ← `assets/flowers/Gemini_Generated_Image_6417c9274c930a3b (2).png`（279 KB，原生 RGBA 透明）
- `assets/media/rose-vine-slender.webp` ← `assets/flowers/Gemini_Generated_Image_6417c9274c930a3b (3).png`（216 KB，原生 RGBA 透明）
- `assets/media/edu-login.jpg` ← `assets/img/edu-login.jpg`（`edu_agent` 真实教务登录界面截图）
