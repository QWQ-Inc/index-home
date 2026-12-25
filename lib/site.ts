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
  repoUrl: "https://github.com/QWQ-Inc/index-home",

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

  // 语言下拉里每项的「母语名 + 英文名」。code 必须对应 locales 的键。
  // 显示顺序即此数组顺序。
  languages: [
    { code: "en", native: "English", name: "English" },
    { code: "zh", native: "简体中文", name: "Simplified Chinese" },
    { code: "zh-Hant", native: "繁體中文", name: "Traditional Chinese" },
    { code: "ja", native: "日本語", name: "Japanese" },
  ],

  // 顺序即语言切换器的显示顺序。无浏览器匹配时默认 en。
  locales: {
    en: {
      htmlLang: "en",
      switchLabel: "EN",
      langLabel: "Language",
      subName: "",
      intro:
        "QWQ Inc. is a technology company incorporated in Delaware, U.S.A. We build cloud, networking and software. If that's what you need, reach out directly.",
      contactLabel: "Direct to CEO",
      addressLabel: "Address",
      phoneLabel: "Phone",
      regLabel: "Reg. No.",
      leiLabel: "LEI",
      menuLabel: "Menu",
      closeLabel: "Close",
      nav: [
        { title: "Company", items: ["About Us", "Business Overview"] },
        { title: "Investors & Media", items: ["Investor Relations", "Media Resources"] },
        { title: "Compliance & Contact", items: ["Integrity & Compliance", "Contact"] },
      ],
      copyrightNotice:
        "© 2026–present, QWQ Inc. or its affiliates. All rights reserved.",
      eeo:
        "QWQ Inc. or its affiliates is an equal opportunity employer and does not discriminate against protected veteran status, disability, or any other status protected by law. Veterans, military spouses, and individuals with disabilities are encouraged to apply. Where affiliates operate in jurisdictions outside the United States, the applicable local laws and regulations shall prevail.",
    },
    zh: {
      htmlLang: "zh-CN",
      switchLabel: "简",
      langLabel: "语言",
      subName: "库哇库股份有限公司",
      intro:
        "库哇库股份有限公司（QWQ Inc.）注册于美国特拉华州，做云计算、网络和软件。如果正好是你需要的，欢迎直接联系。",
      contactLabel: "CEO 直达",
      addressLabel: "地址",
      phoneLabel: "电话",
      regLabel: "注册编号",
      leiLabel: "LEI",
      menuLabel: "菜单",
      closeLabel: "关闭",
      nav: [
        { title: "公司", items: ["关于我们", "业务概览"] },
        { title: "投资者与媒体", items: ["投资者关系", "媒体资源"] },
        { title: "合规与联系", items: ["廉政合规", "联系方式"] },
      ],
      copyrightNotice: "© 自2026起到现在, QWQ Inc. 或其联属公司。保留所有权利。",
      eeo:
        "QWQ Inc. 或其联属公司，是提供平等就业机会的雇主，不会对受保护的退伍军人身份、残障人士或其他依法受保护的身份抱有歧视。鼓励退伍军人、军人配偶和残障人士申请。对于美国以外的司法管辖区有联属公司关系的，以相关地区法律法规为准。",
    },
    "zh-Hant": {
      htmlLang: "zh-Hant",
      switchLabel: "繁",
      langLabel: "語言",
      subName: "庫哇庫股份有限公司",
      intro:
        "庫哇庫股份有限公司（QWQ Inc.）註冊於美國德拉瓦州，從事雲端運算、網路與軟體。如果正好是你需要的，歡迎直接聯繫。",
      contactLabel: "CEO 直達",
      addressLabel: "地址",
      phoneLabel: "電話",
      regLabel: "註冊編號",
      leiLabel: "LEI",
      menuLabel: "選單",
      closeLabel: "關閉",
      nav: [
        { title: "公司", items: ["關於我們", "業務概覽"] },
        { title: "投資者與媒體", items: ["投資者關係", "媒體資源"] },
        { title: "合規與聯絡", items: ["廉政合規", "聯絡方式"] },
      ],
      copyrightNotice: "© 自2026年起至今，QWQ Inc. 或其聯屬公司。保留所有權利。",
      eeo:
        "QWQ Inc. 或其聯屬公司，是提供平等就業機會的雇主，不會因受保護的退伍軍人身分、身心障礙者或其他依法受保護的身分而有所歧視。鼓勵退伍軍人、軍人配偶及身心障礙者提出申請。對於美國以外司法管轄區有聯屬公司關係者，以當地相關法律法規為準。",
    },
    ja: {
      htmlLang: "ja",
      switchLabel: "日",
      langLabel: "言語",
      subName: "",
      intro:
        "QWQ Inc. は米国デラウェア州で登記されたテクノロジー企業です。クラウド、ネットワーク、ソフトウェアを手がけています。ご入用でしたら、お気軽にご連絡ください。",
      contactLabel: "CEO 直通",
      addressLabel: "住所",
      phoneLabel: "電話",
      regLabel: "登記番号",
      leiLabel: "LEI",
      menuLabel: "メニュー",
      closeLabel: "閉じる",
      nav: [
        { title: "会社", items: ["会社概要", "事業概要"] },
        { title: "投資家・メディア", items: ["投資家情報", "メディア"] },
        { title: "コンプライアンス・連絡", items: ["コンプライアンス", "お問い合わせ"] },
      ],
      copyrightNotice:
        "© 2026年～現在 QWQ Inc. またはその関連会社。全ての権利を留保します。",
      eeo:
        "QWQ Inc. またはその関連会社は、機会均等の雇用主であり、保護対象の退役軍人としての地位、障害、その他法律で保護される地位を理由とする差別を行いません。退役軍人、軍人の配偶者、および障害のある方の応募を歓迎します。米国外の法域にある関連会社については、当該地域の関連法令が適用されます。",
    },
  },
};

export type Locale = keyof typeof site.locales;
export type SiteLink = (typeof site.links)[number];
