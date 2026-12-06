import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { LOCALES, type LocaleConfig, type ReadmeLocaleCode } from "./i18n.js";
import type { Capability, PromptItem, Scene } from "./types.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT_DIR, "data");

const SITE_URL = (process.env.PUBLIC_SITE_URL || "https://banana3.live").replace(/\/+$/, "");
const SITE_DISPLAY_NAME = "banana3.live";
const GITHUB_REPO_URL = (
  process.env.PUBLIC_GITHUB_REPO_URL || "https://github.com/nexu-io/awesome-nano-banana-3-prompts"
).replace(/\/+$/, "");

function extractRepoSlug(repoUrl: string): string {
  const match = /github\.com\/([^/]+\/[^/]+?)(?:\.git)?\/?$/.exec(repoUrl);
  return match ? match[1] : "nexu-io/awesome-nano-banana-3-prompts";
}

const REPO_SLUG = extractRepoSlug(GITHUB_REPO_URL);

/** Map README locales to banana3.live native localized route prefixes */
const SITE_LOCALE_PREFIX: Record<ReadmeLocaleCode, string> = {
  en: "",
  zh: "/zh",
  "zh-TW": "/zh",
  "ja-JP": "/ja",
  "ko-KR": "/ko",
  "es-ES": "/es",
  "fr-FR": "/fr",
  "de-DE": "/de",
};

/** Map repo capability IDs to banana3.live /features/<slug> & /prompts?cap=<slug> */
const LIVE_CAP_SLUG: Record<string, string> = {
  "precision-mask": "mask-edit",
  "local-selection": "local-select",
  "layer-decomposition": "layer-split",
  "hex-font-control": "hex-font-control",
  "transparent-cutout": "transparent-background",
  "editable-svg-scene": "svg-text-editor",
  "depth-relighting": "depth-relight",
  "native-8k-upscale": "8k-upscaler",
  "multi-ref-consistency": "brand-consistency",
  "batch-gcs-pipeline": "gcs-batch-api",
};

/** Map repo scene IDs to banana3.live /prompts?useCase=<slug> */
const LIVE_SCENE_USECASE: Record<string, string> = {
  "ecommerce-product": "ecommerce-hero",
  "brand-poster": "poster-flyer",
  "explainer-ppt": "infographic-edu-visual",
  "game-assets": "game-asset",
  "ui-design-canvas": "app-web-design",
  "video-keyframe": "comic-storyboard",
};

/** Map merged Studio entries (nb3-101..nb3-113) to their live banana3.live studio prompt IDs */
const LIVE_STUDIO_ID_MAP: Record<string, string> = {
  "nb3-101": "tile-mask-speaker",
  "nb3-102": "tile-local-pepper",
  "nb3-103": "tile-layer-sofa",
  "nb3-104": "tile-hex-font",
  "nb3-105": "tile-transparent-cutout",
  "nb3-106": "tile-svg-poster",
  "nb3-107": "tile-depth-relight",
  "nb3-108": "tile-8k-piano",
  "nb3-109": "tile-14ref-brand",
  "nb3-110": "tile-gcs-apollo",
  "nb3-111": "tile-agent-ecom",
  "nb3-112": "tile-agent-world",
  "nb3-113": "tile-agent-cinema",
};

/** YouMind-style Category Directory aligned 1:1 with banana3.live/prompts?useCase=... */
const LIVE_USE_CASE_DIRECTORY: Array<{ slug: string; en: string; zh: string }> = [
  { slug: "ecommerce-hero", en: "E-Commerce Main Image", zh: "电商主图" },
  { slug: "product-marketing", en: "Product Marketing", zh: "产品营销" },
  { slug: "poster-flyer", en: "Poster / Flyer", zh: "海报 / 传单" },
  { slug: "app-web-design", en: "App / Web Design", zh: "App / 网页设计" },
  { slug: "infographic-edu-visual", en: "Infographic / Edu Visual", zh: "信息图 / 知识解说" },
  { slug: "game-asset", en: "Game Asset", zh: "游戏素材" },
  { slug: "social-media-post", en: "Social Media Post", zh: "社交媒体配图" },
  { slug: "youtube-thumbnail", en: "YouTube Thumbnail", zh: "YouTube 封面" },
  { slug: "comic-storyboard", en: "Comic / Storyboard", zh: "漫画 / 分镜" },
  { slug: "profile-avatar", en: "Profile / Avatar", zh: "头像 / 人像" },
];

function readJson<T>(filename: string): T {
  const fullPath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing required data file: ${fullPath}`);
  }
  return JSON.parse(fs.readFileSync(fullPath, "utf8")) as T;
}

function toRepoImagePath(imagePath: string): string {
  if (/^https?:\/\//.test(imagePath)) return imagePath;
  const cleaned = imagePath.replace(/^\/+/, "");
  return cleaned.startsWith("public/") ? cleaned : `public/${cleaned}`;
}

function liveUrl(locale: LocaleConfig, subPath = ""): string {
  const prefix = SITE_LOCALE_PREFIX[locale.code] ?? "";
  if (!subPath || subPath === "/") {
    return prefix ? `${SITE_URL}${prefix}` : SITE_URL;
  }
  const normalized = subPath.startsWith("/") ? subPath : `/${subPath}`;
  return `${SITE_URL}${prefix}${normalized}`;
}

function livePromptUrl(locale: LocaleConfig, item: PromptItem): string {
  const liveId = LIVE_STUDIO_ID_MAP[item.id] ?? item.id;
  return liveUrl(locale, `/prompts?prompt=${encodeURIComponent(liveId)}`);
}

function liveFeatureUrl(locale: LocaleConfig, capId: string): string {
  const liveCap = LIVE_CAP_SLUG[capId] ?? capId;
  return liveUrl(locale, `/features/${encodeURIComponent(liveCap)}`);
}

function liveCapFilterUrl(locale: LocaleConfig, capId: string): string {
  const liveCap = LIVE_CAP_SLUG[capId] ?? capId;
  return liveUrl(locale, `/prompts?cap=${encodeURIComponent(liveCap)}`);
}

function liveUseCaseUrl(locale: LocaleConfig, useCaseSlug: string): string {
  return liveUrl(locale, `/prompts?useCase=${encodeURIComponent(useCaseSlug)}`);
}

function escapeTableCell(text: string): string {
  return text.replace(/\|/g, "\\|").replace(/\r?\n/g, " ").trim();
}

function escapeHtmlAttr(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildLanguageSwitcher(currentCode: LocaleConfig["code"]): string {
  return LOCALES.map((loc) => {
    const color = loc.code === currentCode ? "F5D033" : "334155";
    const encodedLabel = encodeURIComponent(loc.badgeLabel);
    return `[![${loc.badgeLabel}](https://img.shields.io/badge/${encodedLabel}-${color}?style=flat-square)](${loc.filename})`;
  }).join(" ");
}

function getLatestDate(prompts: PromptItem[]): string {
  const dates = prompts
    .map((p) => p.createdAt)
    .filter((d): d is string => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d))
    .sort();
  return dates.length > 0 ? dates[dates.length - 1] : new Date().toISOString().slice(0, 10);
}

function formatCreditLine(item: PromptItem, locale: LocaleConfig): string {
  const { ui, dataLocale } = locale;
  const authorDisplay = item.author.handle
    ? `${item.author.name} (${item.author.handle})`
    : item.author.name;
  const authorLink = item.author.url ? `[${authorDisplay}](${item.author.url})` : authorDisplay;
  const parts = [`${ui.authorLabel}: ${authorLink}`];
  if (item.sourceUrl) {
    const sourceLabel = item.sourceRepo
      ? item.sourceRepo
      : dataLocale === "zh"
      ? "原帖来源"
      : "Original Source";
    parts.push(`[${sourceLabel}](${item.sourceUrl})`);
  } else if (item.sourceRepo) {
    parts.push(`\`${item.sourceRepo}\``);
  }
  if (item.createdAt) {
    parts.push(item.createdAt);
  }
  return `*${parts.join(" · ")}*`;
}

function renderVisualShowcaseGrid(
  featuredPrompts: PromptItem[],
  locale: LocaleConfig,
  capMap: Map<string, Capability>
): string {
  const { dataLocale } = locale;
  const rows: string[] = [];
  rows.push("<table>");
  for (let i = 0; i < featuredPrompts.length; i += 2) {
    const pair = featuredPrompts.slice(i, i + 2);
    rows.push("  <tr>");
    for (const item of pair) {
      const loc = item[dataLocale];
      const cap = capMap.get(item.capability);
      const capName = cap ? cap[dataLocale].name : item.capability;
      const capBadge = cap ? cap.badge : item.modelBadge;
      const promptUrl = livePromptUrl(locale, item);
      const imgSrc = toRepoImagePath(item.image);
      const viewLabel = dataLocale === "zh" ? "前往 banana3.live 免费试玩 →" : "Try free on banana3.live →";

      rows.push('    <td width="50%" valign="top">');
      rows.push(
        `      <a href="${promptUrl}" target="_blank" rel="noopener noreferrer"><img src="${imgSrc}" alt="${escapeHtmlAttr(loc.title)}" width="100%" /></a><br />`
      );
      rows.push(`      <strong>${escapeHtmlAttr(loc.title)}</strong><br />`);
      rows.push(
        `      <code>${escapeHtmlAttr(capBadge)}</code> · ${escapeHtmlAttr(capName)} · <a href="${promptUrl}">${viewLabel}</a>`
      );
      rows.push("    </td>");
    }
    if (pair.length === 1) {
      rows.push('    <td width="50%"></td>');
    }
    rows.push("  </tr>");
  }
  rows.push("</table>");
  return rows.join("\n");
}

function renderFeaturedPrompt(
  item: PromptItem,
  locale: LocaleConfig,
  capMap: Map<string, Capability>,
  sceneMap: Map<string, Scene>
): string {
  const { ui, dataLocale } = locale;
  const loc = item[dataLocale];
  const cap = capMap.get(item.capability);
  const capName = cap ? cap[dataLocale].name : item.capability;
  const galleryPromptUrl = livePromptUrl(locale, item);
  const capUrl = liveFeatureUrl(locale, item.capability);
  const studioUrl = liveUrl(locale, "/create");
  const imgSrc = toRepoImagePath(item.image);

  const sceneNames = item.scenes
    .map((sid) => sceneMap.get(sid)?.[dataLocale].name ?? sid)
    .join(" / ");

  const refText = item.requiresReferenceImage
    ? `${ui.refImagesRequired}: ${item.referenceCount}`
    : ui.refImagesNone;

  const lines: string[] = [];
  lines.push(`### ${item.id.toUpperCase()} · ${loc.title}`);
  lines.push("");
  lines.push(
    `[**${capName}**](${capUrl}) · \`${item.aspectRatio}\` · \`${item.resolution}\` · \`${refText}\` · ${sceneNames}`
  );
  lines.push("");
  lines.push(
    `<a href="${galleryPromptUrl}" target="_blank" rel="noopener noreferrer"><img src="${imgSrc}" alt="${escapeHtmlAttr(loc.title)}" width="540" /></a>`
  );
  lines.push("");
  lines.push(loc.summary);
  lines.push("");
  lines.push("```text");
  lines.push(loc.prompt);
  lines.push("```");

  if (item.variables.length > 0) {
    const inlineVars = item.variables
      .map((v) => `\`${v.name}\` (\`${v.defaultValue}\`)`)
      .join(" · ");
    lines.push("");
    lines.push(`**${ui.variablesLabel}:** ${inlineVars}`);
  }

  if (loc.workflowTip) {
    lines.push("");
    lines.push(`> 💡 **${ui.workflowTipLabel}:** ${loc.workflowTip}`);
  }

  lines.push("");
  lines.push(
    `**[${ui.customizeOnGallery}](${galleryPromptUrl})** &nbsp;|&nbsp; **[${ui.tryInStudio}](${studioUrl})**`
  );
  lines.push("");
  lines.push(formatCreditLine(item, locale));
  lines.push("");
  lines.push("---");

  return lines.join("\n");
}

function renderCompactPrompt(
  item: PromptItem,
  locale: LocaleConfig,
  sceneMap: Map<string, Scene>
): string {
  const { ui, dataLocale } = locale;
  const loc = item[dataLocale];
  const galleryPromptUrl = livePromptUrl(locale, item);
  const studioUrl = liveUrl(locale, "/create");
  const imgSrc = toRepoImagePath(item.image);
  const sceneBadges = item.scenes
    .map((sid) => `\`${sceneMap.get(sid)?.[dataLocale].name ?? sid}\``)
    .join(" ");

  const lines: string[] = [];
  lines.push(`#### ${item.id.toUpperCase()} · [${loc.title}](${galleryPromptUrl})`);
  lines.push("");
  lines.push(`\`${item.aspectRatio}\` · \`${item.resolution}\` · ${sceneBadges}`);
  lines.push("");
  lines.push(
    `<a href="${galleryPromptUrl}" target="_blank" rel="noopener noreferrer"><img src="${imgSrc}" alt="${escapeHtmlAttr(loc.title)}" width="380" /></a>`
  );
  lines.push("");
  lines.push(loc.summary);
  lines.push("");
  lines.push("```text");
  lines.push(loc.prompt);
  lines.push("```");
  if (loc.workflowTip) {
    lines.push("");
    lines.push(`> 💡 **${ui.workflowTipLabel}:** ${loc.workflowTip}`);
  }
  lines.push("");
  lines.push(
    `**[${ui.customizeOnGallery}](${galleryPromptUrl})** · [${ui.tryInStudio}](${studioUrl}) · ${formatCreditLine(item, locale)}`
  );
  lines.push("");

  return lines.join("\n");
}

function renderReadme(
  locale: LocaleConfig,
  capabilities: Capability[],
  scenes: Scene[],
  prompts: PromptItem[]
): string {
  const { ui, dataLocale } = locale;
  const isZh = dataLocale === "zh";
  const sortedCapabilities = [...capabilities].sort((a, b) => a.index - b.index);
  const capMap = new Map(sortedCapabilities.map((c) => [c.id, c]));
  const sceneMap = new Map(scenes.map((s) => [s.id, s]));

  const promptsByCapability = new Map<string, PromptItem[]>();
  for (const cap of sortedCapabilities) {
    promptsByCapability.set(cap.id, []);
  }
  for (const p of prompts) {
    const list = promptsByCapability.get(p.capability) ?? [];
    list.push(p);
    promptsByCapability.set(p.capability, list);
  }

  const featuredPrompts = prompts.filter((p) => p.featured);
  const lastUpdated = getLatestDate(prompts);
  const siteHome = liveUrl(locale, "/");
  const promptsHome = liveUrl(locale, "/prompts");
  const studioHomeUrl = liveUrl(locale, "/create");
  const apiHomeUrl = liveUrl(locale, "/api");
  const agentHomeUrl = liveUrl(locale, "/agent");

  const quickStats = isZh
    ? `**${prompts.length}** 条去重精选模板（100% 独立实图） · 同步至 **34,000+** 全量词库 · **${sortedCapabilities.length}** 项 NB3 原生能力 · **${LOCALES.length}** 种语言 · 更新于 \`${lastUpdated}\``
    : `**${prompts.length}** Curated Templates (100% Unique Visuals) · Synced to **34,000+** Unified Prompts · **${sortedCapabilities.length}** Native NB3 Capabilities · **${LOCALES.length}** Languages · Updated \`${lastUpdated}\``;

  const showcaseTitle = isZh
    ? "## 🖼️ 十大原生能力视觉速览"
    : "## 🖼️ Visual Showcase (10 Native NB3 Capabilities)";
  const showcaseIntro = isZh
    ? `点击任意卡片直达 **[${SITE_DISPLAY_NAME}/zh/prompts](${promptsHome})**，免费领 100 张额度在线生图、实时调参或接入自己的 Agent。`
    : `Click any card to open **[${SITE_DISPLAY_NAME}/prompts](${promptsHome})**, customize variables, generate free online (100 free images), or call from your AI Agent.`;

  const sceneColScene = isZh ? "商业场景" : "Commercial Scene";
  const sceneColCount = isZh ? "数量" : "Count";
  const sceneColDesc = isZh ? "核心价值与直达入口" : "Best For & Live Launch";

  const lines: string[] = [];

  // 1. Clean Hero Block
  lines.push(`<div align="center">`);
  lines.push("");
  lines.push(
    `<a href="${promptsHome}" target="_blank" rel="noopener noreferrer"><img src="public/images/og-cover.png" alt="${escapeHtmlAttr(ui.bannerAlt)}" width="100%" /></a>`
  );
  lines.push("");
  lines.push(`# ${ui.title}`);
  lines.push("");
  lines.push(ui.subtitle);
  lines.push("");
  lines.push(
    [
      `[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)`,
      `[![GitHub stars](https://img.shields.io/github/stars/${REPO_SLUG}?style=flat&logo=github&color=F5D033)](${GITHUB_REPO_URL}/stargazers)`,
      `[![License: CC BY 4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)`,
      `[![Auto-Update](${GITHUB_REPO_URL}/actions/workflows/update-readme.yml/badge.svg)](${GITHUB_REPO_URL}/actions/workflows/update-readme.yml)`,
      `[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](docs/CONTRIBUTING.md)`,
    ].join(" ")
  );
  lines.push("");
  lines.push(buildLanguageSwitcher(locale.code));
  lines.push("");
  lines.push(
    `**[${ui.ctaGalleryPrimary}](${promptsHome})** &nbsp;•&nbsp; **[${ui.ctaStudioPrimary}](${studioHomeUrl})** &nbsp;•&nbsp; **[${isZh ? "🤖 接入任意 Agent (MCP/API)" : "🤖 Plug into Any Agent (MCP/API)"}](${apiHomeUrl})**`
  );
  lines.push("");
  lines.push(quickStats);
  lines.push("");
  lines.push(`</div>`);
  lines.push("");
  lines.push("---");
  lines.push("");

  // 2. Visual 2-Column Showcase right up front
  lines.push(showcaseTitle);
  lines.push("");
  lines.push(showcaseIntro);
  lines.push("");
  lines.push(renderVisualShowcaseGrid(featuredPrompts, locale, capMap));
  lines.push("");

  // 3. Why use banana3.live Web Gallery + Category Deep Links (YouMind-style funnel)
  lines.push(`## ${ui.galleryHeading}`);
  lines.push("");
  lines.push(ui.galleryIntro);
  lines.push("");
  lines.push(`| ${ui.tableColFeature} | ${ui.tableColGithub} | ${ui.tableColWeb} |`);
  lines.push("| :--- | :--- | :--- |");
  for (const row of [
    ui.compVisualGrid,
    ui.compLiveVars,
    ui.compCapFilters,
    ui.compOneClickStudio,
    ui.compInstantCopy,
    ui.compScenePresets,
  ]) {
    lines.push(`| **${row[0]}** | ${row[1]} | ${row[2]} |`);
  }
  lines.push("");

  // 3b. Browse by Category Deep Links (exact useCase & cap query params on banana3.live/prompts)
  lines.push(isZh ? "### 🏷️ 按分类直达 banana3.live 提示词库" : "### 🏷️ Browse by Category on banana3.live");
  lines.push("");
  const useCaseLinks = LIVE_USE_CASE_DIRECTORY.map(
    (uc) => `[${isZh ? uc.zh : uc.en}](${liveUseCaseUrl(locale, uc.slug)})`
  ).join(" · ");
  const capLinks = sortedCapabilities
    .map((cap) => `[${cap[dataLocale].name}](${liveCapFilterUrl(locale, cap.id)})`)
    .join(" · ");
  lines.push(`- **${isZh ? "应用场景 (Use Cases)" : "Use Cases"}:** ${useCaseLinks}`);
  lines.push(`- **${isZh ? "核心能力 (Capabilities)" : "NB3 Capabilities"}:** ${capLinks}`);
  lines.push("");

  // 4. Unified 10 Core Capabilities Table
  lines.push(`## ${ui.whatsNewHeading}`);
  lines.push("");
  lines.push(ui.whatsNewIntro);
  lines.push("");
  lines.push(
    `| ${ui.capColIndex} | ${ui.capColName} | ${ui.capColBadge} | ${ui.capColTagline} | ${ui.capColCount} |`
  );
  lines.push("| :---: | :--- | :---: | :--- | :---: |");
  for (const cap of sortedCapabilities) {
    const capLoc = cap[dataLocale];
    const count = promptsByCapability.get(cap.id)?.length ?? 0;
    const capPageUrl = liveFeatureUrl(locale, cap.id);
    const filterUrl = liveCapFilterUrl(locale, cap.id);
    lines.push(
      `| ${String(cap.index).padStart(2, "0")} | [**${escapeTableCell(capLoc.name)}**](${capPageUrl}) | \`${escapeTableCell(cap.badge)}\` | ${escapeTableCell(capLoc.tagline)} | [${count}](${filterUrl}) |`
    );
  }
  lines.push("");

  // 5. Crisp 6 Commercial Scenes Table
  lines.push(`## ${ui.browseSceneHeading}`);
  lines.push("");
  lines.push(ui.browseSceneIntro);
  lines.push("");
  lines.push(`| ${sceneColScene} | ${sceneColCount} | ${sceneColDesc} |`);
  lines.push("| :--- | :---: | :--- |");
  for (const scene of scenes) {
    const sceneLoc = scene[dataLocale];
    const mappedUseCase = LIVE_SCENE_USECASE[scene.id] ?? "product-marketing";
    const sceneFilterUrl = liveUseCaseUrl(locale, mappedUseCase);
    const scenePromptCount = prompts.filter((p) => p.scenes.includes(scene.id)).length;
    const ctaLabel = isZh ? scene.targetCtaLabelZh : scene.targetCtaLabelEn;
    lines.push(
      `| [**${escapeTableCell(sceneLoc.name)}**](${sceneFilterUrl}) | **${scenePromptCount}** | ${escapeTableCell(sceneLoc.description)} · [**${escapeTableCell(ctaLabel)} →**](${studioHomeUrl}) |`
    );
  }
  lines.push("");

  // 6. Featured Prompts (Full copy-ready prompts)
  lines.push(`## ${ui.featuredHeading}`);
  lines.push("");
  lines.push(ui.featuredIntro);
  lines.push("");
  for (const item of featuredPrompts) {
    lines.push(renderFeaturedPrompt(item, locale, capMap, sceneMap));
    lines.push("");
  }

  // 7. Full Curated Library (Collapsible by capability)
  lines.push(`## ${ui.allByCapHeading}`);
  lines.push("");
  lines.push(ui.allByCapIntro);
  lines.push("");

  for (const cap of sortedCapabilities) {
    const capLoc = cap[dataLocale];
    const items = promptsByCapability.get(cap.id) ?? [];
    const capPageUrl = liveFeatureUrl(locale, cap.id);
    const capFilterUrl = liveCapFilterUrl(locale, cap.id);

    lines.push("<details>");
    lines.push(
      `<summary><strong>${String(cap.index).padStart(2, "0")}. ${escapeHtmlAttr(capLoc.name)}</strong> — <code>${escapeHtmlAttr(cap.badge)}</code> (${items.length} ${ui.promptsUnit})</summary>`
    );
    lines.push("");
    lines.push(`> ${capLoc.description}`);
    lines.push(`>`);
    lines.push(`> **[${ui.exploreCapabilityOnWeb}](${capFilterUrl})** · [${isZh ? "能力详解页" : "Capability Deep Dive"}](${capPageUrl})`);
    lines.push("");

    for (const item of items) {
      lines.push(renderCompactPrompt(item, locale, sceneMap));
    }

    lines.push("</details>");
    lines.push("");
  }

  // 7b. YouMind-style Overflow CTA Block for the 34,000+ Unified Prompt Library
  lines.push("---");
  lines.push("");
  lines.push(`<div align="center">`);
  lines.push("");
  if (isZh) {
    lines.push(`### 🎯 还有 34,000+ 条社区提示词与模板在 banana3.live 等你探索`);
    lines.push("");
    lines.push(
      `受限于 GitHub README 篇幅，这里仅精选展示 **${prompts.length}** 条 Nano Banana 3 核心模板。前往 **[banana3.live/zh/prompts](${promptsHome})** 体验完整词库：`
    );
    lines.push("");
    lines.push(
      `✨ **免费 100 张额度在线生图** &nbsp;·&nbsp; 🔍 **34,000+ 词库全文秒搜** &nbsp;·&nbsp; 🤖 **MCP/API 直连任意 Agent** &nbsp;·&nbsp; 🌍 **14 种语言支持**`
    );
    lines.push("");
    lines.push(`**[👉 浏览全部 34,000+ 提示词库 →](${promptsHome})** &nbsp;|&nbsp; **[⚡ 立即免费生图（送 100 张）](${studioHomeUrl})**`);
  } else {
    lines.push(`### 🎯 34,000+ More Community Prompts & Templates on banana3.live`);
    lines.push("");
    lines.push(
      `Due to GitHub README length limits, this page highlights **${prompts.length}** flagship Nano Banana 3 templates. Explore the full unified library on **[banana3.live/prompts](${promptsHome})**:`
    );
    lines.push("");
    lines.push(
      `✨ **100 Free Online Generations** &nbsp;·&nbsp; 🔍 **Instant Full-Text Search across 34,000+ Prompts** &nbsp;·&nbsp; 🤖 **Plug into Any Agent via MCP/API** &nbsp;·&nbsp; 🌍 **14 Languages**`
    );
    lines.push("");
    lines.push(`**[👉 Browse All 34,000+ Prompts in Web Gallery →](${promptsHome})** &nbsp;|&nbsp; **[⚡ Start Free (100 Images)](${studioHomeUrl})**`);
  }
  lines.push("");
  lines.push(`</div>`);
  lines.push("");

  // 8. Plug into Any AI Agent (MCP & API) — banana3.live differentiator over YouMind!
  if (isZh) {
    lines.push(`## 🤖 接入你自己的 AI Agent（MCP & 统一 API）`);
    lines.push("");
    lines.push(
      `不同于只能网页手点的工具，**[banana3.live](${siteHome})** 的全部 100 张免费额度与模板能力都可以通过 **MCP** 或 **OpenAI 兼容 API** 直接接入 **Claude Code、Codex、Cursor 或你自建的任意 Agent**，让 Agent 自动调 Nano Banana 3 生图、拆层、抠图和批量出图。`
    );
    lines.push("");
    lines.push(`- **[🔌 查看 API & MCP 接入文档 →](${apiHomeUrl})**`);
    lines.push(`- **[⚡ 体验多资产 Agent 套图工作台 →](${agentHomeUrl})**`);
    lines.push("");
  } else {
    lines.push(`## 🤖 Plug into Any AI Agent (MCP & Unified API)`);
    lines.push("");
    lines.push(
      `Beyond the web studio, your **100 free generations** and every Nano Banana 3 template on **[banana3.live](${siteHome})** can be called directly from **Claude Code, Codex, Cursor, or any custom AI Agent** via native **MCP tools** or **REST API**.`
    );
    lines.push("");
    lines.push(`- **[🔌 View API & MCP Setup Guide →](${apiHomeUrl})**`);
    lines.push(`- **[⚡ Open Multi-Asset Agent Studio →](${agentHomeUrl})**`);
    lines.push("");
  }

  // 9. Dynamic Variable Syntax
  lines.push(`## ${ui.raycastHeading}`);
  lines.push("");
  lines.push(ui.raycastIntro);
  lines.push("");
  lines.push("```text");
  lines.push(
    'Recolor only the woven knit upper of the running shoe to exact hex {argument name="hex_color" default="#E63946"} while keeping sole texture, laces, and studio shadows 100% pixel-locked.'
  );
  lines.push("```");
  lines.push("");
  lines.push(`- ${ui.raycastBullet1}`);
  lines.push(`- ${ui.raycastBullet2}`);
  lines.push(`- ${ui.raycastBullet3}`);
  lines.push("");

  // 10. Contribute (Dual-Track Issue Auto-Sync + PR), License & Star History
  lines.push(`## ${ui.contributeHeading}`);
  lines.push("");
  lines.push(ui.contributeIntro);
  lines.push("");
  lines.push(
    `**[${ui.contributeIssueCta}](${GITHUB_REPO_URL}/issues/new?template=submit-prompt.yml)** &nbsp;|&nbsp; **[${ui.contributePrCta}](docs/CONTRIBUTING.md)**`
  );
  lines.push("");
  ui.contributeSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. ${step}`);
  });
  lines.push("");

  lines.push(`## ${ui.licenseHeading}`);
  lines.push("");
  lines.push(ui.licenseBody);
  lines.push("");
  lines.push(ui.copyrightNotice);
  lines.push("");

  lines.push(`## ${ui.starHistoryHeading}`);
  lines.push("");
  lines.push(
    `[![Star History Chart](https://api.star-history.com/svg?repos=${REPO_SLUG}&type=Date)](https://star-history.com/#${REPO_SLUG}&Date)`
  );
  lines.push("");
  lines.push("---");
  lines.push("");
  lines.push(
    `<div align="center"><strong><a href="${promptsHome}">${isZh ? "🌐 浏览 banana3.live 模板库" : "🌐 View in Web Gallery"}</a></strong> • <strong><a href="${GITHUB_REPO_URL}/issues/new?template=submit-prompt.yml">${isZh ? "📝 投稿提示词" : "📝 Submit a Prompt"}</a></strong> • <strong><a href="${GITHUB_REPO_URL}/blob/main/docs/CONTRIBUTING.md">${isZh ? "🔀 提 PR 贡献模板" : "🔀 Submit a PR"}</a></strong> • <strong><a href="${GITHUB_REPO_URL}">⭐ Star</a></strong><br /><sub>${ui.footerNote}</sub></div>`
  );
  lines.push("");

  return lines.join("\n");
}

function main(): void {
  const capabilities = readJson<Capability[]>("capabilities.json");
  const scenes = readJson<Scene[]>("scenes.json");
  const prompts = readJson<PromptItem[]>("prompts.json");

  for (const locale of LOCALES) {
    const markdown = renderReadme(locale, capabilities, scenes, prompts);
    const outPath = path.join(ROOT_DIR, locale.filename);
    fs.writeFileSync(outPath, markdown, "utf8");
    console.log(`✅ Generated ${locale.filename} (${markdown.length.toLocaleString()} bytes)`);
  }

  console.log(
    `\n🎉 Successfully generated ${LOCALES.length} localized README files targeting ${SITE_URL} from ${prompts.length} prompts across ${capabilities.length} capabilities and ${scenes.length} scenes.`
  );
}

main();
