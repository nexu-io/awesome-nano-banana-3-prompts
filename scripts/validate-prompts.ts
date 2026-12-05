import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { Capability, PromptItem, Scene } from "./types.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT_DIR, "data");

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VAR_NAME_RE = /^[a-zA-Z0-9_-]+$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const RAW_ARG_RE = /\{argument\b[^}]*\}/g;
const STRICT_ARG_RE = /^\{argument\s+name="([a-zA-Z0-9_-]+)"(?:\s+default="([^"]*)")?\}$/;

const errors: string[] = [];
const warnings: string[] = [];

function addError(scope: string, message: string): void {
  errors.push(`[ERROR] ${scope}: ${message}`);
}

function addWarning(scope: string, message: string): void {
  warnings.push(`[WARN]  ${scope}: ${message}`);
}

function isNonEmptyString(val: unknown): val is string {
  return typeof val === "string" && val.trim().length > 0;
}

function readJsonArray<T>(filename: string): T[] {
  const fullPath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(fullPath)) {
    addError(filename, `File not found at ${fullPath}`);
    return [];
  }
  try {
    const raw = fs.readFileSync(fullPath, "utf8");
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      addError(filename, "Root JSON value must be an array.");
      return [];
    }
    if (parsed.length === 0) {
      addError(filename, "Array must not be empty.");
    }
    return parsed as T[];
  } catch (err) {
    addError(filename, `Failed to parse JSON: ${(err as Error).message}`);
    return [];
  }
}

function extractPlaceholders(scope: string, text: string): Set<string> {
  const found = new Set<string>();
  const matches = text.match(RAW_ARG_RE) ?? [];
  for (const token of matches) {
    const match = STRICT_ARG_RE.exec(token);
    if (!match) {
      addError(
        scope,
        `Malformed variable placeholder "${token}". Expected {argument name="var_name" default="value"} or {argument name="var_name"}.`
      );
      continue;
    }
    found.add(match[1]);
  }
  return found;
}

function checkImageAsset(scope: string, imagePath: string): void {
  if (!isNonEmptyString(imagePath)) {
    addError(scope, "image must be a non-empty string.");
    return;
  }
  if (/^https?:\/\//.test(imagePath)) {
    return;
  }
  const normalized = imagePath.replace(/^\/+/, "");
  const assetPath = normalized.startsWith("public/")
    ? path.join(ROOT_DIR, normalized)
    : path.join(ROOT_DIR, "public", normalized);
  if (!fs.existsSync(assetPath)) {
    addWarning(scope, `Referenced image not yet found at ${path.relative(ROOT_DIR, assetPath)}`);
  }
}

function main(): void {
  const capabilities = readJsonArray<Capability>("capabilities.json");
  const scenes = readJsonArray<Scene>("scenes.json");
  const prompts = readJsonArray<PromptItem>("prompts.json");

  const capabilityIds = new Set<string>();
  const capabilityIndexes = new Set<number>();
  const sceneIds = new Set<string>();

  // First pass: collect IDs for cross-reference validation
  for (const cap of capabilities) {
    if (isNonEmptyString(cap?.id)) capabilityIds.add(cap.id);
  }
  for (const scene of scenes) {
    if (isNonEmptyString(scene?.id)) sceneIds.add(scene.id);
  }

  // Validate capabilities.json
  const seenCapIds = new Set<string>();
  capabilities.forEach((cap, idx) => {
    const scope = `capabilities.json[${idx}] (${cap?.id ?? "unknown"})`;
    if (!isNonEmptyString(cap?.id) || !SLUG_RE.test(cap.id)) {
      addError(scope, `Invalid or missing slug id "${cap?.id}".`);
    } else if (seenCapIds.has(cap.id)) {
      addError(scope, `Duplicate capability id "${cap.id}".`);
    } else {
      seenCapIds.add(cap.id);
    }

    if (typeof cap?.index !== "number" || !Number.isInteger(cap.index) || cap.index < 1) {
      addError(scope, `index must be a positive integer (got ${String(cap?.index)}).`);
    } else if (capabilityIndexes.has(cap.index)) {
      addError(scope, `Duplicate capability index ${cap.index}.`);
    } else {
      capabilityIndexes.add(cap.index);
    }

    if (!isNonEmptyString(cap?.badge)) addError(scope, "badge must be non-empty.");
    checkImageAsset(scope, cap?.image);

    for (const locale of ["en", "zh"] as const) {
      const loc = cap?.[locale];
      if (!loc || typeof loc !== "object") {
        addError(scope, `Missing "${locale}" object.`);
        continue;
      }
      for (const field of ["name", "tagline", "description", "seoTitle", "seoDescription"] as const) {
        if (!isNonEmptyString(loc[field])) {
          addError(scope, `Missing or empty ${locale}.${field}.`);
        }
      }
    }

    if (!Array.isArray(cap?.bestScenes) || cap.bestScenes.length === 0) {
      addError(scope, "bestScenes must be a non-empty array.");
    } else {
      for (const sceneId of cap.bestScenes) {
        if (!sceneIds.has(sceneId)) {
          addError(scope, `bestScenes references unknown scene "${sceneId}".`);
        }
      }
    }
  });

  // Validate scenes.json
  const seenSceneIds = new Set<string>();
  scenes.forEach((scene, idx) => {
    const scope = `scenes.json[${idx}] (${scene?.id ?? "unknown"})`;
    if (!isNonEmptyString(scene?.id) || !SLUG_RE.test(scene.id)) {
      addError(scope, `Invalid or missing slug id "${scene?.id}".`);
    } else if (seenSceneIds.has(scene.id)) {
      addError(scope, `Duplicate scene id "${scene.id}".`);
    } else {
      seenSceneIds.add(scene.id);
    }

    for (const locale of ["en", "zh"] as const) {
      const loc = scene?.[locale];
      if (!loc || typeof loc !== "object") {
        addError(scope, `Missing "${locale}" object.`);
        continue;
      }
      for (const field of ["name", "description"] as const) {
        if (!isNonEmptyString(loc[field])) {
          addError(scope, `Missing or empty ${locale}.${field}.`);
        }
      }
    }

    if (!isNonEmptyString(scene?.targetCtaLabelEn)) addError(scope, "Missing targetCtaLabelEn.");
    if (!isNonEmptyString(scene?.targetCtaLabelZh)) addError(scope, "Missing targetCtaLabelZh.");

    if (!Array.isArray(scene?.recommendedCapabilities) || scene.recommendedCapabilities.length === 0) {
      addError(scope, "recommendedCapabilities must be a non-empty array.");
    } else {
      for (const capId of scene.recommendedCapabilities) {
        if (!capabilityIds.has(capId)) {
          addError(scope, `recommendedCapabilities references unknown capability "${capId}".`);
        }
      }
    }
  });

  // Validate prompts.json
  const seenPromptIds = new Set<string>();
  const seenPromptSlugs = new Set<string>();
  let featuredCount = 0;
  let totalVariables = 0;

  prompts.forEach((item, idx) => {
    const scope = `prompts.json[${idx}] (${item?.id ?? "unknown"})`;

    if (!isNonEmptyString(item?.id)) {
      addError(scope, "Missing or empty id.");
    } else if (seenPromptIds.has(item.id)) {
      addError(scope, `Duplicate prompt id "${item.id}".`);
    } else {
      seenPromptIds.add(item.id);
    }

    if (!isNonEmptyString(item?.slug) || !SLUG_RE.test(item.slug)) {
      addError(scope, `Invalid or missing slug "${item?.slug}" (must be lowercase kebab-case).`);
    } else if (seenPromptSlugs.has(item.slug)) {
      addError(scope, `Duplicate prompt slug "${item.slug}".`);
    } else {
      seenPromptSlugs.add(item.slug);
    }

    if (typeof item?.featured !== "boolean") {
      addError(scope, "featured must be a boolean.");
    } else if (item.featured) {
      featuredCount += 1;
    }

    if (!isNonEmptyString(item?.capability) || !capabilityIds.has(item.capability)) {
      addError(scope, `Invalid capability reference "${item?.capability}".`);
    }

    if (!Array.isArray(item?.scenes) || item.scenes.length === 0) {
      addError(scope, "scenes must be a non-empty array.");
    } else {
      const seenItemScenes = new Set<string>();
      for (const sceneId of item.scenes) {
        if (!sceneIds.has(sceneId)) {
          addError(scope, `Unknown scene reference "${sceneId}".`);
        }
        if (seenItemScenes.has(sceneId)) {
          addWarning(scope, `Duplicate scene "${sceneId}" in scenes array.`);
        }
        seenItemScenes.add(sceneId);
      }
    }

    if (!Array.isArray(item?.tags) || item.tags.length === 0) {
      addError(scope, "tags must be a non-empty array of strings.");
    } else {
      for (const tag of item.tags) {
        if (!isNonEmptyString(tag)) {
          addError(scope, "tags contains an empty or non-string entry.");
        }
      }
    }

    if (!isNonEmptyString(item?.modelBadge)) addError(scope, "Missing modelBadge.");
    if (!isNonEmptyString(item?.aspectRatio)) addError(scope, "Missing aspectRatio.");
    if (!isNonEmptyString(item?.resolution)) addError(scope, "Missing resolution.");

    if (typeof item?.requiresReferenceImage !== "boolean") {
      addError(scope, "requiresReferenceImage must be a boolean.");
    }
    if (
      typeof item?.referenceCount !== "number" ||
      !Number.isInteger(item.referenceCount) ||
      item.referenceCount < 0
    ) {
      addError(scope, "referenceCount must be a non-negative integer.");
    } else if (item.requiresReferenceImage && item.referenceCount === 0) {
      addWarning(scope, "requiresReferenceImage is true but referenceCount is 0.");
    }

    if (!item?.author || typeof item.author !== "object") {
      addError(scope, "Missing author object.");
    } else {
      if (!isNonEmptyString(item.author.name)) addError(scope, "Missing author.name.");
      if (!isNonEmptyString(item.author.handle)) addError(scope, "Missing author.handle.");
      if (!isNonEmptyString(item.author.url) || !/^https?:\/\//.test(item.author.url)) {
        addError(scope, `Invalid author.url "${item.author.url}".`);
      }
    }

    if (!isNonEmptyString(item?.createdAt) || !DATE_RE.test(item.createdAt)) {
      addError(scope, `Invalid createdAt "${item?.createdAt}" (expected YYYY-MM-DD).`);
    }

    checkImageAsset(scope, item?.image);

    for (const locale of ["en", "zh"] as const) {
      const loc = item?.[locale];
      if (!loc || typeof loc !== "object") {
        addError(scope, `Missing "${locale}" object.`);
        continue;
      }
      for (const field of ["title", "summary", "prompt", "workflowTip"] as const) {
        if (!isNonEmptyString(loc[field])) {
          addError(scope, `Missing or empty ${locale}.${field}.`);
        }
      }
    }

    // Validate variables and {argument name="..."} placeholders
    const declaredVars = new Set<string>();
    if (!Array.isArray(item?.variables)) {
      addError(scope, "variables must be an array.");
    } else {
      for (const [vIdx, variable] of item.variables.entries()) {
        const vScope = `${scope}.variables[${vIdx}]`;
        if (!isNonEmptyString(variable?.name) || !VAR_NAME_RE.test(variable.name)) {
          addError(vScope, `Invalid variable name "${variable?.name}".`);
        } else if (declaredVars.has(variable.name)) {
          addError(vScope, `Duplicate variable name "${variable.name}".`);
        } else {
          declaredVars.add(variable.name);
          totalVariables += 1;
        }
        if (!isNonEmptyString(variable?.labelEn)) addError(vScope, "Missing labelEn.");
        if (!isNonEmptyString(variable?.labelZh)) addError(vScope, "Missing labelZh.");
        if (!isNonEmptyString(variable?.defaultValue)) addError(vScope, "Missing defaultValue.");
      }
    }

    const enPlaceholders = isNonEmptyString(item?.en?.prompt)
      ? extractPlaceholders(`${scope}.en.prompt`, item.en.prompt)
      : new Set<string>();
    const zhPlaceholders = isNonEmptyString(item?.zh?.prompt)
      ? extractPlaceholders(`${scope}.zh.prompt`, item.zh.prompt)
      : new Set<string>();

    for (const name of enPlaceholders) {
      if (!declaredVars.has(name)) {
        addError(`${scope}.en.prompt`, `Placeholder {argument name="${name}"} is not declared in variables[].`);
      }
    }
    for (const name of zhPlaceholders) {
      if (!declaredVars.has(name)) {
        addError(`${scope}.zh.prompt`, `Placeholder {argument name="${name}"} is not declared in variables[].`);
      }
    }
    for (const name of declaredVars) {
      const inEn = enPlaceholders.has(name);
      const inZh = zhPlaceholders.has(name);
      if (!inEn && !inZh) {
        addError(scope, `Declared variable "${name}" is not used in either en.prompt or zh.prompt.`);
      } else if (!inEn) {
        addWarning(scope, `Declared variable "${name}" is missing from en.prompt.`);
      } else if (!inZh) {
        addWarning(scope, `Declared variable "${name}" is missing from zh.prompt.`);
      }
    }
  });

  // Print summary
  console.log("=== Awesome Nano Banana 3 Prompts Validation ===");
  console.log(
    `Capabilities: ${capabilities.length} | Scenes: ${scenes.length} | Prompts: ${prompts.length} (Featured: ${featuredCount}) | Variables: ${totalVariables}`
  );

  if (warnings.length > 0) {
    console.log(`\nWarnings (${warnings.length}):`);
    for (const w of warnings) console.warn(w);
  }

  if (errors.length > 0) {
    console.error(`\nErrors (${errors.length}):`);
    for (const e of errors) console.error(e);
    process.exit(1);
  }

  console.log("\n✅ All data files passed SCHEMA.md validation.");
}

main();
