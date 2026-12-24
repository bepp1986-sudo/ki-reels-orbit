import { Composition } from "remotion";
import { OrbitReel } from "./OrbitReel";
const fps = 30;
import { durationInFrames } from "./timing";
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
