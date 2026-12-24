import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Decor, LiveVisualStage } from "./components/LiveVisualStage";
import { starts } from "./timing";
export function OrbitReel() {
  const f = useCurrentFrame();
  const [, washer, chat, voice, scan, steps, outro] = starts;
  const effects: [number, string][] = [
    [washer + 5, "pop"],
    [washer + 45, "hit"],
    [chat + 56, "hit"],
    [chat + 100, "whoosh"],
    [voice + 140, "click"],
    [scan + 105, "click"],
    [steps + 8, "click"],
    [steps + 40, "click"],
    [steps + 72, "click"],
    [steps + 104, "chime"],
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
