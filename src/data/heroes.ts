export const heroes = [
  "orbit-sphere",
  "gold-medal",
  "glass-layers",
  "ai-brain",
  "quantum-core",
  "rocket-launch",
  "robot-hand",
  "cyber-vault",
  "holo-globe",
  "cinema-camera",
  "sound-wave-tower",
  "dna-helix",
  "microscope-lab",
  "super-chip",
  "server-monolith",
  "gold-coins-stack",
  "code-cube",
  "vr-headset",
  "satellite-dish",
  "magic-wand",
  "shield-fortress",
  "hourglass-time",
  "compass-nav",
  "lightning-reactor",
  "book-hologram",
  "scales-justice",
  "target-bulls-eye",
  "puzzle-matrix",
  "cloud-cluster",
  "crystal-prism",
] as const;
export type Hero = (typeof heroes)[number];
const preferences: Record<string, Hero[]> = {
  sparkles: ["magic-wand", "crystal-prism", "quantum-core"],
  mic: ["sound-wave-tower", "satellite-dish"],
  cpu: ["super-chip", "server-monolith"],
  layers: ["glass-layers", "book-hologram"],
  video: ["cinema-camera", "vr-headset"],
  zap: ["lightning-reactor", "rocket-launch"],
  code: ["code-cube", "cloud-cluster"],
  search: ["compass-nav", "target-bulls-eye"],
  braincircuit: ["ai-brain"],
  image: ["vr-headset"],
  shield: ["shield-fortress", "cyber-vault"],
  clock: ["hourglass-time"],
};
export function assignHeroes(cards: { heroVisual?: string; icon: string }[]) {
  const used = new Set<Hero>();
  function reserve(h: Hero) {
    if (used.has(h)) return;
    used.add(h);
    return h;
  }
  // Reserve explicit selections before allocating fallbacks.
  const selections = cards.map((c) => {
    const h = heroes.find((x) => x === c.heroVisual);
    if (h) return reserve(h);
  });
  return cards.map((card, i) => {
    if (selections[i]) return selections[i]!;
    const choices = preferences[card.icon.toLowerCase()] ?? [];
    const next = [...choices, ...heroes.slice(i), ...heroes.slice(0, i)].find(
      (h) => !used.has(h),
    );
    if (!next) throw Error("Maximal 30 unterschiedliche Hauptmotive verfügbar");
    used.add(next);
    return next;
  });
}
