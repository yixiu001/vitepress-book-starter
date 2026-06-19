# VitePress Book Starter

这是一个可复用的 VitePress 写书脚手架，适合 clone 后直接开始一本新书。

## 目录分工

- `content`：唯一写作区。书稿、案例、Prompt、工具、术语和图片素材都写在这里。
- `site`：VitePress 展示区。只放站点首页、配置、主题和 public 静态资源。
- `scripts`：自动化脚本区。当前包含内容同步脚本。

## 开始一本新书

```bash
git clone <your-repo-url> my-new-book
cd my-new-book
npm install
npm run docs:dev
```

然后在 `content` 目录中写作：

- `content/book`：书籍正文
- `content/cases`：案例库
- `content/prompts`：Prompt 库
- `content/tools`：工具库
- `content/glossary`：术语表
- `content/assets/images`：图片素材

## 内容同步

运行以下命令会把 `content` 中的内容同步到 `site`：

```bash
npm run docs:sync
```

`docs:dev` 和 `docs:build` 会自动先执行同步：

```bash
npm run docs:dev
npm run docs:build
```

同步范围包括：

- `book`
- `cases`
- `prompts`
- `tools`
- `glossary`
- `assets`

同步脚本不会复制 `node_modules`，也不会删除 `site/.vitepress`、`site/index.md`、`site/public`。

## 写作约定

所有原始写作内容都应该放在 `content` 目录。不要直接在 `site/book`、`site/cases`、`site/prompts`、`site/tools`、`site/glossary` 或 `site/assets` 中改内容，因为这些目录会在同步时由 `content` 覆盖。

## 常用命令

```bash
npm run docs:sync
npm run docs:dev
npm run docs:build
npm run docs:preview
```

