# OH-Arsenal 品牌图标设计

## 设计理念

OH-Arsenal 是 ArkTS 状态管理与依赖注入框架，品牌图标需体现：
- ** Arsenal（军械库）**：工具集合、模块化、强大能力
- **ArkTS/HarmonyOS**：现代、科技感、蓝色系
- **状态管理**：流动、连接、响应式

## 核心图形

主标志采用 **六边形 + 箭头循环** 组合：
- 六边形：象征稳定、模块化、蜂巢结构（呼应 Arsenal）
- 内部箭头循环：象征状态流动、响应式更新、依赖注入闭环
- 渐变蓝色：#007DFF → #7C4DFF（品牌色阶）

## 图标清单

| 类别 | 文件 | 用途 | 尺寸 |
|------|------|------|------|
| **Logo** | logo-primary.svg | 主标志（竖版） | 512x512 |
| | logo-horizontal.svg | 横版（带文字） | 800x200 |
| | logo-icon.svg | 纯图标（无文字） | 512x512 |
| | logo-mono.svg | 单色版（深色背景） | 512x512 |
| **Favicon** | favicon.svg | 现代浏览器 | 自适应 |
| | favicon.ico | 传统浏览器兼容 | 16/32/48 |
| | apple-touch-icon.png | iOS 主屏 | 180x180 |
| | favicon-16x16.png | 小尺寸 | 16x16 |
| | favicon-32x32.png | 标准 | 32x32 |
| **PWA** | pwa-192x192.png | PWA 标准 | 192x192 |
| | pwa-512x512.png | PWA 标准 | 512x512 |
| | pwa-maskable-512x512.png | 自适应遮罩 | 512x512 |
| **Social** | og-image.png | Open Graph 分享 | 1200x630 |
| | twitter-card.png | Twitter 卡片 | 1200x600 |
| **UI** | ui-search.svg | 搜索图标 | 24x24 |
| | ui-theme-light.svg | 亮色主题 | 24x24 |
| | ui-theme-dark.svg | 暗色主题 | 24x24 |
| | ui-backtotop.svg | 返回顶部 | 24x24 |
| | ui-menu.svg | 菜单 | 24x24 |
| | ui-close.svg | 关闭 | 24x24 |

## 配色规范

- **主色**：#007DFF（HarmonyOS 蓝）
- **辅助色**：#7C4DFF（紫罗兰，渐变终点）
- **深色背景**：#161B22
- **浅色背景**：#FFFFFF
- **单色版**：#FFFFFF（深底）/ #007DFF（浅底）

## 使用规范

1. **最小尺寸**：图标版不小于 16x16，横版不小于 80x20
2. **安全边距**：图形周围保留 10% 空白
3. **背景适配**：深色背景用 mono 版，浅色背景用 primary 版
4. **禁止**：拉伸变形、更改配色、添加阴影/描边