import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Decor, LiveVisualStage } from "./components/LiveVisualStage";
import { starts, counterStart as counter } from "./timing";
export function OrbitReel() {
  const f = useCurrentFrame();
  const [, yes, , demo, risk, decision, outro] = starts;
  const effects: [number, string][] = [
    [12, "hit"],
    [yes, "gong"],
    [yes + 20, "pop"],
    [yes + 56, "pop"],
    [counter, "gong"],
    [counter + 32, "hit"],
    [demo, "whoosh"],
    [demo + 241, "click"],
    [demo + 269, "click"],
    [risk, "hit"],
    [risk + 48, "hit"],
    [risk + 96, "hit"],
    [decision, "gong"],
    [decision + 52, "chime"],
    [outro + 30, "click"],
    [outro + 67, "pop"],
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
      <LiveVisualStage frame={f} />
    </AbsoluteFill>
  );
}
