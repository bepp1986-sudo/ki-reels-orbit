import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Decor, LiveVisualStage, gold } from "./components/LiveVisualStage";
import { starts } from "./timing";
export function OrbitReel() {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const effects: [number, string][] = [
    [3, "coin"],
    [64, "whoosh"],
    [73, "pop"],
    [starts[1] + 85, "click"],
    [starts[2] + 48, "pop"],
    [starts[3], "whoosh"],
    [starts[4] + 31, "click"],
    [starts[5] + 70, "chime"],
    [starts[6] + 28, "pop"],
    [starts[7] + 55, "click"],
    [starts[7] + 70, "pop"],
  ];
  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at 50% 42%,#1F1909,#090805 77%)",
        color: "white",
        fontFamily: "Plus Jakarta Sans",
        fontWeight: 800,
      }}
    >
      <Audio src={staticFile("voiceover.mp3")} volume={1} />
      {effects.map(([at, name]) => (
        <Sequence key={at} from={at}>
          <Audio src={staticFile("sounds/" + name + ".wav")} volume={0.25} />
        </Sequence>
      ))}
      <Decor f={f} />
      <div style={{ height: 11, background: "#493713" }}>
        <div
          style={{
            height: 11,
            background: gold,
            width: ((f + 1) / durationInFrames) * 100 + "%",
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          right: 65,
          top: 48,
          fontSize: 32,
          color: gold,
        }}
      >
        @updaite_ki
      </div>
      <LiveVisualStage frame={f} />
    </AbsoluteFill>
  );
}
