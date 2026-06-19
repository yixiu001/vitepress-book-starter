---
layout: home

hero:
  name: Book Starter
  text: 可复用的 VitePress 写书脚手架
  tagline: content 负责写作，site 负责展示，scripts 负责同步。
  image:
    src: /logo.svg
    alt: Book Starter
  actions:
    - theme: brand
      text: 开始阅读
      link: /book/00-preface/
    - theme: alt
      text: 查看案例库
      link: /cases/

features:
  - title: 单一写作区
    details: 所有原始书稿、案例、Prompt、工具和术语都放在 content 目录。
  - title: 展示区隔离
    details: site 只承担 VitePress 展示职责，避免写作内容和站点配置混杂。
  - title: 自动同步
    details: docs:dev 和 docs:build 会先同步 content，再启动或构建站点。
---

