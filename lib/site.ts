// =============================================================
//  站点内容配置 / Site content config
//  只需修改下面的内容即可更新官网，无需改动组件代码。
//  Edit the values below to update the site; no component changes needed.
// =============================================================

export const site = {
  // 公司名称
  name: "QWQ Inc.",
  // 页眉右上角的注册信息胶囊
  badge: "EST. 2024 · DELAWARE",

  // Hero 区
  kicker: "CLOUD · NETWORK · SOFTWARE",
  titleLine1: "好的产品，",
  titleLine2: "连接世界", // 带绿→黄渐变
  englishLine: "We build software that connects the world.",
  heroText:
    "QWQ Inc. 是一家注册于美国特拉华州的科技公司，专注云计算、网络与智能软件，让每一个好想法抵达值得连接的人。",

  // 行动按钮
  ctaPrimary: { label: "联系我们", href: "mailto:hello@qwq.inc" },
  ctaSecondary: { label: "了解更多", href: "#about" },

  // 能力标签（Hero 下方的小胶囊）
  capabilities: ["弹性云计算", "全球网络", "智能软件", "安全合规"],

  // 联系方式
  email: "hello@qwq.inc",
  // 社交 / 外部链接（把 href 换成真实地址即可；留空的会自动隐藏）
  links: [
    { type: "mail", label: "Email", href: "mailto:hello@qwq.inc" },
    { type: "x", label: "X", href: "" },
    { type: "github", label: "GitHub", href: "" },
  ],

  // 页脚
  incorporation: "Incorporated in Delaware, U.S.A.",
};

export type SiteLink = (typeof site.links)[number];
