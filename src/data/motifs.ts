// Stable order for the global step fallback.
export const motifs = [
  "photo-frame",
  "search-radar",
  "diff-scan",
  "checklist",
  "audio-speaker",
  "smartphone-app",
  "laptop-screen",
  "api-chip",
  "globe-languages",
  "coins-chart",
  "dna-helix",
  "shield-guard",
  "server-stacks",
  "cloud-sync",
  "download-box",
  "document-page",
  "scale-balance",
  "compass-nav",
  "voice-mic",
  "glass-layers",
  "calendar-matrix",
  "prompt-terminal",
  "rocket-growth",
  "crystal-prism",
] as const;
export type Motif = (typeof motifs)[number];

// Resolve old episode names before checking uniqueness.
const aliases = new Map<string, Motif>([
  ["camera-motion", "photo-frame"],
  ["video-lens", "photo-frame"],
  ["camera-viewfinder", "photo-frame"],
  ["multimodal-orbit", "smartphone-app"],
  ["idea-bulb", "rocket-growth"],
  ["mail-inbox", "calendar-matrix"],
  ["design-palette", "glass-layers"],
  ["workflow-nodes", "cloud-sync"],
  ["cursor-click", "prompt-terminal"],
  ["neural-network", "crystal-prism"],
  ["code-prism", "laptop-screen"],
  ["lab-microscope", "dna-helix"],
  ["gold-medal", "shield-guard"],
  ["film-strip", "glass-layers"],
]);
export function plan(cards: { captions: { visual?: string }[] }[]) {
  const used = new Set<Motif>();
  const reserved = cards.map((card) =>
    card.captions.map(({ visual }) => {
      if (!visual) return;
      const scene = motifs.find((m) => m === visual) ?? aliases.get(visual);
      if (!scene || used.has(scene)) return;
      used.add(scene);
      return scene;
    }),
  );
  return reserved.map((row, cardIndex) =>
    row.map((scene, captionIndex) => {
      if (scene) return scene;
      const globalStepIndex = cardIndex * 3 + captionIndex;
      for (let offset = 0; offset < motifs.length; offset++) {
        const candidate = motifs[(globalStepIndex + offset) % motifs.length];
        if (!used.has(candidate)) {
          used.add(candidate);
          return candidate;
        }
      }
      throw new Error(
        "Mehr als 24 rechte Szenen können nicht eindeutig zugeordnet werden.",
      );
    }),
  );
}
