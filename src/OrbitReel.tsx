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
  starts,
  outroStart,
  IntroFX,
  Wipe,
  Decor,
  Logo,
  gold,
  box,
  pulse,
} from "./components/LiveVisualStage";
import { Bookmark, MousePointer2 } from "lucide-react";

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
function Overview({ f }: { f: number }) {
  const outro = f >= outroStart;
  return (
    <>
      <div
        style={{
          position: "absolute",
          top: 172,
          width: "100%",
          fontSize: outro ? 68 : 88,
          lineHeight: 1.21,
          textWrap: "balance",
        }}
      >
        <Words
          value={outro ? episode.outroTitle : episode.headline}
          at={outro ? outroStart + 6 : 6}
        />
      </div>
      <div
        style={{ position: "absolute", top: 430, width: "100%", fontSize: 37 }}
      >
        <Words
          value={"In 30 Sekunden möglich? Kostenloser *KI*-Check"}
          at={outro ? outroStart + 20 : 12}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: 562,
          left: 70,
          width: 940,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
        }}
      >
        {episode.cards.map((c, i) => (
          <div
            key={i}
            style={{
              ...box,
              height: 240,
              position: "relative",
              overflow: "hidden",
              background: "linear-gradient(115deg,#332810,#17140f 95%)",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 20,
                right: 25,
                fontSize: 23,
                color: gold,
              }}
            >
              0{i + 1}
            </div>
            <div style={{ margin: "22px auto 8px" }}>
              <Logo i={i} size={76} />
            </div>
            <div style={{ fontSize: 37 }}>{c.title}</div>
            <div style={{ fontSize: 26, marginTop: 12 }}>
              <Words
                value={c.description}
                at={(outro ? outroStart : 0) + i * 4}
              />
            </div>
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(110deg,transparent 40%,#ffdfa72c,transparent 60%)",
                transform: "translateX(" + ((f % 60) * 7 - 125 - i * 10) + "%)",
              }}
            />
          </div>
        ))}
      </div>
      {!outro && <IntroFX f={f} />}
      {outro && Math.abs(f - outroStart - 26) < 22 && (
        <MousePointer2
          size={92}
          fill="white"
          color="black"
          style={{
            position: "absolute",
            left: 740,
            top: 1420 + Math.abs(f - outroStart - 26) * 4,
            zIndex: 1,
          }}
        />
      )}
      {outro && (
        <div
          style={{
            position: "absolute",
            top: 1370,
            left: 205,
            width: 670,
            borderRadius: 80,
            background: "linear-gradient(#ffe49b,#ffb51e)",
            color: "#1f1909",
            fontSize: 52,
            padding: "20px 0",
            boxShadow: "0 8px #92600e,0 0 42px #ffbd2344",
            transform: "scale(" + pulse(f - (outroStart + 18)) + ")",
          }}
        >
          <Bookmark size={46} /> Speichern &amp; folgen
        </div>
      )}
    </>
  );
}
const effects: [string, ...number[]][] = [
  ["whoosh", ...starts.map((x) => x - 9)],
  ["coin", 12, starts[3] + 90],
  [
    "pop",
    starts[0] + 40,
    ...Array.from({ length: 6 }, (_, i) => starts[2] + 12 + i * 19),
  ],
  ["click", starts[1] + 60, starts[4] + 120, outroStart + 26],
  ["chime", starts[5] + 20, starts[6] + 75, starts[7] + 24],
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
      <div
        style={{
          position: "absolute",
          top: 85,
          left: 70,
          right: 70,
          display: "flex",
          alignItems: "center",
          gap: 28,
          color: gold,
          fontSize: 29,
          letterSpacing: 5,
          textTransform: "uppercase",
        }}
      >
        <div style={{ flex: 1, height: 2, background: "#856531" }} />
        {episode.tag}
        <div style={{ flex: 1, height: 2, background: "#856531" }} />
      </div>
      <Decor f={f} />
      <Wipe f={f} />
      {f < starts[0] || f >= outroStart ? (
        <Overview f={f} />
      ) : (
        <LiveVisualStage frame={f} />
      )}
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
      <Audio src={staticFile("voiceover.mp3")} volume={1} />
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
