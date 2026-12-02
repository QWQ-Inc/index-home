// =============================================================
//  站点内容配置 / Site content config
//  公共信息在顶层，分语言文案在 locales 下。改这里即可更新两种语言。
// =============================================================

export const site = {
  name: "QWQ Inc.",
  email: "ruixu@wecom.qwq.us",
  phone: "+1-213-998-2166",
  address: "8 The Green, Suite 13589, Dover, DE 19901, U.S.A.",
  regNo: "10635829",
  lei: "8945007YDXO7ENAKJC32",
  leiUrl: "https://search.gleif.org/#/record/8945007YDXO7ENAKJC32",
  incorporation: "Incorporated in Delaware, U.S.A.",

  // 首页全屏纪念 / Homepage tribute
  tribute: {
    name: "Warren Buffett",
    dates: "1930—2026",
    photo: "/warren-buffett.jpg",
    photoAlt: "Warren Buffett",
    quote:
      "When you help someone in any of thousands of ways, you help the world. Kindness is costless but also priceless.",
  },

  // 社交 / 外部链接（href 留空自动隐藏）
  links: [
    { type: "x", label: "X", href: "https://x.com/qwqinc" },
    { type: "stripe", label: "Stripe", href: "https://stripe.com/@qwqus" },
    { type: "gleif", label: "LEI · GLEIF", href: "https://search.gleif.org/#/record/8945007YDXO7ENAKJC32" },
    { type: "github", label: "GitHub", href: "https://github.com/QWQ-Inc" },
  ],

  locales: {
    zh: {
      htmlLang: "zh-CN",
      subName: "库哇库股份有限公司",
      intro:
        "库哇库股份有限公司（QWQ Inc.）注册于美国特拉华州，做云计算、网络和软件。如果正好是你需要的，欢迎直接联系。",
      contactLabel: "CEO 直达",
      addressLabel: "地址",
      phoneLabel: "电话",
      regLabel: "注册编号",
      leiLabel: "LEI",
      // 指向另一种语言
      other: { label: "EN", href: "/en", aria: "Switch to English" },
    },
    en: {
      htmlLang: "en",
      subName: "",
      intro:
        "QWQ Inc. is a technology company incorporated in Delaware, U.S.A. We build cloud, networking and software. If that's what you need, reach out directly.",
      contactLabel: "Direct to CEO",
      addressLabel: "Address",
      phoneLabel: "Phone",
      regLabel: "Reg. No.",
      leiLabel: "LEI",
      other: { label: "中文", href: "/company", aria: "切换到中文" },
    },
  },
};

export type Locale = keyof typeof site.locales;
export type SiteLink = (typeof site.links)[number];
