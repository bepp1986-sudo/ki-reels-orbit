import {
  AbsoluteFill,
  Img,
  Loop,
  OffthreadVideo,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  Decor,
  LiveVisualStage,
  Overlay,
  starts,
  durationInFrames,
  sceneLength,
} from "./components/LiveVisualStage";

import { icons, Sparkles, SlidersHorizontal } from "lucide-react";
import { useId } from "react";

function CardIcon({ brand, icon }: { brand: string; icon: string }) {
  const id = "gold-" + useId().replace(/:/g, "");
  if (!brand)
    return (
      <Img
        src={staticFile("icons/" + icon + ".png")}
        style={{ width: 56, height: 56, display: "block", margin: "auto" }}
      />
    );
  const name = icon
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
  const Icon =
    name === "Sliders"
      ? SlidersHorizontal
      : Object.hasOwn(icons, name)
        ? icons[name as keyof typeof icons]
        : Sparkles;
  return (
    <div
      style={{
        display: "grid",
        placeItems: "center",
        margin: "0 auto",
        width: 64,
        height: 64,
        boxSizing: "border-box",
        borderRadius: 18,
        background:
          "linear-gradient(145deg, rgba(212,175,55,0.20), rgba(212,175,55,0.05))",
        border: "1px solid rgba(212,175,55,0.45)",
      }}
    >
      {brand ? (
        <Img
          src={staticFile("brands/" + brand + ".svg")}
          style={{ width: 46, height: 46 }}
        />
      ) : (
        <Icon size={44} strokeWidth={2.2} color={"url(#" + id + ")"}>
          <defs>
            <linearGradient
              id={id}
              gradientUnits="userSpaceOnUse"
              x1="5"
              y1="2"
              x2="18"
              y2="22"
            >
              <stop stopColor="#FFF1B8" />
              <stop offset="0.55" stopColor="#D4AF37" />
              <stop offset="1" stopColor="#9A7418" />
            </linearGradient>
          </defs>
        </Icon>
      )}
    </div>
  );
}
export function OrbitReel() {
  const mask = "linear-gradient(to bottom, black 78%, transparent 100%)";
  const f = useCurrentFrame();
  const pointStart = starts[3];
  const cue = (s: number, progress: number) =>
    starts[s] + Math.round(progress * sceneLength(s));
  const effects: [number, string][] = [
    [cue(1, 0.04), "pop"],
    [cue(1, 0.16), "hit"],
    [cue(2, 0.78), "click"],
    [starts[3], "whoosh"],
    [cue(3, 0.47), "click"],
    [cue(4, 0.51), "click"],
    [cue(4, 0.6), "pop"],
    [cue(5, 0.04), "click"],
    [cue(5, 0.32), "click"],
    [cue(5, 0.67), "chime"],
    [cue(6, 0.21), "click"],
    [cue(6, 0.32), "pop"],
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
      <Audio
        src={staticFile("voiceover.mp3")}
        volume={1}
      />
      {effects.map(([at, name]) => (
        <Sequence key={at} from={at}>
          <Audio src={staticFile("sounds/" + name + ".wav")} volume={0.25} />
        </Sequence>
      ))}
      <Decor f={f} />
      <LiveVisualStage CardIcon={CardIcon} frame={f} />
      <Overlay frame={f} />
      <div
        style={{
          position: "absolute",
          right: 20,
          bottom: 0,
          width: 420,
          height: 520,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        {[1, pointStart].map((from, i) => (
          <Sequence
            key={from}
            from={from}
            durationInFrames={
              i ? durationInFrames - pointStart : pointStart - 1
            }
            layout="none"
          >
            <Loop durationInFrames={i ? 125 : 129} layout="none">
              <OffthreadVideo
                muted
                trimBefore={i ? 0 : 5}
                src={staticFile(i ? "avatar-point.mp4" : "avatar-talk.mp4")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "top center",
                  mixBlendMode: "screen",
                  filter: i ? "contrast(1.28) brightness(0.9)" : undefined,
                  WebkitMaskImage: mask,
                  maskImage: mask,
                  transform: i ? "scaleX(-1)" : undefined,
                }}
              />
            </Loop>
          </Sequence>
        ))}
      </div>
    </AbsoluteFill>
  );
}
