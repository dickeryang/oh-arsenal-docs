import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'OH-Arsenal',
  description: 'ArkTS 高性能响应式状态管理与依赖注入框架 — 填补 OpenHarmony 生态空白',
  lastUpdated: true,
  cleanUrls: true,
  // 排除非文档内容目录
  srcExclude: ['scripts/**', 'node_modules/**'],
  // 自定义 404 页
  rewrites: {
    '404.md': '404.html',
  },

  head: [
    // favicon 全套（现代浏览器 + 传统兼容 + iOS）
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/icons/favicon/favicon.svg' }],
    ['link', { rel: 'alternate icon', type: 'image/x-icon', href: '/icons/favicon/favicon.ico' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/icons/favicon/apple-touch-icon.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/icons/favicon/favicon-32x32.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/icons/favicon/favicon-16x16.png' }],
    // PWA 图标
    ['link', { rel: 'manifest', href: '/manifest.webmanifest' }],
    // 主题色与生成器
    ['meta', { name: 'theme-color', content: '#007DFF' }],
    ['meta', { name: 'generator', content: 'VitePress' }],
    // Open Graph 社交分享
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'OH-Arsenal — ArkTS 状态管理与依赖注入框架' }],
    ['meta', { property: 'og:description', content: '填补 OpenHarmony 生态空白：状态管理 + 依赖注入 + 事件总线 + 持久化' }],
    ['meta', { property: 'og:image', content: '/icons/social/og-image.png' }],
    ['meta', { property: 'og:url', content: 'https://atomgit.com/dickeryang/oh-arsenal-docs' }],
    // Twitter Card
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: '/icons/social/twitter-card.png' }],
  ],

  themeConfig: {
    logo: '/icons/logo/logo-icon.svg',
    siteTitle: 'OH-Arsenal',

    nav: [
      { text: '首页', link: '/' },
      { text: '指南', link: '/guide/getting-started' },
      { text: 'API', link: '/api/inject' },
      { text: '路线图', link: '/roadmap' },
      {
        text: '生态',
        items: [
          { text: 'AtomGit 仓库', link: 'https://atomgit.com/dickeryang/oh-arsenal' },
          { text: 'GitHub 镜像', link: 'https://github.com/dickeryang/oh-arsenal' },
          { text: 'OpenHarmony 社区', link: 'https://gitee.com/openharmony/community' },
        ],
      },
    ],

    sidebar: {
      '/guide/': [
        {
          text: '入门',
          items: [
            { text: '快速开始', link: '/guide/getting-started' },
            { text: '架构设计', link: '/guide/architecture' },
            { text: '最佳实践', link: '/guide/best-practices' },
          ],
        },
      ],
      '/api/': [
        {
          text: 'API 参考',
          items: [
            { text: 'oh-inject 依赖注入', link: '/api/inject' },
            { text: 'oh-state 状态管理', link: '/api/state' },
            { text: 'oh-bridge 事件总线', link: '/api/bridge' },
            { text: 'oh-persist 持久化', link: '/api/persist' },
          ],
        },
      ],
      '/samples/': [
        {
          text: '实战示例',
          items: [
            { text: '计数器示例', link: '/samples/counter' },
            { text: '待办清单示例', link: '/samples/todo-list' },
            { text: '电商首页示例', link: '/samples/e-commerce' },
          ],
        },
      ],
      '/community-guide': [
        {
          text: '社区与关于',
          items: [
            { text: '社区指南', link: '/community-guide' },
            { text: '开发路线图', link: '/roadmap' },
            { text: '变更日志', link: '/changelog' },
          ],
        },
      ],
      '/roadmap': [
        {
          text: '社区与关于',
          items: [
            { text: '社区指南', link: '/community-guide' },
            { text: '开发路线图', link: '/roadmap' },
            { text: '变更日志', link: '/changelog' },
          ],
        },
      ],
      '/changelog': [
        {
          text: '社区与关于',
          items: [
            { text: '社区指南', link: '/community-guide' },
            { text: '开发路线图', link: '/roadmap' },
            { text: '变更日志', link: '/changelog' },
          ],
        },
      ],
    },

    outline: {
      level: [2, 3],
      label: '本页目录',
    },
    docFooter: {
      prev: '上一页',
      next: '下一页',
    },
    lastUpdated: {
      text: '最后更新',
      formatOptions: { dateStyle: 'short', timeStyle: 'short' },
    },
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',

    // 中文本地全文搜索（MiniSearch，构建时生成索引，纯客户端检索）
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          searchOptions: {
            // 中文文档：关闭短词模糊匹配减少误报，标题加权提升相关性
            fuzzy: (term) => (term.length > 3 ? 0.2 : false),
            prefix: true,
            boost: { title: 4, text: 2, titles: 1 },
          },
        },
      },
      locales: {
        zh: {
          placeholder: '搜索文档',
          button: {
            buttonText: '搜索文档',
            buttonLabel: '搜索',
            buttonAriaLabel: '搜索文档',
          },
          translations: {
            button: {
              buttonText: '搜索文档',
              buttonLabel: '搜索',
              buttonAriaLabel: '搜索文档',
            },
            search: {
              suggestions: {
                noText: '无结果',
              },
            },
          },
        },
      },
    },

    footer: {
      message: 'Apache License 2.0 | Made with ❤️ for OpenHarmony Community',
      copyright: `Copyright © 2026 行者`,
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/dickeryang/oh-arsenal' },
      { icon: 'gitlab', link: 'https://atomgit.com/dickeryang/oh-arsenal' },
    ],

    editLink: {
      pattern: 'https://atomgit.com/dickeryang/oh-arsenal/edit/master/docs/:path',
      text: '在 AtomGit 上编辑此页',
    },
  },
})