// =============================================================
//  站点内容配置 / Site content config
//  只需修改下面的内容即可更新官网，无需改动组件代码。
// =============================================================

export const site = {
  name: "QWQ Inc.",
  // 中文公司名
  cnName: "库哇库股份有限公司",
  // 平实的一句介绍（两句短句，陈述事实，不堆营销词）
  intro:
    "库哇库股份有限公司（QWQ Inc.）注册于美国特拉华州，做云计算、网络和软件。如果正好是你需要的，欢迎直接联系。",

  // 联系方式：CEO 直达
  contactLabel: "CEO 直达",
  email: "ruixu@wecom.qwq.us",

  // 社交 / 外部链接（href 留空自动隐藏）
  links: [
    { type: "mail", label: "Email", href: "mailto:ruixu@wecom.qwq.us" },
    { type: "x", label: "X", href: "" },
    { type: "github", label: "GitHub", href: "" },
  ],

  incorporation: "Incorporated in Delaware, U.S.A.",
};

export type SiteLink = (typeof site.links)[number];
