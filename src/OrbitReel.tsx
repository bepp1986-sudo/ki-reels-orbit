import { Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { LiveVisualStage, effects } from "./components/LiveVisualStage";
// Midpoints of speech pauses in the original MP3, measured at 30 fps.
// Each pair specifies a source frame and the additional pause before it.
const breaks = [
  [0, 0],
  [54, 13],
  [118, 20],
  [249, 21],
  [352, 14],
  [445, 19],
  [497, 14],
  [589, 17],
  [658, 18],
  [706, 12],
  [760, 10],
  [875, 18],
  [967, 15],
  [1024, 14],
  [1059, 9],
];
let delay = 0;
const speech = breaks.map(([trimBefore, gap], i) => {
  delay += gap;
  return {
    trimBefore,
    from: trimBefore + delay,
    durationInFrames: (breaks[i + 1]?.[0] ?? 1116) - trimBefore,
  };
});
export const OrbitReel = () => (
  <>
    <LiveVisualStage frame={useCurrentFrame()} />
    {speech.map(({ trimBefore, from, durationInFrames }) => (
      <Sequence
        key={trimBefore}
        from={from}
        durationInFrames={durationInFrames}
      >
        <Audio
          src={staticFile("voiceover.mp3")}
          trimBefore={trimBefore}
          volume={1}
        />
      </Sequence>
    ))}
    {effects.map(([from, name]) => (
      <Sequence key={from} from={from}>
        <Audio src={staticFile(`sounds/${name}.wav`)} volume={0.25} />
      </Sequence>
    ))}
  </>
);
