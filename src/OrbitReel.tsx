import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/plus-jakarta-sans/600.css";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  Img,
  staticFile,
  useCurrentFrame,
} from "remotion";
import episode from "./data/episode";
import cues from "./data/cues.json";
import {
  LiveVisualStage,
  ProfileCover,
  starts,
  atScene,
  outroStart,
  Wipe,
  Decor,
  gold,
  pulse,
} from "./components/LiveVisualStage";

function Words({ value, at }: { value: string; at: number }) {
  const f = useCurrentFrame();
  return (
    <>
      {value.split("*").map((word, i, parts) =>
        i % 2 ? (
          <span key={i} style={{ whiteSpace: "nowrap" }}>
            <span
              style={{
                display: "inline-block",
                border: "0.065em solid " + gold,
                borderRadius: ".28em",
                padding: "0 .14em",
                color: "#ffe095",
                background: "#39280e",
                lineHeight: 1.26,
                transform: "scale(" + pulse(f - at) + ")",
              }}
            >
              {word}
            </span>
            {parts[i + 1]?.match(/^[,.:?!]/)?.[0]}
          </span>
        ) : i ? (
          word.replace(/^[,.:?!]/, "")
        ) : (
          word
        ),
      )}
    </>
  );
}
const effects: [string, ...number[]][] = [
  ["whoosh", ...starts.slice(1).map((x) => x - 5)],
  [
    "pop",
    atScene(0, 24),
    atScene(2, 16),
    atScene(2, 42),
    atScene(4, 20),
    atScene(4, 49),
    ...[20, 36, 52, 70].map((t) => atScene(7, t)),
  ],
  ["click", atScene(6, 48), atScene(6, 108), atScene(8, 37)],
  ["chime", atScene(1, 27), atScene(3, 27), atScene(5, 20)],
];
export function OrbitReel() {
  const f = useCurrentFrame();
  const [_, line, at] =
    [...cues].reverse().find(([start]) => f >= Number(start)) ?? [];
  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at 50% 42%,#1F1909,#090805 74%)",
        fontFamily: "Plus Jakarta Sans",
        fontWeight: 800,
        color: "white",
        textAlign: "center",
      }}
    >
      <Decor f={f} />
      {f === 0 ? (
        <ProfileCover />
      ) : (
        <>
          <LiveVisualStage frame={f} />
          <Wipe f={f} />
          <div
            style={{
              position: "absolute",
              top: 86,
              left: 65,
              right: 65,
              display: "flex",
              justifyContent: "space-between",
              fontSize: 34,
              color: gold,
            }}
          >
            <span>
              {f >= outroStart
                ? episode.tag
                : "0" + starts.filter((x) => x <= f).length + " / 08"}
            </span>
            <span>@updaite_ki</span>
          </div>
          <Img
            src={staticFile("avatar.png")}
            style={{ position: "absolute", width: 390, right: -55, bottom: 0 }}
          />
          {line && (
            <div
              style={{
                position: "absolute",
                bottom: 130,
                left: 62,
                width: 690,
                textAlign: "left",
                fontSize: 56,
                lineHeight: 1.32,
                textWrap: "balance",
              }}
            >
              <Words value={String(line)} at={Number(at)} />
            </div>
          )}
        </>
      )}
      <Audio
        src={staticFile("voiceover.mp3")}
        volume={1}
        playbackRate={41.508571 / 41}
      />
      {effects.flatMap(([name, ...times]) =>
        times.map((start) => (
          <Sequence key={name + start} from={start} durationInFrames={30}>
            <Audio
              src={staticFile("sounds/" + name + ".wav")}

              volume={0.25}
            />
          </Sequence>
        )),
      )}
    </AbsoluteFill>
  );
}
