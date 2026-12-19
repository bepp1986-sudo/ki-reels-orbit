import { Composition } from "remotion";
import { OrbitReel, coverFrames, outroFrames } from "./OrbitReel";
import episode from "./data/episode.json";

const fps = 30;
const cardFrames = Math.round(episode.secondsPerCard * fps);
if (episode.cards.length < 3 || cardFrames < 1)
  throw new Error(
    "Bitte mindestens drei Karten und eine positive Anzeigedauer angeben.",
  );

export const Root = () => (
  <Composition
    id="OrbitReel"
    component={OrbitReel}
    width={1080}
    height={1920}
    fps={fps}
    defaultProps={{ cardFrames }}
    durationInFrames={
      coverFrames + episode.cards.length * cardFrames + outroFrames
    }
  />
);
