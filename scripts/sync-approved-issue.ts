import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { Capability, PromptItem, PromptVariable, Scene } from "./types.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT_DIR, "data");
const PROMPTS_PATH = path.join(DATA_DIR, "prompts.json");
const IMAGES_DIR = path.join(ROOT_DIR, "public", "images", "prompts");

const SITE_URL = (process.env.PUBLIC_SITE_URL || "https://banana3.live").replace(/\/+$/, "");

function parseIssueSections(body: string): Map<string, string> {
  const sections = new Map<string, string>();
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  let currentHeading = "";
  let buffer: string[] = [];

  const flush = () => {
    if (currentHeading) {
      const value = buffer.join("\n").trim();
      sections.set(currentHeading, value === "_No response_" ? "" : value);
    }
  };

  for (const line of lines) {
    const headingMatch = /^###\s+(.+?)\s*$/.exec(line);
    if (headingMatch) {
      flush();
      currentHeading = headingMatch[1].trim();
      buffer = [];
    } else {
      buffer.push(line);
    }
  }
  flush();
  return sections;
}

function getSection(sections: Map<string, string>, keywords: string[]): string {
  for (const [heading, value] of sections.entries()) {
    const lower = heading.toLowerCase();
    if (keywords.some((kw) => lower.includes(kw.toLowerCase()))) {
      return value.trim();
    }
  }
  return "";
}

function slugify(input: string): string {
  const base = input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 56);
  return base || `community-prompt-${Date.now()}`;
}

function nextPromptId(prompts: PromptItem[]): string {
  let maxNum = 0;
  for (const item of prompts) {
    const match = /^nb3-(\d+)$/i.exec(item.id);
    if (match) {
      const num = Number.parseInt(match[1], 10);
      if (num > maxNum) maxNum = num;
    }
  }
  return `nb3-${String(maxNum + 1).padStart(3, "0")}`;
}

function extractImageUrl(text: string): string {
  if (!text) return "";
  // 1. Markdown image ![alt](url)
  const mdMatch = /!\[[^\]]*\]\((https?:\/\/[^\s)]+)\)/i.exec(text);
  if (mdMatch) return mdMatch[1];
  // 2. HTML <img src="url">
  const htmlMatch = /<img[^>]+src=["'](https?:\/\/[^"']+)["']/i.exec(text);
  if (htmlMatch) return htmlMatch[1];
  // 3. Raw URL (GitHub user-attachments or direct image link)
  const urlMatch = /(https?:\/\/[^\s<>")]+)/i.exec(text);
  return urlMatch ? urlMatch[1] : "";
}

function detectImageExtension(buf: Buffer, contentType: string, rawUrl: string): string | null {
  if (buf.length < 12) return null;
  // PNG
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return ".png";
  // JPEG
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return ".jpg";
  // WebP (RIFF....WEBP)
  if (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return ".webp";
  }
  const lowerCt = contentType.toLowerCase();
  if (lowerCt.includes("png")) return ".png";
  if (lowerCt.includes("jpeg") || lowerCt.includes("jpg")) return ".jpg";
  if (lowerCt.includes("webp")) return ".webp";
  const lowerUrl = rawUrl.toLowerCase();
  if (lowerUrl.endsWith(".png")) return ".png";
  if (lowerUrl.endsWith(".jpg") || lowerUrl.endsWith(".jpeg")) return ".jpg";
  if (lowerUrl.endsWith(".webp")) return ".webp";
  return null;
}

async function downloadAndSaveImage(
  imageUrl: string,
  fileStem: string,
  existingHashes: Set<string>
): Promise<string> {
  const headers: Record<string, string> = {
    "User-Agent": "awesome-nano-banana-3-prompts-bot/1.0",
  };
  if (
    process.env.GITHUB_TOKEN &&
    /(?:github\.com|githubusercontent\.com)/i.test(imageUrl)
  ) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const res = await fetch(imageUrl, { headers, redirect: "follow" });
  if (!res.ok) {
    throw new Error(`Failed to download image (${res.status}) from ${imageUrl}`);
  }
  const arrayBuf = await res.arrayBuffer();
  const buf = Buffer.from(arrayBuf);
  if (buf.length < 5 * 1024) {
    throw new Error(`Downloaded image is too small (${buf.length} bytes < 5 KB).`);
  }
  if (buf.length > 10 * 1024 * 1024) {
    throw new Error(`Downloaded image exceeds 10 MB limit (${buf.length} bytes).`);
  }

  const ext = detectImageExtension(buf, res.headers.get("content-type") || "", imageUrl);
  if (!ext) {
    throw new Error(`Unsupported image format for ${imageUrl} (expected PNG, JPEG, or WebP).`);
  }

  const sha256 = crypto.createHash("sha256").update(buf).digest("hex");
  if (existingHashes.has(sha256)) {
    throw new Error(`Duplicate image detected (SHA-256 ${sha256.slice(0, 12)} already exists).`);
  }

  fs.mkdirSync(IMAGES_DIR, { recursive: true });
  const filename = `${fileStem}${ext}`;
  fs.writeFileSync(path.join(IMAGES_DIR, filename), buf);
  return `/images/prompts/${filename}`;
}

function collectExistingImageHashes(prompts: PromptItem[]): Set<string> {
  const hashes = new Set<string>();
  for (const item of prompts) {
    const rel = item.image.replace(/^\/+/, "");
    const abs = rel.startsWith("public/")
      ? path.join(ROOT_DIR, rel)
      : path.join(ROOT_DIR, "public", rel);
    if (fs.existsSync(abs)) {
      const hash = crypto.createHash("sha256").update(fs.readFileSync(abs)).digest("hex");
      hashes.add(hash);
    }
  }
  return hashes;
}

function parseVariables(promptText: string, rawVarTable: string): PromptVariable[] {
  const explicit = new Map<string, { label: string; def: string }>();
  for (const line of rawVarTable.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const parts = trimmed.split("|").map((p) => p.trim());
    if (parts.length >= 2 && /^[a-zA-Z0-9_-]+$/.test(parts[0])) {
      explicit.set(parts[0], {
        label: parts[1] || parts[0],
        def: parts[2] || "",
      });
    }
  }

  const found = new Map<string, PromptVariable>();
  const argRe = /\{argument\s+name="([a-zA-Z0-9_-]+)"(?:\s+default="([^"]*)")?\}/g;
  let match: RegExpExecArray | null;
  while ((match = argRe.exec(promptText)) !== null) {
    const name = match[1];
    const inlineDef = match[2] ?? "";
    if (!found.has(name)) {
      const meta = explicit.get(name);
      const pretty =
        meta?.label ||
        name
          .replace(/[_-]+/g, " ")
          .replace(/\b\w/g, (ch) => ch.toUpperCase());
      found.set(name, {
        name,
        labelEn: pretty,
        labelZh: pretty,
        defaultValue: inlineDef || meta?.def || name,
      });
    }
  }
  return Array.from(found.values());
}

function parseAuthor(raw: string, fallbackLogin: string): PromptItem["author"] {
  const urlMatch = /(https?:\/\/[^\s)]+)/i.exec(raw);
  const url = urlMatch
    ? urlMatch[1]
    : fallbackLogin
    ? `https://github.com/${fallbackLogin}`
    : undefined;

  const handleMatch = /(@[A-Za-z0-9_.-]+)/.exec(raw);
  const handle = handleMatch
    ? handleMatch[1]
    : fallbackLogin
    ? `@${fallbackLogin}`
    : undefined;

  const cleanedName = raw
    .replace(/https?:\/\/[^\s)]+/gi, "")
    .replace(/\(?@[A-Za-z0-9_.-]+\)?/g, "")
    .replace(/[-–—|()]+/g, " ")
    .trim();

  return {
    name: cleanedName || fallbackLogin || "Community Contributor",
    handle: handle || `@${(fallbackLogin || "contributor").replace(/[^A-Za-z0-9_.-]/g, "")}`,
    url: url || (fallbackLogin ? `https://github.com/${fallbackLogin}` : "https://banana3.live/prompts"),
  };
}

function parseSpecs(raw: string): {
  aspectRatio: string;
  resolution: string;
  requiresReferenceImage: boolean;
  referenceCount: number;
} {
  const arMatch = /\b(\d{1,2}:\d{1,2})\b/.exec(raw);
  const resMatch = /\b(0\.5K|1K|2K|4K|8K)\b/i.exec(raw);
  const refNumMatch = /(\d+)\s*(?:ref|reference|参考)/i.exec(raw);
  const requiresRef =
    Boolean(refNumMatch && Number.parseInt(refNumMatch[1], 10) > 0) ||
    /\b(?:true|yes|requires?\s+ref|upload)\b/i.test(raw);
  const refCount = refNumMatch ? Number.parseInt(refNumMatch[1], 10) : requiresRef ? 1 : 0;

  return {
    aspectRatio: arMatch ? arMatch[1] : "4:5",
    resolution: resMatch ? resMatch[1].toUpperCase() : "4K",
    requiresReferenceImage: requiresRef,
    referenceCount: requiresRef ? Math.max(1, refCount) : 0,
  };
}

function writeGitHubOutput(key: string, value: string): void {
  const outputFile = process.env.GITHUB_OUTPUT;
  if (outputFile) {
    fs.appendFileSync(outputFile, `${key}=${value}\n`, "utf8");
  }
  console.log(`${key}=${value}`);
}

async function main(): Promise<void> {
  const issueBody = process.env.ISSUE_BODY || "";
  const issueNumber = process.env.ISSUE_NUMBER || "";
  const issueUrl = process.env.ISSUE_URL || "";
  const issueAuthor = process.env.ISSUE_AUTHOR || "";

  if (!issueBody.trim()) {
    throw new Error("ISSUE_BODY environment variable is empty.");
  }

  const capabilities = JSON.parse(
    fs.readFileSync(path.join(DATA_DIR, "capabilities.json"), "utf8")
  ) as Capability[];
  const scenesData = JSON.parse(
    fs.readFileSync(path.join(DATA_DIR, "scenes.json"), "utf8")
  ) as Scene[];
  const prompts = JSON.parse(fs.readFileSync(PROMPTS_PATH, "utf8")) as PromptItem[];

  const validCapIds = new Set(capabilities.map((c) => c.id));
  const capBadgeMap = new Map(capabilities.map((c) => [c.id, c.badge]));
  const validSceneIds = new Set(scenesData.map((s) => s.id));

  const sections = parseIssueSections(issueBody);
  const titleEn = getSection(sections, ["prompt title (english)", "prompt title"]);
  const titleZh = getSection(sections, ["prompt title (chinese", "中文标题"]) || titleEn;
  const rawCap = getSection(sections, ["core nano banana 3 capability", "capability"]);
  const rawScenes = getSection(sections, ["commercial application scenes", "scenes"]);
  let promptText = getSection(sections, ["full prompt text", "prompt"]);
  const rawVars = getSection(sections, ["dynamic variables"]);
  const rawSpecs = getSection(sections, ["generation settings", "specs"]);
  const rawImageSection = getSection(sections, ["preview image", "generated image"]);
  const rawWorkflowTip = getSection(sections, ["workflow tip"]);
  const rawAuthor = getSection(sections, ["author attribution", "original author"]);
  const rawSourceUrl = getSection(sections, ["source link", "original post"]);

  // Strip surrounding fenced code block if contributor pasted markdown ```
  promptText = promptText.replace(/^```[a-zA-Z]*\n/, "").replace(/\n```$/, "").trim();

  if (!titleEn || !promptText) {
    throw new Error("Issue is missing required Title or Full Prompt Text.");
  }

  // Deduplicate prompt text against existing prompts
  const normIncoming = promptText.toLowerCase().replace(/\s+/g, " ").trim();
  const existingDuplicate = prompts.find(
    (p) =>
      p.en.prompt.toLowerCase().replace(/\s+/g, " ").trim() === normIncoming ||
      p.zh.prompt.toLowerCase().replace(/\s+/g, " ").trim() === normIncoming
  );
  if (existingDuplicate) {
    throw new Error(
      `Prompt text duplicates existing entry ${existingDuplicate.id} (${existingDuplicate.slug}).`
    );
  }

  // Resolve capability ID
  const capMatch = /^([a-z0-9-]+)/.exec(rawCap.toLowerCase());
  const capability = capMatch && validCapIds.has(capMatch[1]) ? capMatch[1] : "precision-mask";

  // Resolve checked scenes (`- [x] ecommerce-product (...)`)
  const checkedScenes: string[] = [];
  for (const line of rawScenes.split("\n")) {
    const m = /^-\s*\[[xX]\]\s*([a-z0-9-]+)/.exec(line.trim());
    if (m && validSceneIds.has(m[1]) && !checkedScenes.includes(m[1])) {
      checkedScenes.push(m[1]);
    }
  }
  const scenes = checkedScenes.length > 0 ? checkedScenes : ["ecommerce-product"];

  const id = nextPromptId(prompts);
  let slug = slugify(titleEn);
  const existingSlugs = new Set(prompts.map((p) => p.slug));
  if (existingSlugs.has(slug)) {
    slug = `${slug}-${id}`;
  }

  // Find and download preview image
  const imageUrl = extractImageUrl(rawImageSection) || extractImageUrl(rawWorkflowTip);
  if (!imageUrl) {
    throw new Error(
      "No preview image URL found in the issue. Please attach or paste a direct PNG/JPEG/WebP image."
    );
  }

  const existingHashes = collectExistingImageHashes(prompts);
  const localImagePath = await downloadAndSaveImage(imageUrl, `${id}-${slug}`, existingHashes);

  const cleanTip = rawWorkflowTip
    .replace(/!\[[^\]]*\]\([^)]+\)/g, "")
    .replace(/<img[^>]+>/gi, "")
    .replace(/\n{2,}/g, " ")
    .trim();

  const summaryEn =
    cleanTip.length >= 16
      ? cleanTip.slice(0, 180)
      : `${titleEn} — community-contributed Nano Banana 3 workflow.`;
  const summaryZh =
    titleZh !== titleEn
      ? `${titleZh} —— 社区精选 Nano Banana 3 实战提示词模板。`
      : summaryEn;

  const specs = parseSpecs(rawSpecs);
  const variables = parseVariables(promptText, rawVars);
  const author = parseAuthor(rawAuthor, issueAuthor);
  const sourceUrl = extractImageUrl(rawSourceUrl) || issueUrl || undefined;
  const createdAt = new Date().toISOString().slice(0, 10);

  const enLocale: PromptItem["en"] = {
    title: titleEn,
    summary: summaryEn,
    prompt: promptText,
    workflowTip:
      cleanTip ||
      "Open on banana3.live/prompts to customize dynamic variables and run directly online with 100 free generations.",
  };
  const zhLocale: PromptItem["zh"] = {
    title: titleZh,
    summary: summaryZh,
    prompt: promptText,
    workflowTip:
      cleanTip ||
      "前往 banana3.live/zh/prompts 在线修改动态变量并直接免费生图（赠送 100 张额度）。",
  };

  const newEntry: PromptItem = {
    id,
    slug,
    featured: false,
    capability,
    scenes,
    tags: [capability, ...scenes.slice(0, 2), specs.resolution, "community"],
    modelBadge: capBadgeMap.get(capability) || "NB3 · Community",
    aspectRatio: specs.aspectRatio,
    resolution: specs.resolution,
    requiresReferenceImage: specs.requiresReferenceImage,
    referenceCount: specs.referenceCount,
    author,
    sourceRepo: issueNumber ? `Community Issue #${issueNumber}` : "Community Submission",
    ...(sourceUrl ? { sourceUrl } : {}),
    createdAt,
    image: localImagePath,
    variables,
    en: enLocale,
    zh: zhLocale,
  };

  prompts.push(newEntry);
  fs.writeFileSync(PROMPTS_PATH, `${JSON.stringify(prompts, null, 2)}\n`, "utf8");

  writeGitHubOutput("prompt_id", id);
  writeGitHubOutput("prompt_slug", slug);
  writeGitHubOutput("prompt_title", titleEn);
  writeGitHubOutput("prompt_url_en", `${SITE_URL}/prompts?prompt=${encodeURIComponent(id)}`);
  writeGitHubOutput("prompt_url_zh", `${SITE_URL}/zh/prompts?prompt=${encodeURIComponent(id)}`);
  console.log(`✅ Synced approved issue #${issueNumber} as ${id} (${slug})`);
}

main().catch((err: unknown) => {
  console.error(`❌ sync-approved-issue failed:`, err instanceof Error ? err.message : err);
  process.exit(1);
});
