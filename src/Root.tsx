import { Composition } from "remotion";
import { OrbitReel, step } from "./OrbitReel";
import episode from "./data/episode.json";
export const Root = () => (
  <Composition
    id="OrbitReel"
    component={OrbitReel}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={episode.items.length * step}
  />
);
