import {
  AbsoluteFill,
  Img,
  Loop,
  OffthreadVideo,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  Decor,
  LiveVisualStage,
  Overlay,
  outroStart,
  sounds,
} from "./components/LiveVisualStage";

function CardIcon({ brand, icon }: { brand: string; icon: string }) {
  if (!brand)
    return (
      <Img
        src={staticFile("icons/" + icon + ".png")}
        style={{
          width: 56,
          height: 56,
          objectFit: "contain",
          display: "block",
          margin: "auto",
        }}
      />
    );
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
      <Img
        src={staticFile("brands/" + brand + ".svg")}
        style={{ width: 56, height: 56 }}
      />
    </div>
  );
}
export function OrbitReel() {
  const mask = "linear-gradient(to bottom, black 78%, transparent 100%)";
  const f = useCurrentFrame();
  const pointStart = outroStart;
  const { durationInFrames } = useVideoConfig();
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
      {sounds.map(([at, name, volume]) => (
        <Sequence key={at} from={at} durationInFrames={name === "pop" ? 3 : 15}>
          <Audio src={staticFile("sounds/" + name + ".wav")} volume={volume} />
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
