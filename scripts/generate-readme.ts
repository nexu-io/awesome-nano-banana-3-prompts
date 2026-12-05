import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { LOCALES, type LocaleConfig } from "./i18n.js";
import type { Capability, PromptItem, Scene } from "./types.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT_DIR, "data");

const SITE_URL = (process.env.PUBLIC_SITE_URL || "https://banana3.live").replace(/\/+$/, "");
const SCENE_CTA_URL = (
  process.env.PUBLIC_SCENE_CTA_URL || "https://apps.open-design.ai/nano-banana-3"
).replace(/\/+$/, "");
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

function escapeTableCell(text: string): string {
  return text.replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}

function escapeHtmlAttr(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function resolvePromptDefaults(promptText: string, variables: PromptItem["variables"]): string {
  const defaults = new Map(variables.map((v) => [v.name, v.defaultValue]));
  return promptText.replace(
    /\{argument\s+name="([a-zA-Z0-9_-]+)"(?:\s+default="([^"]*)")?\}/g,
    (_match, name: string, inlineDefault?: string) => inlineDefault ?? defaults.get(name) ?? name
  );
}

function buildStudioUrl(
  promptText: string,
  variables: PromptItem["variables"],
  capabilitySlug: string,
  sceneSlug: string
): string {
  const resolved = resolvePromptDefaults(promptText, variables);
  // Keep URL well within safe browser/markdown length while preserving full prompt whenever possible
  const safePrompt = resolved.length > 1200 ? `${resolved.slice(0, 1197)}...` : resolved;
  const params = new URLSearchParams({
    utm_source: "banana3.live",
    utm_medium: "prompt_card",
    utm_campaign: "nb3_launch",
    prompt: safePrompt,
    capability: capabilitySlug,
    scene: sceneSlug,
  });
  return `${SCENE_CTA_URL}?${params.toString()}`;
}

function buildLanguageSwitcher(currentCode: LocaleConfig["code"]): string {
  return LOCALES.map((loc) => {
    const color = loc.code === currentCode ? "F59E0B" : "334155";
    const encodedLabel = encodeURIComponent(loc.badgeLabel);
    return `[![${loc.badgeLabel}](https://img.shields.io/badge/${encodedLabel}-${color}?style=for-the-badge)](${loc.filename})`;
  }).join(" ");
}

function getLatestDate(prompts: PromptItem[]): string {
  const dates = prompts
    .map((p) => p.createdAt)
    .filter((d): d is string => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d))
    .sort();
  return dates.length > 0 ? dates[dates.length - 1] : new Date().toISOString().slice(0, 10);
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
  const sceneBadges = item.scenes
    .map((sid) => {
      const s = sceneMap.get(sid);
      const label = s ? s[dataLocale].name : sid;
      return `[\`${label}\`](${SITE_URL}/?scene=${encodeURIComponent(sid)})`;
    })
    .join(" · ");

  const firstScene = item.scenes[0] ?? "ecommerce-product";
  const galleryPromptUrl = `${SITE_URL}/prompts/${encodeURIComponent(item.slug)}`;
  const studioUrl = buildStudioUrl(loc.prompt, item.variables, item.capability, firstScene);
  const imgSrc = toRepoImagePath(item.image);
  const refBadge = item.requiresReferenceImage
    ? `\`${ui.refImagesRequired}: ${item.referenceCount}\``
    : `\`${ui.refImagesNone}\``;

  const lines: string[] = [];
  lines.push(`### ${item.id.toUpperCase()} · ${loc.title}`);
  lines.push("");
  lines.push(
    `[\`${capName}\`](${SITE_URL}/capabilities/${encodeURIComponent(item.capability)}) · \`${item.modelBadge}\` · \`${item.aspectRatio}\` · \`${item.resolution}\` · ${refBadge} · ${sceneBadges}`
  );
  lines.push("");
  lines.push(
    `<a href="${galleryPromptUrl}" target="_blank" rel="noopener noreferrer"><img src="${imgSrc}" alt="${escapeHtmlAttr(loc.title)}" width="680" /></a>`
  );
  lines.push("");
  lines.push(loc.summary);
  lines.push("");
  lines.push(`> 💡 **${ui.workflowTipLabel}:** ${loc.workflowTip}`);
  lines.push("");
  lines.push("```text");
  lines.push(loc.prompt);
  lines.push("```");

  if (item.variables.length > 0) {
    lines.push("");
    lines.push(`**${ui.variablesLabel}:**`);
    lines.push("");
    lines.push(`| ${ui.varColName} | ${ui.varColLabel} | ${ui.varColDefault} |`);
    lines.push("| --- | --- | --- |");
    for (const v of item.variables) {
      const vLabel = dataLocale === "zh" ? v.labelZh : v.labelEn;
      lines.push(
        `| \`${escapeTableCell(v.name)}\` | ${escapeTableCell(vLabel)} | \`${escapeTableCell(v.defaultValue)}\` |`
      );
    }
  }

  lines.push("");
  lines.push(
    `**[${ui.customizeOnGallery}](${galleryPromptUrl})** &nbsp;|&nbsp; **[${ui.tryInStudio}](${studioUrl})**`
  );
  lines.push("");
  lines.push(`*${ui.authorLabel}: [${item.author.name} (${item.author.handle})](${item.author.url}) · ${item.createdAt}*`);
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
  const galleryPromptUrl = `${SITE_URL}/prompts/${encodeURIComponent(item.slug)}`;
  const studioUrl = buildStudioUrl(loc.prompt, item.variables, item.capability, firstScene);
  const imgSrc = toRepoImagePath(item.image);
  const sceneLabels = item.scenes
    .map((sid) => {
      const s = sceneMap.get(sid);
      return `\`${s ? s[dataLocale].name : sid}\``;
    })
    .join(" ");

  const lines: string[] = [];
  lines.push(`#### ${item.id.toUpperCase()} · [${loc.title}](${galleryPromptUrl})`);
  lines.push("");
  lines.push(
    `\`${item.modelBadge}\` · \`${item.aspectRatio}\` · \`${item.resolution}\` · ${sceneLabels}`
  );
  lines.push("");
  lines.push(
    `<a href="${galleryPromptUrl}" target="_blank" rel="noopener noreferrer"><img src="${imgSrc}" alt="${escapeHtmlAttr(loc.title)}" width="420" /></a>`
  );
  lines.push("");
  lines.push(loc.summary);
  lines.push("");
  lines.push("```text");
  lines.push(loc.prompt);
  lines.push("```");
  lines.push("");
  lines.push(`> 💡 **${ui.workflowTipLabel}:** ${loc.workflowTip}`);
  lines.push("");
  lines.push(
    `[${ui.customizeOnGallery}](${galleryPromptUrl}) · [${ui.tryInStudio}](${studioUrl}) · *${ui.authorLabel}: [${item.author.name}](${item.author.url})*`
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
  const variablePromptCount = prompts.filter((p) => p.variables.length > 0).length;
  const lastUpdated = getLatestDate(prompts);

  const studioHomeUrl = `${SCENE_CTA_URL}?utm_source=banana3.live&utm_medium=readme_hero&utm_campaign=nb3_launch`;

  const lines: string[] = [];

  // 1. Top clickable banner + Title + Badges + Language Switcher
  lines.push(`<div align="center">`);
  lines.push("");
  lines.push(
    `<a href="${SITE_URL}" target="_blank" rel="noopener noreferrer"><img src="public/images/og-cover.png" alt="${escapeHtmlAttr(ui.bannerAlt)}" width="100%" /></a>`
  );
  lines.push("");
  lines.push(`# ${ui.title}`);
  lines.push("");
  lines.push(ui.subtitle);
  lines.push("");
  lines.push(
    [
      `[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)`,
      `[![GitHub stars](https://img.shields.io/github/stars/${REPO_SLUG}?style=flat&logo=github&color=F59E0B)](${GITHUB_REPO_URL}/stargazers)`,
      `[![License: CC BY 4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)`,
      `[![Auto-Update README](${GITHUB_REPO_URL}/actions/workflows/update-readme.yml/badge.svg)](${GITHUB_REPO_URL}/actions/workflows/update-readme.yml)`,
      `[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](docs/CONTRIBUTING.md)`,
    ].join(" ")
  );
  lines.push("");
  lines.push(buildLanguageSwitcher(locale.code));
  lines.push("");
  lines.push(
    `**[${ui.ctaGalleryPrimary}](${SITE_URL})** &nbsp;•&nbsp; **[${ui.ctaStudioPrimary}](${studioHomeUrl})**`
  );
  lines.push("");
  lines.push(`</div>`);
  lines.push("");
  lines.push("---");
  lines.push("");

  // 2. Browse on Banana3.live Web Gallery comparison table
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

  // 3. What's New in Nano Banana 3 (10 Core Capabilities)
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
    const capUrl = `${SITE_URL}/capabilities/${encodeURIComponent(cap.id)}`;
    lines.push(
      `| ${String(cap.index).padStart(2, "0")} | [**${escapeTableCell(capLoc.name)}**](${capUrl}) | \`${escapeTableCell(cap.badge)}\` | ${escapeTableCell(capLoc.tagline)} | ${count} |`
    );
  }
  lines.push("");

  // 4. Browse by Capability & Browse by Commercial Scene
  lines.push(`## ${ui.browseCapHeading}`);
  lines.push("");
  lines.push(ui.browseCapIntro);
  lines.push("");
  for (const cap of sortedCapabilities) {
    const capLoc = cap[dataLocale];
    const count = promptsByCapability.get(cap.id)?.length ?? 0;
    const filterUrl = `${SITE_URL}/?capability=${encodeURIComponent(cap.id)}`;
    lines.push(
      `- **${String(cap.index).padStart(2, "0")}. [${capLoc.name}](${filterUrl})** \`${cap.badge}\` (${count} ${ui.promptsUnit}) — ${capLoc.tagline}`
    );
  }
  lines.push("");

  lines.push(`## ${ui.browseSceneHeading}`);
  lines.push("");
  lines.push(ui.browseSceneIntro);
  lines.push("");
  for (const scene of scenes) {
    const sceneLoc = scene[dataLocale];
    const sceneFilterUrl = `${SITE_URL}/?scene=${encodeURIComponent(scene.id)}`;
    const scenePromptCount = prompts.filter((p) => p.scenes.includes(scene.id)).length;
    const ctaLabel = dataLocale === "zh" ? scene.targetCtaLabelZh : scene.targetCtaLabelEn;
    const studioSceneUrl = `${SCENE_CTA_URL}?utm_source=banana3.live&utm_medium=readme_scene&utm_campaign=nb3_launch&scene=${encodeURIComponent(scene.id)}`;
    lines.push(
      `- **[${sceneLoc.name}](${sceneFilterUrl})** (${scenePromptCount} ${ui.promptsUnit}) — ${sceneLoc.description} ([${ctaLabel} →](${studioSceneUrl}))`
    );
  }
  lines.push("");

  // 5. Raycast / Dynamic Variable Syntax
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

  // 6. Statistics
  lines.push(`## ${ui.statsHeading}`);
  lines.push("");
  lines.push(`| ${ui.statsColMetric} | ${ui.statsColValue} |`);
  lines.push("| :--- | :---: |");
  lines.push(`| ${ui.statTotalPrompts} | **${prompts.length}** |`);
  lines.push(`| ${ui.statFeaturedPrompts} | **${featuredPrompts.length}** |`);
  lines.push(`| ${ui.statCapabilities} | **${sortedCapabilities.length}** |`);
  lines.push(`| ${ui.statScenes} | **${scenes.length}** |`);
  lines.push(`| ${ui.statVariablePrompts} | **${variablePromptCount}** |`);
  lines.push(`| ${ui.statLastUpdated} | \`${lastUpdated}\` |`);
  lines.push("");

  // 7. Featured Prompts
  lines.push(`## ${ui.featuredHeading}`);
  lines.push("");
  lines.push(ui.featuredIntro);
  lines.push("");
  for (const item of featuredPrompts) {
    lines.push(renderFeaturedPrompt(item, locale, capMap, sceneMap));
    lines.push("");
  }

  // 8. All Prompts by Capability (collapsible <details> sections)
  lines.push(`## ${ui.allByCapHeading}`);
  lines.push("");
  lines.push(ui.allByCapIntro);
  lines.push("");

  for (const cap of sortedCapabilities) {
    const capLoc = cap[dataLocale];
    const items = promptsByCapability.get(cap.id) ?? [];
    const capPageUrl = `${SITE_URL}/capabilities/${encodeURIComponent(cap.id)}`;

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

  // 9. How to Contribute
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

  // 10. License
  lines.push(`## ${ui.licenseHeading}`);
  lines.push("");
  lines.push(ui.licenseBody);
  lines.push("");
  lines.push(ui.copyrightNotice);
  lines.push("");

  // 11. Star History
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
