import cues from "./data/cues.json";
// Decoded mono PCM at 16 kHz. Cue times in seconds from silence detection
// (-38 dB, 230 ms) and Whisper word alignment inside uninterrupted phrases.
const frame = (seconds: number) => Math.round(seconds * 30);
export const duration = Math.ceil((814603 / 16000) * 30);
export const captions = cues.map(([start, end, at, line]) => ({
  start: frame(Number(start)),
  end: frame(Number(end)),
  at: frame(Number(at)),
  line: String(line),
}));
export const starts = [2, 5, 8, 10, 12, 13, 15, 18, 19].map(
  (i) => captions[i].start,
);
export const outroStart = starts[8],
  outroClick = frame(49.34);
export const beat = (i: number, ratio: number) =>
  starts[i] + Math.round((starts[i + 1] - starts[i]) * ratio);
