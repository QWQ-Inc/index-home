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
      copyrightNotice:
        "© 2026–present, QWQ Inc. or its affiliates. All rights reserved.",
      eeo:
        "QWQ Inc. or its affiliates is an equal opportunity employer and does not discriminate against protected veteran status, disability, or any other status protected by law. Veterans, military spouses, and individuals with disabilities are encouraged to apply. Where affiliates operate in jurisdictions outside the United States, the applicable local laws and regulations shall prevail.",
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
      copyrightNotice: "© 自2026起到现在, QWQ Inc. 或其联属公司。保留所有权利。",
      eeo:
        "QWQ Inc. 或其联属公司，是提供平等就业机会的雇主，不会对受保护的退伍军人身份、残障人士或其他依法受保护的身份抱有歧视。鼓励退伍军人、军人配偶和残障人士申请。对于美国以外的司法管辖区有联属公司关系的，以相关地区法律法规为准。",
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
      copyrightNotice: "© 自2026年起至今，QWQ Inc. 或其聯屬公司。保留所有權利。",
      eeo:
        "QWQ Inc. 或其聯屬公司，是提供平等就業機會的雇主，不會因受保護的退伍軍人身分、身心障礙者或其他依法受保護的身分而有所歧視。鼓勵退伍軍人、軍人配偶及身心障礙者提出申請。對於美國以外司法管轄區有聯屬公司關係者，以當地相關法律法規為準。",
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
      copyrightNotice:
        "© 2026年～現在 QWQ Inc. またはその関連会社。全ての権利を留保します。",
      eeo:
        "QWQ Inc. またはその関連会社は、機会均等の雇用主であり、保護対象の退役軍人としての地位、障害、その他法律で保護される地位を理由とする差別を行いません。退役軍人、軍人の配偶者、および障害のある方の応募を歓迎します。米国外の法域にある関連会社については、当該地域の関連法令が適用されます。",
    },
  },
};

export type Locale = keyof typeof site.locales;
export type SiteLink = (typeof site.links)[number];
