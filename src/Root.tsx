import { Composition } from "remotion";
import { OrbitReel } from "./OrbitReel";
const fps = 30;
const durationInFrames = Math.ceil((2104704 / 44100) * fps);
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
