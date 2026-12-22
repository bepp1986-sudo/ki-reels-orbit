import cues from "./data/cues.json";
// 5 ms RMS windows at 16 kHz. Interpolate within continuous speech.
const frame = (seconds: number) => Math.round(seconds * 30);
const shopStart = 46;
export const captions = cues.map(([start, end, at, line]) => ({
  start: Math.max(shopStart, frame(Number(start))),
  end: frame(Number(end)),
  at: frame(Number(at)),
  line: String(line),
}));
export const starts = [
  shopStart,
  ...[4, 7, 10, 12, 14, 16, 19, 20].map((i) => captions[i].start),
];
export const outroStart = starts[8],
  outroClick = frame(45.7);
export const beat = (i: number, ratio: number) =>
  starts[i] + Math.round((starts[i + 1] - starts[i]) * ratio);
