import * as icons from "simple-icons";
import legacy from "./legacyIcons.json";
import { CUSTOM_BRAND_ICONS } from "./customBrandIcons";

const normalize = (name: string) =>
  name
    .trim()
    .toLowerCase()
    .replace(/[\s._-]+/g, "");
const aliases = new Map(
  Object.entries({
    openaisora: "openai",
    microsoftbing: "microsoft",
    googleai: "google",
    anthropicai: "anthropic",
    chatgpt: "openai",
    gpt: "openai",
    openaichatgpt: "openai",
    sora: "openai",
    anthropicclaude: "claude",
    claudeai: "claude",
    gemini: "googlegemini",
    copilot: "microsoft",
    microsoftcopilot: "microsoft",
    bing: "microsoft",
    grok: "xai",
    xaigrok: "xai",
    llama: "meta",
    metallama: "meta",
    metaai: "meta",
    aws: "amazonwebservices",
    amazonaws: "amazonwebservices",
    mistral: "mistralai",
    perplexityai: "perplexity",
    runwayml: "runway",
    runwayai: "runway",
    sunoai: "suno",
    makecom: "make",
    huggingfaceco: "huggingface",
    cursorai: "cursor",
  }),
);
// CommonJS interop may include the whole module as a default export.
const catalog = [...legacy, ...Object.values(icons)].filter(
  (icon) =>
    typeof icon?.title === "string" &&
    typeof icon.slug === "string" &&
    typeof icon.path === "string",
);
const byName = new Map<string, (typeof catalog)[number]>();
for (const icon of catalog) byName.set(normalize(icon.title), icon);
for (const icon of catalog) byName.set(normalize(icon.slug), icon);

const palette = new Map(
  Object.entries({
    openai: "10A37F",
    anthropic: "D97757",
    claude: "D97757",
    googlegemini: "4285F4",
    canva: "00C4CC",
    perplexity: "20B8CD",
    runway: "00E5FF",
  }),
);

// Relative luminance in linear sRGB for contrast against the studio backdrop.
function luminance(hex: string) {
  const linear = (offset: number) => {
    const c = parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linear(0) + 0.7152 * linear(2) + 0.0722 * linear(4);
}
const backdrop = luminance("090805");

export function resolveBrandLogo(brand?: string) {
  if (!brand?.trim()) return undefined;
  const key = normalize(brand);
  const slug = aliases.get(key) ?? key;
  const match = byName.get(slug);
  const icon = match ?? CUSTOM_BRAND_ICONS.get(slug);
  if (!icon) return undefined;
  const hex = palette.get(match?.slug ?? slug) ?? icon.hex;
  const contrast = (luminance(hex) + 0.05) / (backdrop + 0.05);
  const color = contrast < 3 ? "#FFFFFF" : "#" + hex;
  return { path: icon.path, hex, color };
}
