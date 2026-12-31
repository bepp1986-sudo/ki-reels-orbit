import { OrbitCarousel, carousel } from "./components/OrbitCarousel";
import { fps, durationInFrames } from "./components/LiveVisualStage";
import { Composition } from "remotion";
import { OrbitReel } from "./OrbitReel";
export const Root = () => (
  <>
    <Composition
      id="OrbitReel"
      component={OrbitReel}
      width={1080}
      height={1920}
      fps={fps}
      durationInFrames={durationInFrames}
    />
    <Composition
      id="OrbitCarousel"
      component={OrbitCarousel}
      defaultProps={carousel}
      width={1080}
      height={1350}
      fps={fps}
      durationInFrames={carousel.slides.length + 2}
      calculateMetadata={({ props }) => ({
        durationInFrames: props.slides.length + 2,
      })}
    />{" "}
  </>
);
