import data from "./episode.json";
const patterns = {
  bullets: /stichpunkt|bullet|ideen/,
  outline: /gliederung|struktur|outline/,
  audience: /publikum|zielgruppe|audience/,
  "diff-scan": /unterschied|abweich|differenz|diff/,
  "docs-compare": /entw[uü]rf|vergleich|draft/,
  "highlight-lines": /textstell|passage|markier|highlight/,
  whiteboard: /whiteboard|tafel|diagramm/,
  "notes-sort": /notiz|sortier|notes/,
  checklist: /aufgaben|checklist|to.do/,
  "prompt-box": /wunschmotiv|prompt|eingabe/,
  "style-grid": /bildstil|stil|styles?/,
  "layout-frame": /layout|artboard|gestalt/,
  "search-radar": /recherche|such|frage/,
  "sources-tree": /quell|sources?/,
  "fact-check": /beleg|fakt|prüf|fact/,
  "start-image": /startbild|foto|photo/,
  "camera-motion": /kamera|camera|zoom/,
  "video-variants": /varianten|video|clips?/,
};
export type Visual = keyof typeof patterns;
const keys = Object.keys(patterns) as Visual[];
type Input = string | { text: string; visual?: string };
export function resolveCaption(input: Input) {
  const { text, visual } =
    typeof input === "string" ? { text: input, visual: undefined } : input;
  const match = (s: string) =>
    keys.find((k) => patterns[k].test(s.toLowerCase()));
  return {
    text,
    direction: visual,
    visual:
      keys.find((k) => k === visual) ??
      match(text.match(/\*([^*]+)\*/)?.[1] ?? "") ??
      match(text),
  };
}
type Caption = ReturnType<typeof resolveCaption>;
export type Card = {
  title: string;
  description: string;
  icon: string;
  brand?: string;
  heroVisual?: string;
  visualType?: string;
  captions: [Caption, Caption, Caption];
};
function validate(card: Omit<Card, "captions"> & { captions: Input[] }): Card {
  const captions = card.captions.map(resolveCaption);
  if (captions.length !== 3 || captions.some((c) => !c.text.trim()))
    throw new Error(card.title + " braucht drei Untertitel.");
  return { ...card, captions: [captions[0], captions[1], captions[2]] };
}
export default { ...data, cards: data.cards.map(validate) };
