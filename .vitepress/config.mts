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
            { text: 'oh-core 错误边界与日志', link: '/api/core' },
            { text: 'oh-devtools 开发者工具', link: '/api/devtools' },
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
            { text: 'DevTools 面板示例', link: '/samples/devtools-panel' },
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
      {
        icon: {
          svg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M15.4791 4.97677C15.6201 4.89789 15.7691 4.8145 15.93 4.72314C15.9494 4.82848 15.9683 4.92046 15.9854 5.00383C16.0157 5.15091 16.0406 5.2719 16.0525 5.39144C16.1479 6.4296 16.6697 7.1933 17.4092 7.36527C18.4908 7.61639 19.5106 7.20133 20.06 6.28555C20.72 5.18673 20.4334 3.84099 19.3097 3.03098C16.1851 0.777435 12.7523 0.155888 9.05448 1.24127C1.08137 3.59371 -1.64675 13.3884 4.01196 19.3949C6.43291 21.9642 9.50695 23.0727 12.9963 22.9889C17.4663 22.8839 20.6857 20.6563 22.7408 16.7954C24.1978 14.0561 22.6139 11.0619 19.5805 10.4396C17.8481 10.0908 16.0765 9.97756 14.3137 10.103C13.7272 10.1594 13.1579 10.3325 12.6394 10.6124C12.0592 10.9135 11.8915 11.5383 11.9565 12.1575C12.0171 12.7217 12.4498 13.0601 12.965 13.1453C14.0024 13.3077 15.0522 13.402 16.1 13.4881C16.4032 13.5136 16.7093 13.5166 17.0149 13.5197C17.4534 13.5241 17.8912 13.5285 18.3187 13.5991C19.5385 13.8007 19.9574 14.7905 19.33 15.8495C19.1763 16.1041 18.9971 16.3424 18.7951 16.5607C17.9745 17.4632 16.9014 18.0981 15.7152 18.3827C13.55 18.9127 11.3827 18.9425 9.22755 18.2617C6.77347 17.4875 5.31042 15.6849 5.25902 13.2584C5.2398 11.7619 5.61972 10.2874 6.35969 8.9865C6.694 8.38013 6.87751 7.75562 6.82593 7.06851C6.80422 6.77557 6.79219 6.48231 6.77927 6.16716C6.77239 5.99944 6.76526 5.82551 6.75628 5.64214C7.00484 5.69431 7.25032 5.76016 7.49161 5.83943C8.43027 6.21622 9.35415 6.38811 10.3702 6.11155C10.9481 5.97335 11.5455 5.93511 12.1363 5.9985C13.0877 6.07606 14.0387 5.84361 14.847 5.33586C15.0488 5.2176 15.2539 5.10279 15.4791 4.97677Z" fill="#DA203E"/></svg>',
        },
        link: 'https://atomgit.com/dickeryang/oh-arsenal',
        ariaLabel: 'AtomGit',
      },
    ],

    editLink: {
      pattern: 'https://atomgit.com/dickeryang/oh-arsenal/edit/master/docs/:path',
      text: '在 AtomGit 上编辑此页',
    },
  },
})