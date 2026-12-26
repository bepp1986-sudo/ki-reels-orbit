import { durationInFrames, fps } from "./components/LiveVisualStage";
import { Composition } from "remotion";
import { OrbitReel } from "./OrbitReel";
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
