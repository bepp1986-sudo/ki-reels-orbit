import cues from "./data/cues.json";
const frame = (seconds: number) => Math.round(seconds * 30);
export const duration = Math.ceil(46.393438 * 30);
export const outroStart = duration - 120,
  outroClick = frame(44.46);
// Word timestamps corrected to the end of the preceding silence.
export const captions = cues.map(([start, line, at]) => ({
  start: frame(Number(start)),
  line: String(line),
  at: frame(Number(at)),
}));
export const starts = [
  46,
  ...[4, 6, 11, 13, 16, 19, 22].map((index) => captions[index].start),
  outroStart,
];
export const beat = (i: number, ratio: number) =>
  starts[i] + Math.round((starts[i + 1] - starts[i]) * ratio);
