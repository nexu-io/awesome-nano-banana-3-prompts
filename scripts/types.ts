export interface CapabilityLocale {
  name: string;
  tagline: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export interface Capability {
  id: string;
  index: number;
  en: CapabilityLocale;
  zh: CapabilityLocale;
  badge: string;
  image: string;
  bestScenes: string[];
}

export interface SceneLocale {
  name: string;
  description: string;
}

export interface Scene {
  id: string;
  en: SceneLocale;
  zh: SceneLocale;
  targetCtaLabelEn: string;
  targetCtaLabelZh: string;
  recommendedCapabilities: string[];
}

export interface PromptAuthor {
  name: string;
  handle: string;
  url: string;
}

export interface PromptVariable {
  name: string;
  labelEn: string;
  labelZh: string;
  defaultValue: string;
}

export interface PromptLocale {
  title: string;
  summary: string;
  prompt: string;
  workflowTip: string;
}

export interface PromptItem {
  id: string;
  slug: string;
  featured: boolean;
  capability: string;
  scenes: string[];
  tags: string[];
  modelBadge: string;
  aspectRatio: string;
  resolution: string;
  requiresReferenceImage: boolean;
  referenceCount: number;
  author: PromptAuthor;
  sourceRepo?: string;
  sourceUrl?: string;
  createdAt: string;
  image: string;
  variables: PromptVariable[];
  en: PromptLocale;
  zh: PromptLocale;
}
