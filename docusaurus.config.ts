import { themes as prismThemes } from 'prism-react-renderer'
import type { Config } from '@docusaurus/types'
import type * as Preset from '@docusaurus/preset-classic'
import changelogJsonPlugin from './plugins/changelog-json-plugin'
import oauthClientMetadataPlugin from './plugins/oauth-client-metadata-plugin'

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'DesireCore Docs',
  tagline: 'DesireCore 官方文档',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true,
  },

  headTags: [
    {
      tagName: 'meta',
      attributes: {
        name: 'algolia-site-verification',
        content: '55C74A6868CDD87B',
      },
    },
  ],

  url: 'https://docs.desirecore.com',
  baseUrl: '/',

  organizationName: 'desirecore',
  projectName: 'docs',

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans', 'en'],
    localeConfigs: {
      'zh-Hans': { label: '中文' },
      en: { label: 'English' },
    },
  },

  markdown: {
    mermaid: true,
  },
  themes: ['@docusaurus/theme-mermaid'],

  plugins: [changelogJsonPlugin, oauthClientMetadataPlugin],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/desirecore/docs/edit/main/',
          routeBasePath: '/',
          // 达摩院更新说明保留在私有发布流程，不进入公共文档路由或客户端包。
          // 保留 Docusaurus 3.9.2 默认排除规则；此 glob 对两种文档语言生效。
          exclude: [
            '**/_*.{js,jsx,ts,tsx,md,mdx}',
            '**/_*/**',
            '**/*.test.{js,jsx,ts,tsx}',
            '**/__tests__/**',
            '05-more/12-oem-changelog/**',
          ],
          sidebarCollapsible: true,
          sidebarCollapsed: true,
        },
        blog: false,
        sitemap: {
          // Search results are intentionally noindex and must not be advertised.
          ignorePatterns: ['**/search'],
          // Derive meaningful modification dates from each document's Git history.
          lastmod: 'date',
          // Google ignores these hints; omit identical values on every URL.
          changefreq: null,
          priority: null,
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'DesireCore',
      logo: {
        alt: 'DesireCore Logo',
        src: 'img/icon.png',
      },
      items: [
        // ===== 左侧 =====
        {
          to: '/',
          label: '文档首页',
          position: 'left',
          activeBaseRegex: '^/$',
        },
        {
          to: '/getting-started',
          label: '快速上手',
          position: 'left',
        },
        {
          to: '/user-guide',
          label: '功能指南',
          position: 'left',
        },
        {
          to: '/use-cases',
          label: '应用场景',
          position: 'left',
        },
        {
          to: '/concepts',
          label: '概念解析',
          position: 'left',
        },
        {
          to: '/faq',
          label: '常见问题',
          position: 'left',
        },
        {
          to: '/more',
          label: '更多',
          position: 'left',
        },
        {
          to: '/api',
          label: 'API',
          position: 'left',
        },
        // ===== 右侧 =====
        {
          type: 'search',
          position: 'right',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          href: 'https://www.desirecore.cn',
          label: '官网',
          position: 'right',
          customProps: {
            localeHrefs: {
              en: 'https://www.desirecore.com',
            },
          },
        },
        {
          href: 'https://github.com/desirecore/docs',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '文档',
          items: [
            { label: '快速上手', to: '/getting-started' },
            { label: '功能指南', to: '/user-guide' },
            { label: '应用场景', to: '/use-cases' },
          ],
        },
        {
          title: '资源',
          items: [
            { label: '概念解析', to: '/concepts' },
            { label: '更多', to: '/more' },
            { label: '常见问题', to: '/faq' },
            { label: '集成与 API', to: '/api' },
          ],
        },
        {
          title: '社区',
          items: [
            { label: '官方网站', href: 'https://www.desirecore.com' },
            { label: '文档仓库', href: 'https://github.com/desirecore/docs' },
          ],
        },
        {
          title: '法律声明',
          items: [
            { label: '隐私政策', to: '/privacy' },
            { label: '使用条款', to: '/terms' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Yunnan Solar Corona Technology Co., Ltd. All rights reserved.`,
    },
    algolia: {
      appId: '68TB6NUYVW',
      apiKey: 'd22553216ab4cff9ec3a7d146b0572c4',
      indexName: 'DesireCore Docs',
      contextualSearch: true,
      askAi: 'giKzdtAUC3FW',
    },
    mermaid: {
      options: {
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", system-ui, sans-serif',
        themeVariables: { fontSize: '15px' },
        // Apply font weight during Mermaid's label measurement as well as display.
        themeCSS: '.nodeLabel { font-weight: 500; }',
        flowchart: {
          useMaxWidth: false,
          curve: 'basis',
          padding: 9,
          diagramPadding: 24,
          nodeSpacing: 26,
          rankSpacing: 32,
          wrappingWidth: 320,
        },
      },
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
}

export default config
