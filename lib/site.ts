// =============================================================
//  站点内容配置 / Site content config
//  只需修改下面的内容即可更新官网，无需改动组件代码。
// =============================================================

export const site = {
  name: "QWQ Inc.",
  headerMeta: "DELAWARE, USA — EST. 2024",

  // Hero
  eyebrow: "TECHNOLOGY COMPANY / 科技公司",
  headlineLine1: "好的软件，",
  headlineLead: "值得", // 高亮前
  headlineMark: "认真做", // 黄色高亮
  headlineTail: "。",
  lead:
    "QWQ Inc. 注册于美国特拉华州，专注云计算、网络与智能软件——把复杂留给我们，把简单交给你。",
  ctaPrimary: { label: "联系我们", href: "mailto:hello@qwq.inc" },
  email: "hello@qwq.inc",

  // 右侧绿色色块
  panelTag: "QWQ INC. © 2024",
  panelLines: ["Cloud.", "Network.", "Software."],
  panelFoot: "WILMINGTON · DELAWARE · USA",

  // 编号索引
  services: [
    { no: "01", name: "云计算" },
    { no: "02", name: "网络" },
    { no: "03", name: "软件" },
    { no: "04", name: "安全" },
  ],

  // 社交 / 外部链接（href 留空自动隐藏）
  links: [
    { type: "mail", label: "Email", href: "mailto:hello@qwq.inc" },
    { type: "x", label: "X", href: "" },
    { type: "github", label: "GitHub", href: "" },
  ],

  incorporation: "Incorporated in Delaware, U.S.A.",
};

export type SiteLink = (typeof site.links)[number];
