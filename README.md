# QWQ Inc. — 官网 / Company Homepage

QWQ Inc.（美国特拉华州注册科技公司）官方网站。单屏、极简、"技术蓝图"风格的落地页，
基于 **Next.js 14 (App Router) + React 18 + TypeScript** 构建。

设计风格参考 xubainet.cn：浅色蓝白网格背景、居中卡片、彩色顶条、CSS 手绘地球、
等宽大写微标签、入场动画。

## 本地开发

```bash
npm install
npm run dev
```

打开 http://localhost:3000 查看效果。

## 常用命令

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动开发服务器（热更新） |
| `npm run build` | 生产环境构建 |
| `npm run start` | 启动生产服务器（需先 build） |

## 目录结构

```
app/
  layout.tsx      # 全局布局与 <head> metadata
  page.tsx        # 单屏首页
  globals.css     # 全部样式
components/
  Icons.tsx       # 内联 SVG 图标（邮箱 / X / GitHub）
lib/
  site.ts         # 站点文案配置（改这里即可更新内容）
```

## 修改网站内容

所有文案集中在 **`lib/site.ts`**，无需改动组件代码：

- `name` / `brandLabel` / `est` — 公司名、页眉小标签、成立年份
- `eyebrow` / `titleLine1` / `titleLine2` / `heroText` — 主视觉文案
- `index` — Hero 下方的大写索引词
- `coordinate` / `coverage` — 地球图形上的坐标文案
- `email` / `links` — 联系方式与社交链接（`href` 留空的链接会自动隐藏）
- `incorporation` — 页脚注册信息

## 部署

标准 Next.js 应用，可部署到 Vercel、Netlify 或任意 Node.js 服务器：

```bash
npm run build && npm run start
```

---

© QWQ Inc. Incorporated in Delaware, U.S.A.
