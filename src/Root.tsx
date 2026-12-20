import { Composition } from "remotion";
import { OrbitReel, coverFrames, outroFrames } from "./OrbitReel";
import episode from "./data/episode";

const fps = 30;
const cardFrames = Math.round(episode.secondsPerCard * fps);
if (!episode.cards.length || !Number.isFinite(cardFrames) || cardFrames < 6)
  throw new Error(
    "Mindestens eine Karte und sechs Frames pro Karte sind erforderlich.",
  );

const durationInFrames =
  coverFrames + episode.cards.length * cardFrames + outroFrames;
export const Root = () => (
  <Composition
    id="OrbitReel"
    component={OrbitReel}
    width={1080}
    height={1920}
    fps={fps}
    defaultProps={{ cardFrames }}
    durationInFrames={durationInFrames}
  />
);
