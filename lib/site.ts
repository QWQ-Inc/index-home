// =============================================================
//  站点内容配置 / Site content config
//  只需修改下面的内容即可更新官网，无需改动组件代码。
//  Edit the values below to update the site; no component changes needed.
// =============================================================

export const site = {
  // 公司名称
  name: "QWQ Inc.",
  // 品牌小标签（页眉右上角风格的大写短语）
  brandLabel: "SOFTWARE STUDIO / DELAWARE",
  // 成立年份标记
  est: "EST. 2024",

  // Hero 区
  eyebrow: "连接，不止于想象",
  titleLine1: "好的产品",
  titleLine2: "连接世界", // 第二行带渐变
  heroText:
    "QWQ Inc. 是一家注册于美国特拉华州的科技公司，专注云计算、网络与智能软件，让每一个好想法抵达值得连接的人。",
  // Hero 下方的大写索引词
  index: ["CLOUD", "NETWORK", "SOFTWARE"],

  // 地球图形上的坐标 / 文案
  coordinate: "39°N",
  coverage: "WORLDWIDE",

  // 联系方式
  email: "hello@qwq.inc",
  // 社交 / 外部链接（把 href 换成你的真实地址即可；留空的会自动隐藏）
  links: [
    { type: "mail", label: "Email", href: "mailto:hello@qwq.inc" },
    { type: "x", label: "X", href: "" },
    { type: "github", label: "GitHub", href: "" },
  ],

  // 页脚
  incorporation: "Incorporated in Delaware, U.S.A.",
};

export type SiteLink = (typeof site.links)[number];
