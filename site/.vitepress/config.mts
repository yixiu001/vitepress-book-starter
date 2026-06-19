import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Book Starter',
  description: 'A reusable VitePress book writing starter.',
  lang: 'zh-CN',
  srcDir: '.',
  cleanUrls: true,
  themeConfig: {
    logo: '/logo.svg',
    search: {
      provider: 'local'
    },
    nav: [
      { text: '首页', link: '/' },
      { text: '开始阅读', link: '/book/00-preface/' },
      { text: '案例库', link: '/cases/' },
      { text: 'Prompt库', link: '/prompts/' },
      { text: '工具库', link: '/tools/' },
      { text: '术语表', link: '/glossary/' }
    ],
    sidebar: [
      {
        text: '书籍目录',
        items: [
          { text: '前言', link: '/book/00-preface/' },
          { text: '第一章：章节标题', link: '/book/01-chapter/' },
          { text: '第二章：章节标题', link: '/book/02-chapter/' },
          { text: '附录', link: '/book/99-appendix/' }
        ]
      },
      {
        text: '案例库',
        items: [{ text: '案例库首页', link: '/cases/' }]
      },
      {
        text: 'Prompt库',
        items: [{ text: 'Prompt库首页', link: '/prompts/' }]
      },
      {
        text: '工具库',
        items: [{ text: '工具库首页', link: '/tools/' }]
      },
      {
        text: '术语表',
        items: [{ text: '术语表首页', link: '/glossary/' }]
      }
    ],
    socialLinks: []
  }
})

