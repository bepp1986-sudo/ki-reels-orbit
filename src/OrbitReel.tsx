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
  Logo,
  gold,
  box,
  pulse,
} from "./components/LiveVisualStage";
import { Bookmark } from "lucide-react";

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
  const outro = f >= 1680;
  return (
    <>
      <div
        style={{
          position: "absolute",
          top: 172,
          width: "100%",
          fontSize: outro ? 83 : 88,
          lineHeight: 1.21,
          textWrap: "balance",
        }}
      >
        <Words
          value={outro ? episode.outroTitle : episode.headline}
          at={outro ? 1690 : 6}
        />
      </div>
      <div
        style={{ position: "absolute", top: 430, width: "100%", fontSize: 37 }}
      >
        <Words value={episode.subHeadline} at={outro ? 1700 : 12} />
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
              <Words value={c.description} at={(outro ? 1680 : 0) + i * 4} />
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
            transform: "scale(" + pulse(f - 1734) + ")",
          }}
        >
          <Bookmark size={46} /> Speichern &amp; folgen
        </div>
      )}
    </>
  );
}
const effects: [string, number, number, ...number[]][] = [
  ["whoosh", 1, 0.19, 36, 186, 456, 906, 1266, 1618],
  ["pop", 0.65, 0.24, 55, 78, 111, 390, 638, 854, 940, 952, 1530, 1560, 1590],
  ["chime", 1.3, 0.12, 210, 278, 986, 1136, 1456, 1640],
  ["whoosh", 0.58, 0.09, 680, 738, 795],
  ["pop", 1.8, 0.11, 979, 1130, 1160, 1190, 1220, 1250],
  ...[480, 529, 580, 814, 1390, 1430].map(
    (start) =>
      [
        "pop",
        1.6,
        0.065,
        ...Array.from({ length: 8 }, (_, i) => start + i * 4),
      ] as [string, number, number, ...number[]],
  ),
  ["chime", 1.9, 0.065, 506, 521, 543, 567, 590, 610],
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
      {f < 36 || f >= 1680 ? <Overview f={f} /> : <LiveVisualStage frame={f} />}
      <Img
        src={staticFile("avatar.png")}
        style={{ position: "absolute", width: 390, right: -55, bottom: 0 }}
      />
      {line && (
        <div
          style={{
            position: "absolute",
            bottom: 136,
            left: 62,
            width: 710,
            textAlign: "left",
            fontSize: 56,
            lineHeight: 1.4,
            textWrap: "balance",
          }}
        >
          <Words value={String(line)} at={Number(at)} />
        </div>
      )}
      {effects.flatMap(([name, rate, volume, ...starts]) =>
        starts.map((start) => (
          <Sequence key={name + start} from={start} durationInFrames={30}>
            <Audio
              src={staticFile("sounds/" + name + ".wav")}
              playbackRate={rate}
              volume={volume}
            />
          </Sequence>
        )),
      )}
    </AbsoluteFill>
  );
}
