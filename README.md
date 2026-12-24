# QWQ Inc. — index-home

QWQ Inc.（库哇库股份有限公司）官网首页。极简、单屏、多语言（EN / 简 / 繁 / 日），
按浏览器语言自动切换，静态生成。

The official homepage of QWQ Inc. — minimal, single-screen, multilingual
(EN / 简 / 繁 / 日) with browser-based language detection, statically generated.

## 技术栈 / Stack

- [Next.js](https://nextjs.org/) 14 (App Router) + React 18 + TypeScript
- 纯静态预渲染，无外部后端 / Static prerender, no backend

## 本地运行 / Local development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # 生产构建 / production build
npm start       # 启动已构建产物 / serve the build
```

## 目录结构 / Structure

```
app/            路由与布局 / routes & layout (page.tsx, buffett/, layout.tsx)
components/     UI 组件 / components (Landing, Memorial, Icons …)
lib/site.ts     全部文案与公司信息（改这里即可）/ all copy & company data
public/         图片与字标 / images & wordmarks
next.config.mjs 缓存头 + 构建期注入 commit 哈希 / cache headers + build commit hash
```

> 几乎所有内容都集中在 **`lib/site.ts`**，改文案、联系方式、链接只动这一个文件。
> Nearly all content lives in **`lib/site.ts`** — edit copy, contacts and links there.

## 作为模板使用 / Using this as a template

本站代码以 **MPL-2.0** 开源，欢迎其他公司拿去做自己的站点。复用时请：

The code is open source under **MPL-2.0**; other companies are welcome to build
their own site from it. When you do:

1. 替换 `lib/site.ts` 里的全部文案与公司信息 / replace all copy & company data in `lib/site.ts`
2. 换掉 `public/` 下的字标与图片 / swap the wordmarks and images in `public/`
3. 阅读 [`NOTICE.md`](./NOTICE.md)——QWQ 品牌、专有内容与第三方图片**不在**开源授权内，必须移除或替换

## 许可 / License

- 源代码 / Source code: [MPL-2.0](./LICENSE)
- 品牌、文案与第三方素材 / Brand, copy & third-party assets: 见 / see [`NOTICE.md`](./NOTICE.md)（保留所有权利 / all rights reserved）

贡献见 / Contributing: [`CONTRIBUTING.md`](./CONTRIBUTING.md)
