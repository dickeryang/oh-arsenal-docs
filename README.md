# OH-Arsenal 文档站

> [OH-Arsenal](https://atomgit.com/dickeryang/oh-arsenal) 官方文档网站 — ArkTS 高性能响应式状态管理与依赖注入框架

[![AtomGit](https://img.shields.io/badge/AtomGit-仓库-blue)](https://atomgit.com/dickeryang/oh-arsenal)
[![GitHub](https://img.shields.io/badge/GitHub-镜像-lightgrey)](https://github.com/dickeryang/oh-arsenal)
[![VitePress](https://img.shields.io/badge/VitePress-1.6.4-646EFF)](https://vitepress.dev/)
[![License](https://img.shields.io/badge/license-Apache--2.0-green)](https://atomgit.com/dickeryang/oh-arsenal/blob/master/LICENSE)

---

## 📖 项目说明

本仓库是 OH-Arsenal 的**文档站源码**，基于 [VitePress](https://vitepress.dev/) 构建，包含：

- 快速开始指南、架构设计、最佳实践
- 四大模块 API 参考（oh-inject / oh-state / oh-bridge / oh-persist）
- 三个实战示例（计数器 / 待办清单 / 电商首页）
- 完整品牌图标体系（Logo / Favicon / PWA / 社交分享图 / UI 图标）

> **注意**：本仓库的 `api/`、`guide/`、`samples/`、`roadmap.md`、`changelog.md` 等文档内容**由同步脚本从源仓库生成**，不直接在此仓库编辑。文档源文件位于 [oh-arsenal/docs](https://atomgit.com/dickeryang/oh-arsenal/tree/master/docs)。

---

## 🚀 本地开发

### 环境要求

| 工具 | 版本 |
|------|------|
| Node.js | ≥ 18 |
| npm | ≥ 9 |

### 快速开始

```bash
# 1. 克隆仓库（需与 oh-arsenal 源仓库同级目录）
git clone https://atomgit.com/dickeryang/oh-arsenal-docs.git
cd oh-arsenal-docs

# 2. 安装依赖
npm install

# 3. 启动开发服务器（自动同步源仓库文档）
npm run docs:dev
```

访问 `http://localhost:5173` 预览。

### 可用命令

| 命令 | 说明 |
|------|------|
| `npm run docs:dev` | 启动开发服务器（含文档同步 + HMR 热更新） |
| `npm run docs:build` | 构建静态站点到 `.vitepress/dist/` |
| `npm run docs:preview` | 本地预览构建产物 |
| `npm run docs:sync` | 仅执行文档同步（不同步启动服务） |

---

## 🔄 文档同步机制

文档内容采用**单一来源**设计，避免双份维护：

```
oh-arsenal/docs/          （源仓库，唯一编辑入口）
    │
    │  scripts/sync-docs.sh（构建/dev 前自动执行）
    ▼
oh-arsenal-docs/          （本仓库，生成产物，.gitignore 排除）
    ├── api/*.md           ← docs/api/
    ├── guide/*.md         ← docs/guide/
    ├── guide/img/*.svg    ← docs/guide/img/
    ├── samples/*.md        ← samples/*/README.md
    ├── roadmap.md         ← ROADMAP.md
    └── changelog.md        ← CHANGELOG.md
```

**编辑文档的正确方式**：修改 [oh-arsenal 源仓库](https://atomgit.com/dickeryang/oh-arsenal) 中 `docs/` 下的文件，本仓库下次构建时自动同步。

**目录约定**：本仓库需与 `oh-arsenal` 源仓库位于**同一父目录**下：

```
parent-dir/
├── oh-arsenal/          # 源仓库
└── oh-arsenal-docs/    # 文档站（本仓库）
```

---

## 🎨 主题与品牌

- **框架**：VitePress 1.6.4（Vue3 + Vite）
- **品牌色**：HarmonyOS 蓝 `#007DFF` → 紫罗兰 `#7C4DFF` 渐变
- **自定义主题**：`.vitepress/theme/custom.css`（暗色模式 / 组件美化 / 响应式）
- **搜索**：MiniSearch 中文本地全文检索（构建时索引，纯客户端）
- **图标体系**：`public/icons/`（详见 [ICON_DESIGN.md](public/icons/ICON_DESIGN.md)）

---

## 📁 仓库结构

```
oh-arsenal-docs/
├── .vitepress/
│   ├── config.mts        # 站点配置（导航/侧边栏/搜索/OG 元标签）
│   └── theme/
│       ├── index.ts     # 主题入口
│       └── custom.css   # 自定义主题样式（590 行）
├── public/
│ ├── icons/             # 品牌图标体系（34 个资产）
│ │   ├── logo/          # Logo（4 SVG）
│ │   ├── favicon/        # favicon（9 文件）
│ │   ├── pwa/           # PWA 图标（5 文件）
│ │   ├── social/        # 社交分享图（4 文件）
│ │   └── ui/            # UI 功能图标（9 SVG）
│ └── manifest.webmanifest # PWA manifest
├── scripts/
│ └── sync-docs.sh      # 文档同步脚本
├── index.md              # 首页（本仓库直接维护）
├── package.json
└── .gitignore            # 排除同步生成的文档
```

---

## 🔗 相关仓库

| 仓库 | 地址 | 说明 |
|------|------|------|
| **OH-Arsenal（源）** | https://atomgit.com/dickeryang/oh-arsenal | 框架源码 + 文档源文件 |
| **OH-Arsenal（GitHub 镜像）** | https://github.com/dickeryang/oh-arsenal | 源码镜像 |
| **文档站（本仓库）** | https://atomgit.com/dickeryang/oh-arsenal-docs | VitePress 文档站 |
| **文档站（GitHub 镜像）** | https://github.com/dickeryang/oh-arsenal-docs | 文档站镜像 |

---

## 📄 许可证

本项目文档采用 [Apache License 2.0](https://atomgit.com/dickeryang/oh-arsenal/blob/master/LICENSE) 开源，与 OH-Arsenal 主项目保持一致。

---

**Made with ❤️ for OpenHarmony Community**