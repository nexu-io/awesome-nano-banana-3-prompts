import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { LOCALES, type LocaleConfig } from "./i18n.js";
import type { Capability, PromptItem, Scene } from "./types.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT_DIR, "data");

const SITE_URL = (process.env.PUBLIC_SITE_URL || "https://apps.open-design.ai").replace(/\/+$/, "");
const SCENE_CTA_URL = (
  process.env.PUBLIC_SCENE_CTA_URL || "https://apps.open-design.ai"
).replace(/\/+$/, "");
const HAS_GALLERY_SUBPATHS = !SITE_URL.includes("apps.open-design.ai");
const SITE_DISPLAY_NAME = HAS_GALLERY_SUBPATHS ? "Banana3.live" : "OpenDesign Apps";
const GITHUB_REPO_URL = (
  process.env.PUBLIC_GITHUB_REPO_URL || "https://github.com/nexu-io/awesome-nano-banana-3-prompts"
).replace(/\/+$/, "");

function extractRepoSlug(repoUrl: string): string {
  const match = /github\.com\/([^/]+\/[^/]+?)(?:\.git)?\/?$/.exec(repoUrl);
  return match ? match[1] : "nexu-io/awesome-nano-banana-3-prompts";
}

const REPO_SLUG = extractRepoSlug(GITHUB_REPO_URL);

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

function localizedSiteUrl(locale: LocaleConfig, subPath = ""): string {
  if (!HAS_GALLERY_SUBPATHS) {
    const params = new URLSearchParams({
      utm_source: "github",
      utm_medium: "readme",
      utm_campaign: "nb3_launch",
    });
    const promptMatch = /^\/prompts\/([^/]+)\/?$/.exec(subPath);
    const capMatch = /^\/capabilities\/([^/]+)\/?$/.exec(subPath);
    if (promptMatch) {
      params.set("prompt_slug", decodeURIComponent(promptMatch[1]));
    } else if (capMatch) {
      params.set("capability", decodeURIComponent(capMatch[1]));
    } else if (subPath.startsWith("?")) {
      const incoming = new URLSearchParams(subPath.slice(1));
      for (const [k, v] of incoming.entries()) {
        params.set(k, v);
      }
    }
    return `${SITE_URL}/?${params.toString()}`;
  }
  const prefix = locale.dataLocale === "zh" ? "/zh" : "";
  if (!subPath || subPath === "/") {
    return prefix ? `${SITE_URL}${prefix}/` : SITE_URL;
  }
  if (subPath.startsWith("?")) {
    return `${SITE_URL}${prefix}/${subPath}`;
  }
  const normalized = subPath.startsWith("/") ? subPath : `/${subPath}`;
  return `${SITE_URL}${prefix}${normalized}`;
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

function resolvePromptDefaults(promptText: string, variables: PromptItem["variables"]): string {
  const defaults = new Map((variables ?? []).map((v) => [v.name, v.defaultValue]));
  return promptText.replace(
    /\{argument\s+name="([a-zA-Z0-9_-]+)"(?:\s+default="([^"]*)")?\}/g,
    (_match, name: string, inlineDefault?: string) => inlineDefault ?? defaults.get(name) ?? name
  );
}

function buildCompactStudioUrl(
  item: PromptItem,
  promptText: string,
  firstScene: string
): string {
  const resolved = resolvePromptDefaults(promptText, item.variables);
  // Keep README markdown clean and safe from URL length limits while still pre-filling prompt context
  const safePrompt = resolved.length > 320 ? `${resolved.slice(0, 317).trimEnd()}...` : resolved;
  const params = new URLSearchParams({
    utm_source: "github",
    utm_medium: "readme_prompt",
    utm_campaign: "nb3_launch",
    prompt_id: item.id,
    capability: item.capability,
    scene: firstScene,
    prompt: safePrompt,
  });
  return `${SCENE_CTA_URL}?${params.toString()}`;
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
      const promptUrl = localizedSiteUrl(locale, `/prompts/${encodeURIComponent(item.slug)}/`);
      const imgSrc = toRepoImagePath(item.image);
      const viewLabel = dataLocale === "zh" ? "查看 / 改变量 →" : "Customize & Copy →";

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
  const firstScene = item.scenes[0] ?? "ecommerce-product";
  const galleryPromptUrl = localizedSiteUrl(locale, `/prompts/${encodeURIComponent(item.slug)}/`);
  const capUrl = localizedSiteUrl(locale, `/capabilities/${encodeURIComponent(item.capability)}/`);
  const studioUrl = buildCompactStudioUrl(item, loc.prompt, firstScene);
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
  const firstScene = item.scenes[0] ?? "ecommerce-product";
  const galleryPromptUrl = localizedSiteUrl(locale, `/prompts/${encodeURIComponent(item.slug)}/`);
  const studioUrl = buildCompactStudioUrl(item, loc.prompt, firstScene);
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
    `[${ui.customizeOnGallery}](${galleryPromptUrl}) · [${ui.tryInStudio}](${studioUrl}) · ${formatCreditLine(item, locale)}`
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
  const siteHome = localizedSiteUrl(locale, "/");
  const studioHomeUrl = `${SCENE_CTA_URL}?utm_source=github&utm_medium=readme_hero&utm_campaign=nb3_launch`;

  const quickStats =
    dataLocale === "zh"
      ? `**${prompts.length}** 条去重精选提示词（100% 独立实图） · **${sortedCapabilities.length}** 项 NB3 原生能力 · **${scenes.length}** 大商业场景 · **${LOCALES.length}** 种语言 · 更新于 \`${lastUpdated}\``
      : `**${prompts.length}** Curated Prompts (100% Unique Visuals) · **${sortedCapabilities.length}** Native NB3 Capabilities · **${scenes.length}** Commercial Scenes · **${LOCALES.length}** Languages · Updated \`${lastUpdated}\``;

  const showcaseTitle =
    dataLocale === "zh" ? "## 🖼️ 十大原生能力视觉速览" : "## 🖼️ Visual Showcase (10 Native NB3 Capabilities)";
  const showcaseIntro =
    dataLocale === "zh"
      ? `点击任意卡片即可前往 **[${SITE_DISPLAY_NAME}](${siteHome})** 在线体验、复制完整提示词或一键运行。`
      : `Click any card to open **[${SITE_DISPLAY_NAME}](${siteHome})**, customize parameters, copy the prompt, or run live.`;

  const sceneColScene = dataLocale === "zh" ? "商业场景" : "Commercial Scene";
  const sceneColCount = dataLocale === "zh" ? "数量" : "Count";
  const sceneColDesc = dataLocale === "zh" ? "核心价值与直达入口" : "Best For & Studio Launch";

  const lines: string[] = [];

  // 1. Clean Hero Block
  lines.push(`<div align="center">`);
  lines.push("");
  lines.push(
    `<a href="${siteHome}" target="_blank" rel="noopener noreferrer"><img src="public/images/og-cover.png" alt="${escapeHtmlAttr(ui.bannerAlt)}" width="100%" /></a>`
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
    `**[${ui.ctaGalleryPrimary}](${siteHome})** &nbsp;•&nbsp; **[${ui.ctaStudioPrimary}](${studioHomeUrl})**`
  );
  lines.push("");
  lines.push(quickStats);
  lines.push("");
  lines.push(`</div>`);
  lines.push("");
  lines.push("---");
  lines.push("");

  // 2. Visual 2-Column Showcase right up front for instant scannability
  lines.push(showcaseTitle);
  lines.push("");
  lines.push(showcaseIntro);
  lines.push("");
  lines.push(renderVisualShowcaseGrid(featuredPrompts, locale, capMap));
  lines.push("");

  // 3. Why use Banana3.live Web Gallery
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

  // 4. Unified 10 Core Capabilities Table (zero duplication!)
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
    const capPageUrl = localizedSiteUrl(locale, `/capabilities/${encodeURIComponent(cap.id)}/`);
    const filterUrl = localizedSiteUrl(locale, `?capability=${encodeURIComponent(cap.id)}`);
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
    const sceneFilterUrl = localizedSiteUrl(locale, `?scene=${encodeURIComponent(scene.id)}`);
    const scenePromptCount = prompts.filter((p) => p.scenes.includes(scene.id)).length;
    const ctaLabel = dataLocale === "zh" ? scene.targetCtaLabelZh : scene.targetCtaLabelEn;
    const studioSceneUrl = `${SCENE_CTA_URL}?utm_source=github&utm_medium=readme_scene&utm_campaign=nb3_launch&scene=${encodeURIComponent(scene.id)}`;
    lines.push(
      `| [**${escapeTableCell(sceneLoc.name)}**](${sceneFilterUrl}) | **${scenePromptCount}** | ${escapeTableCell(sceneLoc.description)} · [**${escapeTableCell(ctaLabel)} →**](${studioSceneUrl}) |`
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

  // 7. Full Library (All 80 Prompts collapsible by capability)
  lines.push(`## ${ui.allByCapHeading}`);
  lines.push("");
  lines.push(ui.allByCapIntro);
  lines.push("");

  for (const cap of sortedCapabilities) {
    const capLoc = cap[dataLocale];
    const items = promptsByCapability.get(cap.id) ?? [];
    const capPageUrl = localizedSiteUrl(locale, `/capabilities/${encodeURIComponent(cap.id)}/`);

    lines.push("<details>");
    lines.push(
      `<summary><strong>${String(cap.index).padStart(2, "0")}. ${escapeHtmlAttr(capLoc.name)}</strong> — <code>${escapeHtmlAttr(cap.badge)}</code> (${items.length} ${ui.promptsUnit})</summary>`
    );
    lines.push("");
    lines.push(`> ${capLoc.description}`);
    lines.push(`>`);
    lines.push(`> **[${ui.exploreCapabilityOnWeb}](${capPageUrl})**`);
    lines.push("");

    for (const item of items) {
      lines.push(renderCompactPrompt(item, locale, sceneMap));
    }

    lines.push("</details>");
    lines.push("");
  }

  // 8. Dynamic Variable Syntax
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

  // 9. Contribute, License & Star History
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
  lines.push(`<div align="center"><sub>${ui.footerNote}</sub></div>`);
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
    `\n🎉 Successfully generated ${LOCALES.length} localized README files from ${prompts.length} prompts across ${capabilities.length} capabilities and ${scenes.length} scenes.`
  );
}

main();
