// =============================================================
//  站点内容配置 / Site content config
//  只需修改下面的内容即可更新官网，无需改动组件代码。
// =============================================================

export const site = {
  name: "QWQ Inc.",
  // 主标语（工整短句）
  slogan: "化繁为简，连接世界",
  // 能力小标（安静的一行）
  tagline: "CLOUD · NETWORK · SOFTWARE",
  // 公司定位行
  locale: "A technology company · Incorporated in Delaware, U.S.A.",
  // 公司简介
  description:
    "QWQ Inc. 是一家注册于美国特拉华州的科技公司，专注云计算、网络与智能软件。我们把复杂的技术打磨成简单好用的产品，让每一次连接更可靠。",
  email: "hello@qwq.inc",

  // 社交 / 外部链接（href 留空自动隐藏）
  links: [
    { type: "mail", label: "Email", href: "mailto:hello@qwq.inc" },
    { type: "x", label: "X", href: "" },
    { type: "github", label: "GitHub", href: "" },
  ],

  incorporation: "Incorporated in Delaware, U.S.A.",
};

export type SiteLink = (typeof site.links)[number];
