export type ReadmeLocaleCode =
  | "en"
  | "zh"
  | "zh-TW"
  | "ja-JP"
  | "ko-KR"
  | "es-ES"
  | "fr-FR"
  | "de-DE";

export interface LocaleConfig {
  code: ReadmeLocaleCode;
  filename: string;
  badgeLabel: string;
  /** Which JSON data locale field ('en' | 'zh') to read from data/*.json */
  dataLocale: "en" | "zh";
  ui: {
    bannerAlt: string;
    title: string;
    subtitle: string;
    ctaGalleryPrimary: string;
    ctaStudioPrimary: string;
    galleryHeading: string;
    galleryIntro: string;
    tableColFeature: string;
    tableColGithub: string;
    tableColWeb: string;
    compVisualGrid: [string, string, string];
    compLiveVars: [string, string, string];
    compCapFilters: [string, string, string];
    compOneClickStudio: [string, string, string];
    compInstantCopy: [string, string, string];
    compScenePresets: [string, string, string];
    whatsNewHeading: string;
    whatsNewIntro: string;
    capColIndex: string;
    capColName: string;
    capColBadge: string;
    capColTagline: string;
    capColCount: string;
    browseCapHeading: string;
    browseCapIntro: string;
    browseSceneHeading: string;
    browseSceneIntro: string;
    openInGallery: string;
    raycastHeading: string;
    raycastIntro: string;
    raycastBullet1: string;
    raycastBullet2: string;
    raycastBullet3: string;
    statsHeading: string;
    statsColMetric: string;
    statsColValue: string;
    statTotalPrompts: string;
    statFeaturedPrompts: string;
    statCapabilities: string;
    statScenes: string;
    statVariablePrompts: string;
    statLastUpdated: string;
    featuredHeading: string;
    featuredIntro: string;
    allByCapHeading: string;
    allByCapIntro: string;
    promptsUnit: string;
    workflowTipLabel: string;
    variablesLabel: string;
    varColName: string;
    varColLabel: string;
    varColDefault: string;
    customizeOnGallery: string;
    tryInStudio: string;
    authorLabel: string;
    refImagesRequired: string;
    refImagesNone: string;
    exploreCapabilityOnWeb: string;
    contributeHeading: string;
    contributeIntro: string;
    contributeIssueCta: string;
    contributePrCta: string;
    contributeSteps: string[];
    licenseHeading: string;
    licenseBody: string;
    copyrightNotice: string;
    starHistoryHeading: string;
    footerNote: string;
  };
}

export const LOCALES: LocaleConfig[] = [
  {
    code: "en",
    filename: "README.md",
    badgeLabel: "English",
    dataLocale: "en",
    ui: {
      bannerAlt: "Awesome Nano Banana 3 Prompts — 100 Free Generations on banana3.live",
      title: "🍌 Awesome Nano Banana 3 Prompts",
      subtitle:
        "Open-source prompt & template library for all **10 core Nano Banana 3 capabilities** — synced live with **[banana3.live](https://banana3.live)** (**100 free generations**, instant online studio, and MCP/API for any AI Agent).",
      ctaGalleryPrimary: "🌐 Browse 34,000+ Prompts on banana3.live",
      ctaStudioPrimary: "⚡ Start Free (100 Images) on banana3.live",
      galleryHeading: "🌐 Browse in the banana3.live Web Gallery",
      galleryIntro:
        "GitHub README is built for open collaboration & version control; **[banana3.live/prompts](https://banana3.live/prompts)** gives you the full **34,000+ unified library** with instant FTS5 search, live variable inputs, **100 free online generations**, and **MCP/API** access for Claude Code, Codex, and Cursor.",
      tableColFeature: "Feature",
      tableColGithub: "GitHub README",
      tableColWeb: "banana3.live/prompts Gallery",
      compVisualGrid: ["Visual Grid & Library Size", "Curated 113 prompts (linear)", "✅ Full 34,000+ prompts in Masonry / Grid / Compact views"],
      compLiveVars: ["Live Variable Customizer", "Manual find & replace", "✅ Interactive form inputs for `{argument}` variables"],
      compCapFilters: ["Multi-Facet Search & Filters", "Manual Ctrl+F only", "✅ Instant FTS5 search by Use Case, Style, Subject & Capability"],
      compOneClickStudio: ["One-Click Online Generation", "Static outbound link", "✅ 100 free generations — click any card to run directly online"],
      compInstantCopy: ["Agent / MCP Integration", "Copy text manually", "✅ Plug directly into Claude Code, Codex, Cursor, or any Agent via MCP/API"],
      compScenePresets: ["Commercial Scene Presets", "Static link list", "✅ Dedicated scene suites (E-Commerce, Brand, UI, Game, Video)"],
      whatsNewHeading: "✨ What's New in Nano Banana 3 (10 Core Capabilities)",
      whatsNewIntro:
        "Nano Banana 3 moves beyond basic text-to-image into pixel-locked editing, native 8K output, transparent layers, editable SVG surfaces, and 14-reference brand consistency.",
      capColIndex: "#",
      capColName: "Capability",
      capColBadge: "Badge",
      capColTagline: "What It Unlocks",
      capColCount: "Prompts",
      browseCapHeading: "🧭 Browse by Capability",
      browseCapIntro: "Jump straight to interactive filtered collections on **banana3.live** or inspect them below:",
      browseSceneHeading: "🎯 Browse by Commercial Scene",
      browseSceneIntro: "Explore workflows organized by real production use cases:",
      openInGallery: "Open on Banana3.live →",
      raycastHeading: "⚡ Raycast / Dynamic Variable Syntax",
      raycastIntro:
        "Prompts in this repository use **Raycast-compatible dynamic variable syntax** so every template is reusable across SKUs, brand palettes, copy variations, and lighting setups:",
      raycastBullet1: "**On [banana3.live](https://banana3.live)**: Every `{argument name=\"...\" default=\"...\"}` automatically turns into a live form input that updates the prompt before you copy or launch Banana3.live Studio.",
      raycastBullet2: "**In Raycast Snippets**: Paste any prompt directly into Raycast to get instant keyboard-driven parameter fill.",
      raycastBullet3: "**In Batch Pipelines**: Map variable names directly to CSV / JSON columns in your GCS batch workflow.",
      statsHeading: "📊 Repository Statistics",
      statsColMetric: "Metric",
      statsColValue: "Count",
      statTotalPrompts: "Total Curated Prompts",
      statFeaturedPrompts: "Featured Prompts",
      statCapabilities: "Nano Banana 3 Core Capabilities",
      statScenes: "Commercial Application Scenes",
      statVariablePrompts: "Prompts with Dynamic Variables",
      statLastUpdated: "Last Updated",
      featuredHeading: "🌟 Featured Prompts",
      featuredIntro: "Hand-picked high-impact Nano Banana 3 prompts ready for immediate commercial use.",
      allByCapHeading: "📚 All Prompts by Capability",
      allByCapIntro: "Expand any capability below to browse every prompt, copy the template, or launch directly in Banana3.live Studio.",
      promptsUnit: "prompts",
      workflowTipLabel: "Workflow Tip",
      variablesLabel: "Dynamic Variables",
      varColName: "Variable",
      varColLabel: "Parameter",
      varColDefault: "Default Value",
      customizeOnGallery: "👉 Try it free on banana3.live →",
      tryInStudio: "⚡ Run Online (100 Free)",
      authorLabel: "Author",
      refImagesRequired: "Ref Images",
      refImagesNone: "Text-only (0 refs)",
      exploreCapabilityOnWeb: "View full capability collection on banana3.live →",
      contributeHeading: "🤝 How to Contribute (Auto-Synced to banana3.live)",
      contributeIntro:
        "Share your best Nano Banana 3 prompts or templates! Every approved submission is **auto-merged to all 8 localized READMEs** and **synced live to [banana3.live/prompts](https://banana3.live/prompts)** with **permanent author attribution and your profile link**.",
      contributeIssueCta: "📝 Submit via Issue Form (No Code · Auto-Synced)",
      contributePrCta: "🔀 Submit a Pull Request (Developer Guide)",
      contributeSteps: [
        "**Zero-Code Issue Form (Recommended for Creators):** Fill in the structured Issue form with your prompt, preview image, and profile link. Once maintainers add the `approved` label, GitHub Actions auto-merges it and replies with your live `banana3.live/prompts?prompt=<id>` link.",
        "**Developer Pull Request:** Append your prompt to `data/prompts.json`, place a unique preview image under `public/images/prompts/`, and run `npm run build` (`validate` + `generate`) before opening a PR.",
        "**Permanent Attribution:** Every accepted template keeps your name, `@handle`, and social/portfolio backlink across both GitHub and `banana3.live`.",
      ],
      licenseHeading: "📄 License & Attribution",
      licenseBody:
        "This repository and its prompt collection are licensed under **[Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE)**. You are free to share and adapt these prompts for commercial or non-commercial work with proper attribution.",
      copyrightNotice:
        "Are you the original creator of a prompt or visual and want attribution updated or content removed? Please open a [Copyright / Attribution Removal Request](.github/ISSUE_TEMPLATE/copyright-removal.yml).",
      starHistoryHeading: "⭐ Star History",
      footerNote: "Maintained by OpenDesign Lab · Built for [banana3.live](https://banana3.live) & [Banana3.live Studio](https://banana3.live).",
    },
  },
  {
    code: "zh",
    filename: "README_zh.md",
    badgeLabel: "简体中文",
    dataLocale: "zh",
    ui: {
      bannerAlt: "Awesome Nano Banana 3 Prompts — 在 banana3.live 免费领 100 张额度在线生图",
      title: "🍌 Awesome Nano Banana 3 Prompts（简体中文）",
      subtitle:
        "专为 **Nano Banana 3 全部 10 项核心能力** 打造的开源提示词与模板仓 —— 与 **[banana3.live](https://banana3.live/zh)** 双向实时打通（**免费 100 张生图** · **直接在线使用** · **通过 MCP/API 接入任意 AI Agent**）。",
      ctaGalleryPrimary: "🌐 浏览 banana3.live 34,000+ 提示词库",
      ctaStudioPrimary: "⚡ 免费领 100 张额度在线生图",
      galleryHeading: "🌐 在 banana3.live 网页模板库浏览（强烈推荐）",
      galleryIntro:
        "GitHub README 适合开源协作与版本管理；而在 **[banana3.live/zh/prompts](https://banana3.live/zh/prompts)**，你可以检索 **34,000+ 全量统一词库**，在线修改变量参数，**免费领 100 张额度一键直出生图**，并一键接入 Claude Code / Codex / Cursor 等任意 Agent。",
      tableColFeature: "功能对比",
      tableColGithub: "GitHub README",
      tableColWeb: "banana3.live/zh/prompts 网页库",
      compVisualGrid: ["可视化瀑布流与词库规模", "精选 113 条（线性阅读）", "✅ 34,000+ 全量提示词 · 瀑布流 / 网格 / 紧凑三视图"],
      compLiveVars: ["动态变量实时定制", "手动查找替换文本", "✅ `{argument}` 参数可视化表单实时替换"],
      compCapFilters: ["多维搜索与筛选", "仅支持 Ctrl+F", "✅ 全文秒级检索 · 按用途 / 风格 / 主体 / 10 大能力筛选"],
      compOneClickStudio: ["一键免费在线生图", "静态跳转链接", "✅ 免费 100 张额度，点击任意卡片直接带入工作台出图"],
      compInstantCopy: ["接入任意 Agent / MCP", "需手动复制粘贴", "✅ 支持 MCP & 统一 API，直连 Claude Code / Codex / Cursor"],
      compScenePresets: ["商业场景套图", "静态目录链接", "✅ 电商主图、品牌海报、知识解说、游戏资产、UI 专属合集"],
      whatsNewHeading: "✨ Nano Banana 3 核心升级（10 大突破能力）",
      whatsNewIntro:
        "Nano Banana 3 从“抽卡式文生图”全面跨入像素级精准编辑、原生 8K 商业输出、智能分层透明图、可编辑矢量曲面贴合与 14 图品牌一致性工作流。",
      capColIndex: "#",
      capColName: "核心能力",
      capColBadge: "标签",
      capColTagline: "核心价值",
      capColCount: "提示词数",
      browseCapHeading: "🧭 按核心能力浏览",
      browseCapIntro: "点击直达 **banana3.live** 对应能力筛选页，或向下展开查看完整提示词：",
      browseSceneHeading: "🎯 按商业应用场景浏览",
      browseSceneIntro: "围绕真实商业交付链路整理的场景工作流：",
      openInGallery: "前往 Banana3.live 查看 →",
      raycastHeading: "⚡ Raycast / 动态变量语法说明",
      raycastIntro:
        "本仓库所有可复用模板均采用 **Raycast 兼容动态变量语法**，便于在多 SKU 换色、多品牌色号、多语种海报与不同布光方案间秒级复用：",
      raycastBullet1: "**在 [banana3.live](https://banana3.live)**：系统自动解析 `{argument name=\"...\" default=\"...\"}` 为交互式输入框，修改后一键复制或直达 Banana3.live Studio。",
      raycastBullet2: "**在 Raycast Snippets**：直接粘贴为 Snippet，快捷键触发参数弹窗填空。",
      raycastBullet3: "**在批量流水线**：变量名可直接映射 CSV / JSON 字段，接入 GCS 批量渲染管道。",
      statsHeading: "📊 仓库数据统计",
      statsColMetric: "统计维度",
      statsColValue: "数值",
      statTotalPrompts: "精选提示词总数",
      statFeaturedPrompts: "重点推荐（Featured）",
      statCapabilities: "Nano Banana 3 核心能力覆盖",
      statScenes: "商业应用场景覆盖",
      statVariablePrompts: "支持动态变量的提示词",
      statLastUpdated: "最近更新日期",
      featuredHeading: "🌟 精选商业提示词（Featured）",
      featuredIntro: "经过真实商业出图验证的高转化 Nano Banana 3 标杆提示词，开箱即用。",
      allByCapHeading: "📚 全部提示词（按 10 大能力分类）",
      allByCapIntro: "点击展开任意能力分组，查看完整提示词、工作流建议与一键运行入口。",
      promptsUnit: "条提示词",
      workflowTipLabel: "实战工作流建议",
      variablesLabel: "可调动态变量",
      varColName: "变量名",
      varColLabel: "参数含义",
      varColDefault: "默认值",
      customizeOnGallery: "👉 前往 banana3.live 免费试玩 →",
      tryInStudio: "⚡ 在线出图（送 100 张）",
      authorLabel: "作者",
      refImagesRequired: "参考图",
      refImagesNone: "纯文本生成（无需参考图）",
      exploreCapabilityOnWeb: "前往 banana3.live 查看该能力全部案例 →",
      contributeHeading: "🤝 参与贡献（审核通过自动同步 banana3.live）",
      contributeIntro:
        "欢迎设计师、电商视觉团队、游戏美术与开发者投稿实战模板！每一条通过审核的模板都会**自动同步至 8 国语言 README 与 [banana3.live/zh/prompts](https://banana3.live/zh/prompts)**，并**永久保留你的署名与个人主页外链**。",
      contributeIssueCta: "📝 零代码 Issue 表单投稿（自动同步）",
      contributePrCta: "🔀 提 PR 新增模板（开发者指南）",
      contributeSteps: [
        "**创作者零代码投稿（推荐）：** 点击上方 Issue 表单填写提示词、拖入效果图并留下主页链接。维护者打上 `approved` 标签后，GitHub Actions 自动合入并回复你在 `banana3.live/zh/prompts?prompt=<id>` 的专属直达链接。",
        "**开发者直接提 PR：** 在 `data/prompts.json` 新增条目、上传独立预览图至 `public/images/prompts/`，本地运行 `npm run build`（自动校验 + 生成 8 语 README）后提交 PR。",
        "**永久署名与主页导流：** 所有入选模板均在 GitHub 与 `banana3.live` 双端永久展示你的名字、`@handle` 与个人主页/原帖链接。",
      ],
      licenseHeading: "📄 开源协议与版权说明",
      licenseBody:
        "本仓库及提示词合集采用 **[Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE)** 协议开源。在保留署名的前提下，你可以自由用于商业或非商业项目。",
      copyrightNotice:
        "如果你是某条提示词或配图的原作者，需要更新署名或申请下架，请提交 [版权/署名处理申请](.github/ISSUE_TEMPLATE/copyright-removal.yml)，我们会在 24–48 小时内处理。",
      starHistoryHeading: "⭐ Star 增长趋势",
      footerNote: "由 OpenDesign Lab 维护 · 驱动 [banana3.live](https://banana3.live) 与 [Banana3.live Studio](https://banana3.live)。",
    },
  },
  {
    code: "zh-TW",
    filename: "README_zh-TW.md",
    badgeLabel: "繁體中文",
    dataLocale: "zh",
    ui: {
      bannerAlt: "Awesome Nano Banana 3 Prompts — 在 Banana3.live 視覺化瀏覽與線上執行",
      title: "🍌 Awesome Nano Banana 3 Prompts（繁體中文）",
      subtitle:
        "專為 **Nano Banana 3 全部 10 項核心能力** 與 **6 大商業應用場景** 打造的生產級提示詞庫 —— 驅動 **[Banana3.live](https://banana3.live)** 視覺化畫廊與 **[Banana3.live Studio](https://banana3.live)** 一鍵出圖工作流。",
      ctaGalleryPrimary: "🌐 前往 Banana3.live 視覺化畫廊",
      ctaStudioPrimary: "⚡ 開啟 Banana3.live Studio 一鍵執行",
      galleryHeading: "🌐 在 Banana3.live 網頁畫廊瀏覽",
      galleryIntro:
        "GitHub README 適合版本控管與開源協作；而在 **[banana3.live](https://banana3.live)** 網頁端，你可以即時篩選 10 大能力、互動式調整變數參數，並一鍵帶入 Banana3.live Studio 直接生成。",
      tableColFeature: "功能對比",
      tableColGithub: "GitHub README",
      tableColWeb: "banana3.live 網頁畫廊",
      compVisualGrid: ["視覺化網格預覽", "線性文件列表", "✅ 高畫質視覺網格與細節對比預覽"],
      compLiveVars: ["動態變數即時客製", "手動尋找取代文字", "✅ `{argument}` 互動式表單即時替換"],
      compCapFilters: ["10 項 NB3 能力篩選", "手動搜尋或章節跳轉", "✅ 10 大核心能力多維標籤即時篩選"],
      compOneClickStudio: ["一鍵於 Banana3.live Studio 執行", "靜態外部連結", "✅ 自動預填客製後的提示詞直達畫布"],
      compInstantCopy: ["一鍵複製", "程式碼區塊複製圖示", "✅ 自動套用變數數值，一鍵複製即用"],
      compScenePresets: ["商業場景專題", "靜態目錄連結", "✅ 電商、品牌海報、知識解說、遊戲、UI 專屬合集"],
      whatsNewHeading: "✨ Nano Banana 3 核心升級（10 大突破能力）",
      whatsNewIntro:
        "Nano Banana 3 全面邁向像素級精準蒙版編輯、原生 8K 商業輸出、智慧分層透明圖、可編輯向量曲面貼合與 14 圖品牌一致性工作流。",
      capColIndex: "#",
      capColName: "核心能力",
      capColBadge: "標籤",
      capColTagline: "核心價值",
      capColCount: "提示詞數",
      browseCapHeading: "🧭 按核心能力瀏覽",
      browseCapIntro: "點擊前往 **banana3.live** 對應能力篩選頁，或於下方展開瀏覽：",
      browseSceneHeading: "🎯 按商業應用場景瀏覽",
      browseSceneIntro: "依據真實商業產出流程整理的場景工作流：",
      openInGallery: "前往 Banana3.live 查看 →",
      raycastHeading: "⚡ Raycast / 動態變數語法說明",
      raycastIntro:
        "本倉庫採用 **Raycast 相容動態變數語法**，讓同一組提示詞能在不同 SKU、品牌色票、文案與燈光方案間快速複用：",
      raycastBullet1: "**在 [banana3.live](https://banana3.live)**：每個 `{argument name=\"...\" default=\"...\"}` 會自動轉為即時輸入框，調整後即可複製或啟動 Banana3.live Studio。",
      raycastBullet2: "**在 Raycast Snippets**：直接貼上為 Snippet，透過快速鍵完成參數填入。",
      raycastBullet3: "**在批次產圖管線**：變數名稱可直接對應 CSV / JSON 欄位，串接 GCS 規模化流水線。",
      statsHeading: "📊 倉庫數據統計",
      statsColMetric: "指標",
      statsColValue: "數值",
      statTotalPrompts: "精選提示詞總數",
      statFeaturedPrompts: "精選推薦（Featured）",
      statCapabilities: "Nano Banana 3 核心能力",
      statScenes: "商業應用場景",
      statVariablePrompts: "支援動態變數之提示詞",
      statLastUpdated: "最後更新日期",
      featuredHeading: "🌟 精選商業提示詞（Featured）",
      featuredIntro: "精選可直接投入商業交付的 Nano Banana 3 代表性提示詞。",
      allByCapHeading: "📚 全部提示詞（按 10 大能力分類）",
      allByCapIntro: "點擊展開任一能力分類，即可複製完整提示詞或直接於 Banana3.live Studio 執行。",
      promptsUnit: "則提示詞",
      workflowTipLabel: "實戰工作流建議",
      variablesLabel: "動態變數參數",
      varColName: "變數名稱",
      varColLabel: "參數說明",
      varColDefault: "預設值",
      customizeOnGallery: "🎨 在 Banana3.live 線上調整變數",
      tryInStudio: "⚡ 在 Banana3.live Studio 立即試用",
      authorLabel: "作者",
      refImagesRequired: "參考圖",
      refImagesNone: "純文字生成（無需參考圖）",
      exploreCapabilityOnWeb: "前往 Banana3.live 檢視該能力完整合集 →",
      contributeHeading: "🤝 參與貢獻",
      contributeIntro:
        "歡迎設計師、電商團隊、遊戲美術與開發者提交實戰驗證的 Nano Banana 3 提示詞！合併後將自動更新 8 國語言 README 並上架 **banana3.live**。",
      contributeIssueCta: "📝 透過 GitHub Issue 表單提交（免寫程式）",
      contributePrCta: "📖 閱讀貢獻指南（PR 流程）",
      contributeSteps: [
        "依據 `SCHEMA.md` 在 `data/prompts.json` 新增條目（包含 `{argument}` 變數與中英欄位）。",
        "執行 `npm run build` 驗證資料結構並重新產生 8 份多語言 README。",
        "發起 Pull Request —— CI 將自動驗證並同步更新。",
      ],
      licenseHeading: "📄 授權條款與版權聲明",
      licenseBody:
        "本倉庫採用 **[Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE)** 授權條款。在保留署名前提下，可自由用於商業與非商業用途。",
      copyrightNotice:
        "若您為原始創作者並希望更新署名或移除內容，請提交 [版權／署名處理申請](.github/ISSUE_TEMPLATE/copyright-removal.yml)。",
      starHistoryHeading: "⭐ Star 成長趨勢",
      footerNote: "由 OpenDesign Lab 維護 · 驅動 [banana3.live](https://banana3.live) 與 [Banana3.live Studio](https://banana3.live)。",
    },
  },
  {
    code: "ja-JP",
    filename: "README_ja-JP.md",
    badgeLabel: "日本語",
    dataLocale: "en",
    ui: {
      bannerAlt: "Awesome Nano Banana 3 Prompts — Banana3.live でビジュアル検索・即実行",
      title: "🍌 Awesome Nano Banana 3 Prompts（日本語）",
      subtitle:
        "**Nano Banana 3 の 10 のコア機能** と **6 つの商用クリエイティブワークフロー** に最適化された実践プロンプト集 — **[Banana3.live](https://banana3.live)** と **[Banana3.live Studio](https://banana3.live)** を支えるオープンソースリポジトリです。",
      ctaGalleryPrimary: "🌐 Banana3.live ギャラリーで閲覧",
      ctaStudioPrimary: "⚡ Banana3.live Studio を起動",
      galleryHeading: "🌐 Banana3.live Web ギャラリーで閲覧",
      galleryIntro:
        "Markdown はバージョン管理に最適ですが、**[banana3.live](https://banana3.live)** ではビジュアルグリッド、リアルタイム変数カスタマイズ、10 機能フィルター、Banana3.live Studio へのワンクリック起動が利用できます。",
      tableColFeature: "機能",
      tableColGithub: "GitHub README",
      tableColWeb: "banana3.live ギャラリー",
      compVisualGrid: ["ビジュアルグリッド", "縦長のテキスト一覧", "✅ 高解像度グリッド＆プレビュー比較"],
      compLiveVars: ["ライブ変数カスタマイザー", "手動で文字置換", "✅ `{argument}` をフォーム入力で即時反映"],
      compCapFilters: ["10 種の NB3 機能フィルター", "手動 Ctrl+F / セクション移動", "✅ 10 コア機能をマルチタグで瞬時に絞り込み"],
      compOneClickStudio: ["Banana3.live Studio ワンクリック実行", "静的な外部リンク", "✅ カスタマイズ済みプロンプトを自動入力して起動"],
      compInstantCopy: ["ワンクリックコピー", "コードブロックのコピーボタン", "✅ 変数置換済みの完成プロンプトを即コピー"],
      compScenePresets: ["商用シーン別プリセット", "静的リンク一覧", "✅ EC・ブランドポスター・解説スライド・ゲーム・UI 特集"],
      whatsNewHeading: "✨ Nano Banana 3 の新機能（10 のコア機能）",
      whatsNewIntro:
        "Nano Banana 3 は単なる画像生成を超え、ピクセルロック編集、ネイティブ 8K 出力、透過レイヤー分解、編集可能 SVG 曲面貼り付け、14 枚参照のブランド一貫性を実現します。",
      capColIndex: "#",
      capColName: "コア機能",
      capColBadge: "バッジ",
      capColTagline: "できること",
      capColCount: "件数",
      browseCapHeading: "🧭 コア機能から探す",
      browseCapIntro: "**banana3.live** の機能別フィルターへ直接ジャンプ、または以下から詳細を確認できます：",
      browseSceneHeading: "🎯 商用シーンから探す",
      browseSceneIntro: "実務の制作フローごとに整理されたプロンプト集：",
      openInGallery: "Banana3.live で開く →",
      raycastHeading: "⚡ Raycast / 動的変数構文ガイド",
      raycastIntro:
        "本リポジトリのプロンプトは **Raycast 互換の動的変数構文** を採用しており、SKU・ブランドカラー・コピー・ライティングを差し替えて再利用できます：",
      raycastBullet1: "**[banana3.live](https://banana3.live) で**: `{argument name=\"...\" default=\"...\"}` が自動で入力フォームになり、編集結果をそのままコピーまたは Banana3.live Studio で実行できます。",
      raycastBullet2: "**Raycast Snippets で**: プロンプトをそのまま登録すれば、キーボード操作だけでパラメータ入力が完結します。",
      raycastBullet3: "**バッチパイプラインで**: 変数名を CSV / JSON カラムに直接マッピングし、GCS 一括処理に組み込めます。",
      statsHeading: "📊 リポジトリ統計",
      statsColMetric: "項目",
      statsColValue: "値",
      statTotalPrompts: "収録プロンプト総数",
      statFeaturedPrompts: "注目プロンプト（Featured）",
      statCapabilities: "Nano Banana 3 コア機能数",
      statScenes: "商用シーン数",
      statVariablePrompts: "動的変数対応プロンプト数",
      statLastUpdated: "最終更新日",
      featuredHeading: "🌟 注目プロンプト（Featured）",
      featuredIntro: "商用制作ですぐに使える厳選 Nano Banana 3 プロンプトです。",
      allByCapHeading: "📚 機能別プロンプト一覧",
      allByCapIntro: "各機能セクションを開いて、プロンプト本文のコピーや Banana3.live Studio での即時テストを行えます。",
      promptsUnit: "件",
      workflowTipLabel: "ワークフローのコツ",
      variablesLabel: "動的変数",
      varColName: "変数名",
      varColLabel: "パラメータ",
      varColDefault: "デフォルト値",
      customizeOnGallery: "🎨 Banana3.live で変数を調整して実行",
      tryInStudio: "⚡ Banana3.live Studio で試す",
      authorLabel: "作成者",
      refImagesRequired: "参照画像",
      refImagesNone: "テキストのみ（参照画像不要）",
      exploreCapabilityOnWeb: "Banana3.live でこの機能の全プロンプトを見る →",
      contributeHeading: "🤝 コントリビュート方法",
      contributeIntro:
        "デザイナー、EC 運用チーム、ゲームアーティスト、開発者からの実践的な Nano Banana 3 プロンプト投稿を歓迎します！採用されたプロンプトは 8 言語 README と **banana3.live** に作者クレジット付きで掲載されます。",
      contributeIssueCta: "📝 GitHub Issue フォームで投稿（コード不要）",
      contributePrCta: "📖 コントリビューションガイド（PR 手順）",
      contributeSteps: [
        "`SCHEMA.md` に従い `data/prompts.json` にプロンプトを追加します（`{argument}` 変数・EN/ZH フィールド含む）。",
        "`npm run build` を実行してスキーマ検証と 8 言語 README の自動生成を行います。",
        "Pull Request を作成してください — CI が自動で検証します。",
      ],
      licenseHeading: "📄 ライセンス・著作権",
      licenseBody:
        "本リポジトリのプロンプト集は **[Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE)** の下で公開されています。適切なクレジット表記を行えば商用・非商用問わず利用・改変できます。",
      copyrightNotice:
        "原作者の方でクレジット修正や掲載削除をご希望の場合は、[著作権・削除申請フォーム](.github/ISSUE_TEMPLATE/copyright-removal.yml) よりご連絡ください。",
      starHistoryHeading: "⭐ Star History",
      footerNote: "Maintained by OpenDesign Lab · Built for [banana3.live](https://banana3.live) & [Banana3.live Studio](https://banana3.live).",
    },
  },
  {
    code: "ko-KR",
    filename: "README_ko-KR.md",
    badgeLabel: "한국어",
    dataLocale: "en",
    ui: {
      bannerAlt: "Awesome Nano Banana 3 Prompts — Banana3.live에서 시각적으로 탐색하고 바로 실행",
      title: "🍌 Awesome Nano Banana 3 Prompts (한국어)",
      subtitle:
        "**Nano Banana 3의 10가지 핵심 기능**과 **6가지 상업용 크리에이티브 워크플로우**에 최적화된 실전 프롬프트 모음 — **[Banana3.live](https://banana3.live)** 및 **[Banana3.live Studio](https://banana3.live)** 공식 오픈소스 저장소입니다.",
      ctaGalleryPrimary: "🌐 Banana3.live 웹 갤러리 열기",
      ctaStudioPrimary: "⚡ Banana3.live Studio 바로 실행",
      galleryHeading: "🌐 Banana3.live 웹 갤러리에서 탐색하기",
      galleryIntro:
        "GitHub README는 버전 관리에 편리하지만, **[banana3.live](https://banana3.live)**에서는 비주얼 그리드, 실시간 변수 커스터마이저, 10가지 기능 필터, Banana3.live Studio 원클릭 실행을 모두 제공합니다.",
      tableColFeature: "기능",
      tableColGithub: "GitHub README",
      tableColWeb: "banana3.live 갤러리",
      compVisualGrid: ["비주얼 그리드", "세로형 문서 목록", "✅ 고해상도 비주얼 그리드 및 결과 미리보기"],
      compLiveVars: ["실시간 변수 커스터마이저", "수동 텍스트 찾기/바꾸기", "✅ `{argument}` 변수 인터랙티브 입력 폼"],
      compCapFilters: ["10개 NB3 기능 필터", "수동 검색 / 섹션 이동", "✅ 10가지 핵심 기능 멀티 태그 즉시 필터링"],
      compOneClickStudio: ["Banana3.live Studio 원클릭 실행", "정적 외부 링크", "✅ 커스텀 변수가 반영된 프롬프트 자동 입력 실행"],
      compInstantCopy: ["원클릭 복사", "코드 블록 복사 아이콘", "✅ 변수가 치환된 최종 프롬프트 원클릭 복사"],
      compScenePresets: ["상업 시나리오 프리셋", "정적 링크 목록", "✅ 이커머스·브랜드 포스터·PPT·게임·UI 전용 컬렉션"],
      whatsNewHeading: "✨ Nano Banana 3의 새로운 기능 (10가지 핵심 역량)",
      whatsNewIntro:
        "Nano Banana 3는 단순 이미지 생성을 넘어 픽셀 고정 마스킹, 네이티브 8K 출력, 스마트 레이어 분해, 편집 가능한 SVG 표면 매핑, 14장 레퍼런스 브랜드 일관성을 지원합니다.",
      capColIndex: "#",
      capColName: "핵심 기능",
      capColBadge: "배지",
      capColTagline: "핵심 가치",
      capColCount: "프롬프트",
      browseCapHeading: "🧭 핵심 기능별 탐색",
      browseCapIntro: "**banana3.live** 기능별 필터로 바로 이동하거나 아래 목록에서 전체 프롬프트를 확인하세요:",
      browseSceneHeading: "🎯 상업용 시나리오별 탐색",
      browseSceneIntro: "실무 제작 목적에 맞춰 분류된 워크플로우 컬렉션:",
      openInGallery: "Banana3.live에서 열기 →",
      raycastHeading: "⚡ Raycast / 동적 변수 문법 가이드",
      raycastIntro:
        "이 저장소의 프롬프트는 **Raycast 호환 동적 변수 문법**을 사용하여 SKU, 브랜드 HEX 색상, 카피, 조명을 손쉽게 교체할 수 있습니다:",
      raycastBullet1: "**[banana3.live](https://banana3.live)에서**: 모든 `{argument name=\"...\" default=\"...\"}`가 실시간 입력 필드로 자동 변환됩니다.",
      raycastBullet2: "**Raycast Snippets에서**: 그대로 복사해 등록하면 단축키로 즉시 파라미터를 채워 넣을 수 있습니다.",
      raycastBullet3: "**배치 파이프라인에서**: 변수 이름을 CSV / JSON 컬럼과 매핑해 GCS 대량 생성 파이프라인에 연결할 수 있습니다.",
      statsHeading: "📊 저장소 통계",
      statsColMetric: "지표",
      statsColValue: "수치",
      statTotalPrompts: "전체 큐레이션 프롬프트",
      statFeaturedPrompts: "추천 프롬프트 (Featured)",
      statCapabilities: "Nano Banana 3 핵심 기능",
      statScenes: "상업용 적용 시나리오",
      statVariablePrompts: "동적 변수 지원 프롬프트",
      statLastUpdated: "최근 업데이트",
      featuredHeading: "🌟 추천 프롬프트 (Featured)",
      featuredIntro: "실무에 즉시 투입할 수 있도록 엄선한 Nano Banana 3 대표 프롬프트입니다.",
      allByCapHeading: "📚 기능별 전체 프롬프트",
      allByCapIntro: "원하는 핵심 기능을 펼쳐 전체 프롬프트 복사 및 Banana3.live Studio 바로 실행을 이용해 보세요.",
      promptsUnit: "개",
      workflowTipLabel: "워크플로우 팁",
      variablesLabel: "동적 변수",
      varColName: "변수명",
      varColLabel: "파라미터",
      varColDefault: "기본값",
      customizeOnGallery: "🎨 Banana3.live에서 변수 편집 및 실행",
      tryInStudio: "⚡ Banana3.live Studio에서 바로 테스트",
      authorLabel: "작성자",
      refImagesRequired: "레퍼런스 이미지",
      refImagesNone: "텍스트 전용 (레퍼런스 불필요)",
      exploreCapabilityOnWeb: "Banana3.live에서 이 기능의 모든 프롬프트 보기 →",
      contributeHeading: "🤝 기여하기",
      contributeIntro:
        "디자이너, 이커머스 팀, 게임 아티스트, 개발자 여러분의 실전 검증된 Nano Banana 3 프롬프트 제보를 환영합니다! 채택된 프롬프트는 8개 언어 README와 **banana3.live**에 작성자 크레딧과 함께 게시됩니다.",
      contributeIssueCta: "📝 GitHub Issue 폼으로 제출 (노코드)",
      contributePrCta: "📖 기여 가이드 읽기 (PR 워크플로우)",
      contributeSteps: [
        "`SCHEMA.md` 규격에 맞춰 `data/prompts.json`에 프롬프트를 추가합니다 (`{argument}` 변수 및 EN/ZH 필드 포함).",
        "`npm run build`를 실행해 데이터 검증 및 8개 언어 README를 자동 생성합니다.",
        "Pull Request를 제출하면 CI가 자동으로 검증합니다.",
      ],
      licenseHeading: "📄 라이선스 및 저작권",
      licenseBody:
        "이 저장소와 프롬프트 컬렉션은 **[Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE)** 라이선스를 따릅니다. 출처를 표기하면 상업적·비상업적 용도로 자유롭게 공유 및 수정할 수 있습니다.",
      copyrightNotice:
        "원작자로서 크레딧 수정 또는 삭제를 원하시면 [저작권/삭제 요청 폼](.github/ISSUE_TEMPLATE/copyright-removal.yml)을 통해 접수해 주세요.",
      starHistoryHeading: "⭐ Star History",
      footerNote: "Maintained by OpenDesign Lab · Built for [banana3.live](https://banana3.live) & [Banana3.live Studio](https://banana3.live).",
    },
  },
  {
    code: "es-ES",
    filename: "README_es-ES.md",
    badgeLabel: "Español",
    dataLocale: "en",
    ui: {
      bannerAlt: "Awesome Nano Banana 3 Prompts — Explora la galería interactiva en Banana3.live",
      title: "🍌 Awesome Nano Banana 3 Prompts (Español)",
      subtitle:
        "Prompts listos para producción diseñados para las **10 capacidades clave de Nano Banana 3** y **6 escenarios comerciales** — impulsando **[Banana3.live](https://banana3.live)** y **[Banana3.live Studio](https://banana3.live)**.",
      ctaGalleryPrimary: "🌐 Explorar galería visual en Banana3.live",
      ctaStudioPrimary: "⚡ Abrir Banana3.live Studio",
      galleryHeading: "🌐 Explora en la galería web de Banana3.live",
      galleryIntro:
        "Leer prompts en Markdown es ideal para control de versiones, pero **[banana3.live](https://banana3.live)** ofrece cuadrícula visual, personalizador de variables en vivo, filtros por capacidad y ejecución con un clic en Banana3.live Studio.",
      tableColFeature: "Característica",
      tableColGithub: "GitHub README",
      tableColWeb: "Galería banana3.live",
      compVisualGrid: ["Cuadrícula visual", "Lista lineal secuencial", "✅ Cuadrícula visual en alta resolución con vista previa"],
      compLiveVars: ["Editor de variables en vivo", "Buscar y reemplazar manualmente", "✅ Formulario interactivo para variables `{argument}`"],
      compCapFilters: ["Filtros de 10 capacidades NB3", "Ctrl+F manual / anclas", "✅ Filtrado instantáneo por capacidades y etiquetas"],
      compOneClickStudio: ["Ejecutar en 1 clic en Banana3.live Studio", "Enlace estático", "✅ Lanzamiento con prompt y variables preconfiguradas"],
      compInstantCopy: ["Copia instantánea", "Botón de bloque de código", "✅ Copia en 1 clic con valores ya sustituidos"],
      compScenePresets: ["Colecciones por escena comercial", "Lista de enlaces estática", "✅ Colecciones dedicadas (E-Commerce, Marca, UI, Videojuegos)"],
      whatsNewHeading: "✨ Novedades en Nano Banana 3 (10 capacidades clave)",
      whatsNewIntro:
        "Nano Banana 3 da el salto a la edición con bloqueo de píxeles, salida nativa 8K, capas transparentes, texto SVG editable sobre superficies y consistencia de marca con 14 referencias.",
      capColIndex: "#",
      capColName: "Capacidad",
      capColBadge: "Insignia",
      capColTagline: "Qué desbloquea",
      capColCount: "Prompts",
      browseCapHeading: "🧭 Explorar por capacidad",
      browseCapIntro: "Accede directamente a los filtros interactivos en **banana3.live** o revísalos más abajo:",
      browseSceneHeading: "🎯 Explorar por escenario comercial",
      browseSceneIntro: "Flujos de trabajo organizados según casos de producción reales:",
      openInGallery: "Abrir en Banana3.live →",
      raycastHeading: "⚡ Sintaxis de variables dinámicas / Raycast",
      raycastIntro:
        "Los prompts utilizan **sintaxis de variables dinámicas compatible con Raycast** para reutilizar cada plantilla con distintos SKU, colores HEX, textos e iluminación:",
      raycastBullet1: "**En [banana3.live](https://banana3.live)**: Cada `{argument name=\"...\" default=\"...\"}` se convierte en un campo interactivo listo para copiar o lanzar en Banana3.live Studio.",
      raycastBullet2: "**En Raycast Snippets**: Pega cualquier prompt en Raycast y completa parámetros desde el teclado.",
      raycastBullet3: "**En pipelines por lotes**: Mapea cada variable a columnas CSV/JSON en tu flujo GCS.",
      statsHeading: "📊 Estadísticas del repositorio",
      statsColMetric: "Métrica",
      statsColValue: "Cantidad",
      statTotalPrompts: "Total de prompts curados",
      statFeaturedPrompts: "Prompts destacados (Featured)",
      statCapabilities: "Capacidades clave de Nano Banana 3",
      statScenes: "Escenarios comerciales",
      statVariablePrompts: "Prompts con variables dinámicas",
      statLastUpdated: "Última actualización",
      featuredHeading: "🌟 Prompts destacados",
      featuredIntro: "Selección de prompts de Nano Banana 3 de alto impacto listos para uso comercial inmediato.",
      allByCapHeading: "📚 Todos los prompts por capacidad",
      allByCapIntro: "Despliega cualquier capacidad para copiar el prompt completo o probarlo al instante en Banana3.live Studio.",
      promptsUnit: "prompts",
      workflowTipLabel: "Consejo de flujo",
      variablesLabel: "Variables dinámicas",
      varColName: "Variable",
      varColLabel: "Parámetro",
      varColDefault: "Valor predeterminado",
      customizeOnGallery: "🎨 Personalizar y ejecutar en Banana3.live",
      tryInStudio: "⚡ Probar en Banana3.live Studio",
      authorLabel: "Autor",
      refImagesRequired: "Imágenes ref.",
      refImagesNone: "Solo texto (0 refs)",
      exploreCapabilityOnWeb: "Ver toda la colección de esta capacidad en Banana3.live →",
      contributeHeading: "🤝 Cómo contribuir",
      contributeIntro:
        "¡Aceptamos prompts de Nano Banana 3 probados en producción! Cada prompt aprobado se publica en los 8 READMEs localizados y en **banana3.live** con atribución completa.",
      contributeIssueCta: "📝 Enviar vía formulario de Issue (sin código)",
      contributePrCta: "📖 Leer guía de contribución (flujo PR)",
      contributeSteps: [
        "Añade tu prompt a `data/prompts.json` siguiendo `SCHEMA.md` (con variables `{argument}` y campos EN/ZH).",
        "Ejecuta `npm run build` para validar el esquema y regenerar los 8 READMEs.",
        "Abre un Pull Request: CI validará los datos automáticamente.",
      ],
      licenseHeading: "📄 Licencia y derechos de autor",
      licenseBody:
        "Este repositorio está bajo la licencia **[Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE)**. Puedes compartir y adaptar los prompts con fines comerciales o personales dando el crédito correspondiente.",
      copyrightNotice:
        "Si eres el creador original y deseas actualizar la atribución o retirar contenido, abre una [solicitud de derechos de autor](.github/ISSUE_TEMPLATE/copyright-removal.yml).",
      starHistoryHeading: "⭐ Historial de estrellas",
      footerNote: "Mantenido por OpenDesign Lab · Creado para [banana3.live](https://banana3.live) y [Banana3.live Studio](https://banana3.live).",
    },
  },
  {
    code: "fr-FR",
    filename: "README_fr-FR.md",
    badgeLabel: "Français",
    dataLocale: "en",
    ui: {
      bannerAlt: "Awesome Nano Banana 3 Prompts — Parcourir la galerie interactive sur Banana3.live",
      title: "🍌 Awesome Nano Banana 3 Prompts (Français)",
      subtitle:
        "Prompts prêts pour la production couvrant les **10 capacités clés de Nano Banana 3** et **6 workflows commerciaux** — propulsant **[Banana3.live](https://banana3.live)** et **[Banana3.live Studio](https://banana3.live)**.",
      ctaGalleryPrimary: "🌐 Ouvrir la galerie visuelle Banana3.live",
      ctaStudioPrimary: "⚡ Lancer Banana3.live Studio",
      galleryHeading: "🌐 Parcourir sur la galerie web Banana3.live",
      galleryIntro:
        "GitHub README est idéal pour le versioning, mais **[banana3.live](https://banana3.live)** offre une grille visuelle, un éditeur de variables en temps réel, des filtres sur les 10 capacités et un lancement en un clic dans Banana3.live Studio.",
      tableColFeature: "Fonctionnalité",
      tableColGithub: "GitHub README",
      tableColWeb: "Galerie banana3.live",
      compVisualGrid: ["Grille visuelle", "Liste linéaire séquentielle", "✅ Grille visuelle HD avec aperçu comparatif"],
      compLiveVars: ["Personnalisation live des variables", "Rechercher/remplacer manuel", "✅ Champs interactifs pour chaque `{argument}`"],
      compCapFilters: ["Filtres 10 capacités NB3", "Ctrl+F manuel / ancres", "✅ Filtrage multi-critères instantané"],
      compOneClickStudio: ["Lancement 1 clic Banana3.live Studio", "Lien statique", "✅ Prompt pré-rempli avec vos variables personnalisées"],
      compInstantCopy: ["Copie instantanée", "Icône de bloc de code", "✅ Copie en 1 clic avec valeurs déjà substituées"],
      compScenePresets: ["Collections par usage commercial", "Liste de liens statique", "✅ Collections dédiées (E-Commerce, Marque, UI, Jeu)"],
      whatsNewHeading: "✨ Nouveautés de Nano Banana 3 (10 capacités clés)",
      whatsNewIntro:
        "Nano Banana 3 passe à l'édition à pixels verrouillés, la 8K native, la décomposition en calques transparents, le SVG éditable sur surface et la cohérence de marque sur 14 références.",
      capColIndex: "#",
      capColName: "Capacité",
      capColBadge: "Badge",
      capColTagline: "Ce qu'elle apporte",
      capColCount: "Prompts",
      browseCapHeading: "🧭 Parcourir par capacité",
      browseCapIntro: "Accédez directement aux collections filtrées sur **banana3.live** ou explorez-les ci-dessous :",
      browseSceneHeading: "🎯 Parcourir par scénario commercial",
      browseSceneIntro: "Workflows classés par cas d'usage métier réels :",
      openInGallery: "Ouvrir sur Banana3.live →",
      raycastHeading: "⚡ Syntaxe Raycast / Variables dynamiques",
      raycastIntro:
        "Chaque prompt utilise une **syntaxe de variables dynamiques compatible Raycast** pour réutiliser facilement vos modèles entre produits, codes HEX, textes et éclairages :",
      raycastBullet1: "**Sur [banana3.live](https://banana3.live)** : Chaque `{argument name=\"...\" default=\"...\"}` devient automatiquement un champ modifiable avant copie ou lancement.",
      raycastBullet2: "**Dans Raycast Snippets** : Collez le prompt tel quel pour remplir les paramètres au clavier.",
      raycastBullet3: "**En pipeline batch** : Reliez directement les noms de variables à vos colonnes CSV/JSON dans GCS.",
      statsHeading: "📊 Statistiques du dépôt",
      statsColMetric: "Indicateur",
      statsColValue: "Valeur",
      statTotalPrompts: "Nombre total de prompts",
      statFeaturedPrompts: "Prompts mis en avant (Featured)",
      statCapabilities: "Capacités clés Nano Banana 3",
      statScenes: "Scénarios commerciaux",
      statVariablePrompts: "Prompts avec variables dynamiques",
      statLastUpdated: "Dernière mise à jour",
      featuredHeading: "🌟 Prompts mis en avant",
      featuredIntro: "Sélection de prompts Nano Banana 3 éprouvés et immédiatement exploitables en production.",
      allByCapHeading: "📚 Tous les prompts par capacité",
      allByCapIntro: "Dépliez une capacité ci-dessous pour copier les prompts ou les lancer directement dans Banana3.live Studio.",
      promptsUnit: "prompts",
      workflowTipLabel: "Conseil workflow",
      variablesLabel: "Variables dynamiques",
      varColName: "Variable",
      varColLabel: "Paramètre",
      varColDefault: "Valeur par défaut",
      customizeOnGallery: "🎨 Personnaliser & lancer sur Banana3.live",
      tryInStudio: "⚡ Essayer dans Banana3.live Studio",
      authorLabel: "Auteur",
      refImagesRequired: "Images réf.",
      refImagesNone: "Texte seul (0 réf.)",
      exploreCapabilityOnWeb: "Voir toute la collection sur Banana3.live →",
      contributeHeading: "🤝 Comment contribuer",
      contributeIntro:
        "Partagez vos prompts Nano Banana 3 validés en production ! Chaque contribution fusionnée est publiée dans les 8 READMEs et sur **banana3.live** avec crédit complet.",
      contributeIssueCta: "📝 Soumettre via formulaire Issue (sans code)",
      contributePrCta: "📖 Lire le guide de contribution (workflow PR)",
      contributeSteps: [
        "Ajoutez votre entrée dans `data/prompts.json` selon `SCHEMA.md` (variables `{argument}` et champs EN/ZH).",
        "Lancez `npm run build` pour valider les données et régénérer les 8 READMEs.",
        "Ouvrez une Pull Request — la CI vérifie automatiquement la conformité.",
      ],
      licenseHeading: "📄 Licence & Attribution",
      licenseBody:
        "Ce dépôt est distribué sous licence **[Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE)**. Utilisation et adaptation commerciales autorisées avec attribution.",
      copyrightNotice:
        "Vous êtes l'auteur original et souhaitez modifier un crédit ou retirer un contenu ? Ouvrez une [demande de retrait / attribution](.github/ISSUE_TEMPLATE/copyright-removal.yml).",
      starHistoryHeading: "⭐ Historique des Stars",
      footerNote: "Maintenu par OpenDesign Lab · Conçu pour [banana3.live](https://banana3.live) & [Banana3.live Studio](https://banana3.live).",
    },
  },
  {
    code: "de-DE",
    filename: "README_de-DE.md",
    badgeLabel: "Deutsch",
    dataLocale: "en",
    ui: {
      bannerAlt: "Awesome Nano Banana 3 Prompts — Interaktive Galerie auf Banana3.live durchsuchen",
      title: "🍌 Awesome Nano Banana 3 Prompts (Deutsch)",
      subtitle:
        "Produktionsreife Prompts für alle **10 Kernfunktionen von Nano Banana 3** und **6 kommerzielle Workflows** — die Open-Source-Basis hinter **[Banana3.live](https://banana3.live)** und **[Banana3.live Studio](https://banana3.live)**.",
      ctaGalleryPrimary: "🌐 Visuelle Galerie auf Banana3.live öffnen",
      ctaStudioPrimary: "⚡ Banana3.live Studio starten",
      galleryHeading: "🌐 In der Banana3.live Web-Galerie stöbern",
      galleryIntro:
        "Markdown eignet sich perfekt für Versionierung, aber **[banana3.live](https://banana3.live)** bietet eine visuelle Galerie mit Live-Variablen-Editor, 10 Funktionsfiltern und Ein-Klick-Start in Banana3.live Studio.",
      tableColFeature: "Funktion",
      tableColGithub: "GitHub README",
      tableColWeb: "banana3.live Galerie",
      compVisualGrid: ["Visuelles Raster", "Lineare Textliste", "✅ Hochauflösendes Bildraster & Vorschau"],
      compLiveVars: ["Live-Variablen-Customizer", "Manuelles Suchen & Ersetzen", "✅ Interaktive Eingabefelder für `{argument}`-Variablen"],
      compCapFilters: ["10 NB3-Funktionsfilter", "Manuelles Strg+F / Sprungmarken", "✅ Sofortige Multi-Tag-Filterung über alle 10 Fähigkeiten"],
      compOneClickStudio: ["1-Klick-Start in Banana3.live Studio", "Statischer Link", "✅ Vorgefüllter Prompt inkl. angepasster Variablenwerte"],
      compInstantCopy: ["Sofort kopieren", "Codeblock-Kopiersymbol", "✅ 1-Klick-Kopie mit live ersetzten Variablen"],
      compScenePresets: ["Kommerzielle Szenen-Sammlungen", "Statische Linkliste", "✅ Kuratierte Sets (E-Commerce, Brand, UI, Games)"],
      whatsNewHeading: "✨ Was ist neu in Nano Banana 3 (10 Kernfunktionen)",
      whatsNewIntro:
        "Nano Banana 3 geht weit über Text-zu-Bild hinaus: pixelgesperrtes Masking, natives 8K, intelligente Ebenenzerlegung, editierbares SVG-Surface-Wrapping und Markenkonsistenz mit 14 Referenzen.",
      capColIndex: "#",
      capColName: "Fähigkeit",
      capColBadge: "Badge",
      capColTagline: "Vorteil",
      capColCount: "Prompts",
      browseCapHeading: "🧭 Nach Fähigkeit durchsuchen",
      browseCapIntro: "Springe direkt zu den gefilterten Sammlungen auf **banana3.live** oder klappe sie unten auf:",
      browseSceneHeading: "🎯 Nach kommerziellem Einsatzbereich",
      browseSceneIntro: "Workflows strukturiert nach realen Produktionsszenarien:",
      openInGallery: "Auf Banana3.live öffnen →",
      raycastHeading: "⚡ Raycast / Dynamische Variablensyntax",
      raycastIntro:
        "Alle Vorlagen nutzen **Raycast-kompatible dynamische Variablen**, damit du Farben, Produkte, Texte und Lichtstimmungen in Sekunden anpassen kannst:",
      raycastBullet1: "**Auf [banana3.live](https://banana3.live)**: Jedes `{argument name=\"...\" default=\"...\"}` wird automatisch zu einem Live-Eingabefeld vor dem Kopieren oder Starten.",
      raycastBullet2: "**In Raycast Snippets**: Direkt einfügen und Parameter blitzschnell per Tastatur befüllen.",
      raycastBullet3: "**In Batch-Pipelines**: Variablennamen direkt auf CSV-/JSON-Spalten in deiner GCS-Pipeline mappen.",
      statsHeading: "📊 Repository-Statistiken",
      statsColMetric: "Kennzahl",
      statsColValue: "Wert",
      statTotalPrompts: "Kuratierte Prompts gesamt",
      statFeaturedPrompts: "Ausgewählte Prompts (Featured)",
      statCapabilities: "Nano Banana 3 Kernfunktionen",
      statScenes: "Kommerzielle Szenarien",
      statVariablePrompts: "Prompts mit dynamischen Variablen",
      statLastUpdated: "Zuletzt aktualisiert",
      featuredHeading: "🌟 Ausgewählte Prompts (Featured)",
      featuredIntro: "Praxiserprobte Nano Banana 3 Top-Prompts für den sofortigen kommerziellen Einsatz.",
      allByCapHeading: "📚 Alle Prompts nach Fähigkeit",
      allByCapIntro: "Klappe eine beliebige Fähigkeit auf, um alle Prompts zu kopieren oder direkt im Banana3.live Studio zu testen.",
      promptsUnit: "Prompts",
      workflowTipLabel: "Workflow-Tipp",
      variablesLabel: "Dynamische Variablen",
      varColName: "Variable",
      varColLabel: "Parameter",
      varColDefault: "Standardwert",
      customizeOnGallery: "🎨 Auf Banana3.live anpassen & starten",
      tryInStudio: "⚡ Im Banana3.live Studio testen",
      authorLabel: "Autor",
      refImagesRequired: "Ref.-Bilder",
      refImagesNone: "Nur Text (0 Refs)",
      exploreCapabilityOnWeb: "Alle Prompts dieser Fähigkeit auf Banana3.live ansehen →",
      contributeHeading: "🤝 Mitwirken",
      contributeIntro:
        "Teile deine praxiserprobten Nano Banana 3 Prompts! Jeder übernommene Beitrag erscheint in allen 8 lokalisierten READMEs und auf **banana3.live** mit vollständiger Namensnennung.",
      contributeIssueCta: "📝 Per GitHub-Issue-Formular einreichen (ohne Code)",
      contributePrCta: "📖 Beitragsleitfaden lesen (PR-Workflow)",
      contributeSteps: [
        "Füge deinen Prompt gemäß `SCHEMA.md` in `data/prompts.json` hinzu (inkl. `{argument}`-Variablen und EN/ZH-Feldern).",
        "Führe `npm run build` aus, um das Schema zu prüfen und alle 8 READMEs neu zu generieren.",
        "Öffne einen Pull Request — CI prüft und synchronisiert automatisch.",
      ],
      licenseHeading: "📄 Lizenz & Urheberrecht",
      licenseBody:
        "Dieses Repository steht unter der Lizenz **[Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE)**. Kommerzielle und private Nutzung sowie Anpassung sind mit Quellenangabe erlaubt.",
      copyrightNotice:
        "Bist du der ursprüngliche Urheber und möchtest eine Anpassung der Nennung oder Entfernung beantragen? Nutze bitte das [Copyright-/Entfernungsformular](.github/ISSUE_TEMPLATE/copyright-removal.yml).",
      starHistoryHeading: "⭐ Star History",
      footerNote: "Gepflegt von OpenDesign Lab · Entwickelt für [banana3.live](https://banana3.live) & [Banana3.live Studio](https://banana3.live).",
    },
  },
];
