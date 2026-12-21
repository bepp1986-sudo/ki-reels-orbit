import { Composition } from "remotion";
import { OrbitReel } from "./OrbitReel";
const fps = 30;
const voiceoverFrames = Math.ceil((2718792 * fps) / 44100);
const durationInFrames = voiceoverFrames + 30;
export const Root = () => (
  <Composition
    id="OrbitReel"
    component={OrbitReel}
    width={1080}
    height={1920}
    fps={fps}
    durationInFrames={durationInFrames}
  />
);
