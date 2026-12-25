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
  // 注册信息弹窗：实体详情截图 + 指向特拉华州政府实体查询页的链接
  regImage: "/delaware-entity.png",
  regSearchUrl: "https://icis.corp.delaware.gov/ecorp/entitysearch/NameSearch.aspx",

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

  // 菜单结构（语言无关）：分区 id + 每区的页面 slug。slug 即路由 /<slug>。
  // 分区标题见各 locale 的 groupTitles；页面标题见 pageTitles。
  navStructure: [
    { id: "company", items: ["about", "business"] },
    { id: "investorsMedia", items: ["investors", "media"] },
    { id: "complianceContact", items: ["compliance", "contact"] },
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
      regPopTitle: "Company registration",
      regImageAlt: "Delaware entity details for QWQ INC.",
      regVerify: "Look up on Delaware.gov",
      regCopy: "Copy file no. & name",
      regCopied: "Copied",
      leiPopTitle: "Legal Entity Identifier",
      leiPopDesc: "Registered to QWQ INC. · via GLEIF",
      leiVerify: "View GLEIF record",
      leiCopy: "Copy LEI",
      menuLabel: "Menu",
      closeLabel: "Close",
      groupTitles: {
        company: "Company",
        investorsMedia: "Investors & Media",
        complianceContact: "Compliance & Contact",
      },
      pageTitles: {
        about: "About Us",
        business: "Business Overview",
        investors: "Investor Relations",
        media: "Media Resources",
        compliance: "Integrity & Compliance",
        contact: "Contact",
      },
      comingSoon: "This section is coming soon.",
      backHome: "Back to home",
      // 子页正文：每页一个“段落数组”，一段一个字符串。留空 [] = 显示 comingSoon。
      // 示例：about: ["QWQ Inc. builds cloud, networking and software.", "Founded in 2026 in Delaware."],
      // 正文支持 [文字](链接) 写法，会渲染成链接。
      pageBody: {
        about: [
          "QWQ Inc. was founded in May 2026 and is incorporated in Delaware, U.S.A. We work in cloud computing, software development and technical support.",
          "We believe good infrastructure should be simple, reliable and open to everyone. Leave the complexity to us, and keep things simple for you.",
        ] as string[],
        business: [
          "QWQ is built around two main product lines — artificial intelligence and our cloud platform — spanning everything from core infrastructure to the applications on top.",
          "[ai.qwq.us](https://ai.qwq.us) — our AI product line, offering AI capabilities and services for developers and businesses.",
          "[se.qwq.us](https://se.qwq.us) — our cloud and platform product line, helping teams build, deploy and operate more simply.",
          "Want to know more about either line? Reach out to us directly.",
        ] as string[],
        investors: [] as string[],
        media: [] as string[],
        compliance: [] as string[],
      },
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
      regPopTitle: "公司注册信息",
      regImageAlt: "QWQ INC. 的特拉华州实体档案详情",
      regVerify: "前往特拉华州政府查询",
      regCopy: "复制档案编号与名称",
      regCopied: "已复制",
      leiPopTitle: "法人机构识别编码（LEI）",
      leiPopDesc: "登记主体：QWQ INC. · 数据来源 GLEIF",
      leiVerify: "查看 GLEIF 记录",
      leiCopy: "复制 LEI",
      menuLabel: "菜单",
      closeLabel: "关闭",
      groupTitles: {
        company: "公司",
        investorsMedia: "投资者与媒体",
        complianceContact: "合规与联系",
      },
      pageTitles: {
        about: "关于我们",
        business: "业务概览",
        investors: "投资者关系",
        media: "媒体资源",
        compliance: "廉政合规",
        contact: "联系方式",
      },
      comingSoon: "本栏目内容建设中。",
      backHome: "返回首页",
      // 子页正文：每页一个“段落数组”，一段一个字符串。留空 [] = 显示 comingSoon。
      pageBody: {
        about: [
          "库哇库股份有限公司（QWQ Inc.）成立于 2026 年 5 月，注册于美国特拉华州，是一家做云计算、软件开发和技术支持的公司。",
          "我们相信好的基础设施应当简单、可靠、对所有人开放。把复杂留给我们，把简单交给你。",
        ] as string[],
        business: [
          "QWQ 目前围绕两条主要产品线展开：人工智能与云平台，覆盖从底层基础设施到上层应用的能力。",
          "[ai.qwq.us](https://ai.qwq.us) —— 人工智能产品线，面向开发者与企业提供 AI 能力与服务。",
          "[se.qwq.us](https://se.qwq.us) —— 云与平台产品线，帮助团队更简单地构建、部署与运维。",
          "想进一步了解某条产品线，欢迎直接联系我们。",
        ] as string[],
        investors: [] as string[],
        media: [] as string[],
        compliance: [] as string[],
      },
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
      regPopTitle: "公司註冊資訊",
      regImageAlt: "QWQ INC. 的德拉瓦州實體檔案詳情",
      regVerify: "前往德拉瓦州政府查詢",
      regCopy: "複製檔案編號與名稱",
      regCopied: "已複製",
      leiPopTitle: "法人機構識別編碼（LEI）",
      leiPopDesc: "登記主體：QWQ INC. · 資料來源 GLEIF",
      leiVerify: "查看 GLEIF 記錄",
      leiCopy: "複製 LEI",
      menuLabel: "選單",
      closeLabel: "關閉",
      groupTitles: {
        company: "公司",
        investorsMedia: "投資者與媒體",
        complianceContact: "合規與聯絡",
      },
      pageTitles: {
        about: "關於我們",
        business: "業務概覽",
        investors: "投資者關係",
        media: "媒體資源",
        compliance: "廉政合規",
        contact: "聯絡方式",
      },
      comingSoon: "本欄目內容建置中。",
      backHome: "返回首頁",
      // 子頁正文：每頁一個「段落陣列」，一段一個字串。留空 [] = 顯示 comingSoon。
      pageBody: {
        about: [
          "庫哇庫股份有限公司（QWQ Inc.）成立於 2026 年 5 月，註冊於美國德拉瓦州，是一家做雲端運算、軟體開發與技術支援的公司。",
          "我們相信好的基礎設施應當簡單、可靠、對所有人開放。把複雜留給我們，把簡單交給你。",
        ] as string[],
        business: [
          "QWQ 目前圍繞兩條主要產品線展開：人工智慧與雲端平台，涵蓋從底層基礎設施到上層應用的能力。",
          "[ai.qwq.us](https://ai.qwq.us) —— 人工智慧產品線，面向開發者與企業提供 AI 能力與服務。",
          "[se.qwq.us](https://se.qwq.us) —— 雲端與平台產品線，協助團隊更簡單地建置、部署與維運。",
          "想進一步了解某條產品線，歡迎直接聯絡我們。",
        ] as string[],
        investors: [] as string[],
        media: [] as string[],
        compliance: [] as string[],
      },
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
      regPopTitle: "会社登記情報",
      regImageAlt: "QWQ INC. のデラウェア州エンティティ詳細",
      regVerify: "デラウェア州政府で照会",
      regCopy: "登記番号と名称をコピー",
      regCopied: "コピーしました",
      leiPopTitle: "取引主体識別子（LEI）",
      leiPopDesc: "登記主体：QWQ INC. · 出典 GLEIF",
      leiVerify: "GLEIF の記録を見る",
      leiCopy: "LEI をコピー",
      menuLabel: "メニュー",
      closeLabel: "閉じる",
      groupTitles: {
        company: "会社",
        investorsMedia: "投資家・メディア",
        complianceContact: "コンプライアンス・連絡",
      },
      pageTitles: {
        about: "会社概要",
        business: "事業概要",
        investors: "投資家情報",
        media: "メディア",
        compliance: "コンプライアンス",
        contact: "お問い合わせ",
      },
      comingSoon: "このセクションは準備中です。",
      backHome: "ホームに戻る",
      // 子ページ本文：各ページを「段落の配列」で。空 [] の場合は comingSoon を表示。
      pageBody: {
        about: [
          "QWQ Inc.（库哇库股份有限公司）は 2026 年 5 月に設立され、米国デラウェア州で登記された、クラウドコンピューティング・ソフトウェア開発・技術サポートを手がける会社です。",
          "優れたインフラは、シンプルで、信頼でき、誰にでも開かれているべきだと考えています。複雑さは私たちに、シンプルさをあなたに。",
        ] as string[],
        business: [
          "QWQ は主に 2 つのプロダクトライン——人工知能とクラウドプラットフォーム——を展開し、基盤から上位アプリケーションまでをカバーしています。",
          "[ai.qwq.us](https://ai.qwq.us) —— 開発者と企業向けに AI 機能とサービスを提供する AI プロダクトライン。",
          "[se.qwq.us](https://se.qwq.us) —— チームがよりシンプルに構築・デプロイ・運用できるよう支援する、クラウド／プラットフォームのプロダクトライン。",
          "いずれかのラインについて詳しく知りたい場合は、お気軽にお問い合わせください。",
        ] as string[],
        investors: [] as string[],
        media: [] as string[],
        compliance: [] as string[],
      },
      copyrightNotice:
        "© 2026年～現在 QWQ Inc. またはその関連会社。全ての権利を留保します。",
      eeo:
        "QWQ Inc. またはその関連会社は、機会均等の雇用主であり、保護対象の退役軍人としての地位、障害、その他法律で保護される地位を理由とする差別を行いません。退役軍人、軍人の配偶者、および障害のある方の応募を歓迎します。米国外の法域にある関連会社については、当該地域の関連法令が適用されます。",
    },
  },
};

export type Locale = keyof typeof site.locales;
export type SiteLink = (typeof site.links)[number];

// 所有子页面 slug（供路由静态生成与校验）。
export const pageSlugs: string[] = site.navStructure.flatMap((g) => g.items);
