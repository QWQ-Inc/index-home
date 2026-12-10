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

  // 首页声援页 / Homepage advocacy
  // 照片与声明文字请由你方提供、核实后填入；留空处会显示占位，不会编造内容。
  justice: {
    name: "Jacky Liang",
    headline: "Justice for Jacky Liang",
    // 一句话副标题（你方提供）
    subline: "梁杰才",
    // 照片路径（放到 public/ 后填 "/jacky-liang.jpg" 之类；留空显示占位框）
    photo: "/jacky-liang.jpg",
    photoAlt: "梁杰才 Jacky Liang",
    // 声明 / 诉求（你方提供、核实后的文字；支持多段，每段一个字符串）
    statement: ["让那些未成年付出代价，那不是道歉能解决的。"] as string[],
    // 结尾口号 / 诉求
    closing: "为梁杰才讨回公道。",
  },

  // 社交 / 外部链接（href 留空自动隐藏）
  links: [
    { type: "x", label: "X", href: "https://x.com/qwqinc" },
    { type: "stripe", label: "Stripe", href: "https://stripe.com/@qwqus" },
    { type: "gleif", label: "LEI · GLEIF", href: "https://search.gleif.org/#/record/8945007YDXO7ENAKJC32" },
    { type: "github", label: "GitHub", href: "https://github.com/QWQ-Inc" },
  ],

  // 顺序即语言切换器的显示顺序。无浏览器匹配时默认 en。
  locales: {
    en: {
      htmlLang: "en",
      switchLabel: "EN",
      subName: "",
      intro:
        "QWQ Inc. is a technology company incorporated in Delaware, U.S.A. We build cloud, networking and software. If that's what you need, reach out directly.",
      contactLabel: "Direct to CEO",
      addressLabel: "Address",
      phoneLabel: "Phone",
      regLabel: "Reg. No.",
      leiLabel: "LEI",
    },
    zh: {
      htmlLang: "zh-CN",
      switchLabel: "简",
      subName: "库哇库股份有限公司",
      intro:
        "库哇库股份有限公司（QWQ Inc.）注册于美国特拉华州，做云计算、网络和软件。如果正好是你需要的，欢迎直接联系。",
      contactLabel: "CEO 直达",
      addressLabel: "地址",
      phoneLabel: "电话",
      regLabel: "注册编号",
      leiLabel: "LEI",
    },
    "zh-Hant": {
      htmlLang: "zh-Hant",
      switchLabel: "繁",
      subName: "庫哇庫股份有限公司",
      intro:
        "庫哇庫股份有限公司（QWQ Inc.）註冊於美國德拉瓦州，從事雲端運算、網路與軟體。如果正好是你需要的，歡迎直接聯繫。",
      contactLabel: "CEO 直達",
      addressLabel: "地址",
      phoneLabel: "電話",
      regLabel: "註冊編號",
      leiLabel: "LEI",
    },
    ja: {
      htmlLang: "ja",
      switchLabel: "日",
      subName: "",
      intro:
        "QWQ Inc. は米国デラウェア州で登記されたテクノロジー企業です。クラウド、ネットワーク、ソフトウェアを手がけています。ご入用でしたら、お気軽にご連絡ください。",
      contactLabel: "CEO 直通",
      addressLabel: "住所",
      phoneLabel: "電話",
      regLabel: "登記番号",
      leiLabel: "LEI",
    },
  },
};

export type Locale = keyof typeof site.locales;
export type SiteLink = (typeof site.links)[number];
