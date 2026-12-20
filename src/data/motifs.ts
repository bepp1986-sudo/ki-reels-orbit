const rules = {
  "laptop-screen": /computer|laptop|desktop|bildschirm|skydive|hardware/,
  "cursor-click": /klick|cursor|button|steuern|bedien|auswähl|markiere/,
  "voice-mic": /mikro|stimme|sprach|erzähl|sag |klon|gemini live/,
  "api-chip": /api|chip|tool|werkzeug|deepseek|prozessor|hardware/,
  "server-stacks": /server|cloud|host|hardware|modell|parallel|betreiben/,
  "coins-chart": /spar|kosten|preis|budget|helium|umsatz/,
  "dna-helix": /dna|biolog|genom|genetik|conjectures/,
  "lab-microscope": /forsch|labor|experiment|hypothese|analyse/,
  "video-lens": /video|linse|kamera|zoom|runway/,
  "film-strip": /film|clips?|sekunden|schnitt|video/,
  "audio-speaker": /ton\b|audio|verton|sound|elevenlabs|hör/,
  "code-prism": /code|programm|cursor|entwick|software|apps? /,
  "shield-guard": /schutz|sicher|prüf|privat|fakt|beleg/,
  "globe-languages": /sprach|übersetz|welt|web|symbol|interessen/,
  "neural-network": /neural|netz|modell|intelligence|agent|lernen|hypothese/,
  "download-box": /lade|download|datei|import|gewichte|open.source/,
  "scale-balance": /vergleich|vertrag|vertr[aä]g|abwäg|entscheid|recht/,
  "diff-scan": /differenz|unterschied|änder|geändert|frist|abweich|fassungen/,
  checklist: /aufgab|schritt|auflisten|check|punkte|liste|erledig/,
  "search-radar": /frag|such|recherche|perplexity|quelle|erklär/,
  "camera-motion": /kamera|fahrt|beweg|animier|zoom|schwenk/,
  "multimodal-orbit": /vision|multimodal|erkenn|skydive|symbole|versteh/,
  "gold-medal": /beste|sieg|preis|bewert|gewinn|qualität|favorit/,
  "glass-layers": /ebenen|sortier|ordnen|varianten|struktur|layout|notizen/,
  "photo-frame": /bild|foto|motiv|licht|midjourney|etikett|wäsche/,
  "document-page": /pdf|dokument|seiten|text|notiz|fassung|quelle|passage/,
  "idea-bulb": /idee|party|brainstorm|kreativ|spiel|vorschlag/,
  "design-palette": /design|entwurf|einladung|canva|farbe|stil|gestalt/,
  "workflow-nodes":
    /automat|zapier|gleichzeitig|ablauf|workflow|schritte|parallel|agent/,
  "mail-inbox": /mail|postfach|anfragen|einladung|nachricht|eingang/,
};
export type Motif = keyof typeof rules;
export const motifs = Object.keys(rules) as Motif[];
type Input = {
  title: string;
  description: string;
  captions: { text: string; visual?: string }[];
};
const hash = (s: string) =>
  Array.from(s).reduce(
    (a, c) => Math.imul(a ^ c.charCodeAt(0), 16777619) >>> 0,
    2166136261,
  );

// Reserve explicit directions first, then the most specific matches across the whole episode.
export function plan(cards: Input[]) {
  const seed = cards
    .map(
      (c) =>
        c.title +
        c.captions
          .map((x) => x.text)
          .sort()
          .join(),
    )
    .sort()
    .join();
  const result = cards.map((c) =>
    c.captions.map(() => undefined as Motif | undefined),
  );
  const edges = cards
    .flatMap((card, i) =>
      card.captions.flatMap(({ text, visual }, j) =>
        motifs.map((m) => {
          const match = (s: string) =>
            Number(rules[m].test(s.toLowerCase().replaceAll("*", "")));
          const weight =
            Number(visual === m) * 100 +
            match(text) * 10 +
            match(card.title + " " + card.description) * 3 +
            match(card.captions.map((c) => c.text).join(" "));
          return {
            i,
            j,
            m,
            score: weight + hash(seed + card.title + text + m) / 2 ** 32,
          };
        }),
      ),
    )
    .sort((a, b) => b.score - a.score);
  const used = new Set<Motif>();
  for (const { i, j, m } of edges) {
    if (result[i][j] || used.has(m)) continue;
    result[i][j] = m;
    used.add(m);
  }
  if (result.some((row) => row.includes(undefined)))
    throw Error("Maximal 30 eindeutige Szenen pro Episode");
  return result as Motif[][];
}
