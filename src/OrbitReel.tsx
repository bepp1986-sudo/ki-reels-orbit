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
import { beat, captions, starts, outroStart, outroClick } from "./timing";
import {
  LiveVisualStage,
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
  if (f < starts[0])
    return (
      <>
        <div
          style={{
            position: "absolute",
            top: 244,
            left: 54,
            width: 972,
            fontSize: 93,
            lineHeight: 1.24,
            letterSpacing: -3,
            textWrap: "balance",
          }}
        >
          <Words value={episode.headline} at={6} />
        </div>
        {[0, 1, 2].map((icon, i) => (
          <div
            key={i}
            style={{
              ...box,
              position: "absolute",
              left: 89 + i * 312,
              top: (i === 1 ? 741 : 805) + 9 * Math.sin(f / 12 + i),
              width: 274,
              height: 295,
              paddingTop: 38,
              borderRadius: 58,
              background: "linear-gradient(145deg,#54401b,#1d160b 80%)",
              border: "3px solid #d5a74c",
              transform:
                "rotate(" +
                [-10, -2, 10][i] +
                "deg) scale(" +
                (i === 1 ? 1.09 : 1) +
                ")",
            }}
          >
            <Logo i={icon} size={145} />
            <div style={{ fontSize: 40, marginTop: 16 }}>
              {episode.cards[i].title}
            </div>
          </div>
        ))}
      </>
    );
  return (
    <>
      <div
        style={{
          position: "absolute",
          top: 206,
          width: "100%",
          fontSize: 68,
          lineHeight: 1.21,
          textWrap: "balance",
        }}
      >
        <Words value={episode.outroTitle} at={outroStart + 6} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 395,
          left: 110,
          width: 860,
          textWrap: "balance",
          fontSize: 39,
        }}
      >
        <Words value={episode.subHeadline} at={outroStart + 20} />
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
            <div
              style={{ fontSize: 26, margin: "9px 16px", textWrap: "balance" }}
            >
              <Words value={c.description} at={outroStart + i * 4} />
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

      {Math.abs(f - outroClick) < 22 && (
        <MousePointer2
          size={92}
          fill="white"
          color="black"
          style={{
            position: "absolute",
            left: 740,
            top: 1420 + Math.abs(f - outroClick) * 4,
            zIndex: 1,
          }}
        />
      )}
      {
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
            transform: "scale(" + pulse(f - (outroClick - 8)) + ")",
          }}
        >
          <Bookmark size={46} /> Speichern &amp; folgen
        </div>
      }
    </>
  );
}
const effects: [string, ...number[]][] = [
  [
    "click",
    beat(1, 0.28),
    beat(1, 0.75),
    beat(3, 0.6),
    beat(4, 0.63),
    beat(5, 0.32),
    beat(7, 0.56),
    outroClick,
  ],
  ["pop", beat(0, 0.27), beat(2, 0.38), beat(6, 0.36)],
  ["whoosh", ...starts.slice(0, 6), starts[7]],
  ["chime", starts[6], outroStart],
];
export function OrbitReel() {
  const f = useCurrentFrame();
  const { line, at } = captions.find((c) => f >= c.start && f < c.end) ?? {};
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
      <div style={{ position: "absolute", top: 130, right: 70, fontSize: 30 }}>
        @updaite_ki
      </div>
      {f < starts[0] || f >= outroStart ? (
        <Overview f={f} />
      ) : (
        <LiveVisualStage frame={f} />
      )}
      {(f < starts[0] || f >= outroStart) && (
        <Img
          src={staticFile("avatar.png")}
          style={{
            position: "absolute",
            width: f < starts[0] ? 945 : 475,
            right: f < starts[0] ? 67.5 : -50,
            bottom: 0,
          }}
        />
      )}
      {line && (
        <div
          style={{
            position: "absolute",
            bottom: f < starts[0] ? 65 : f >= outroStart ? 98 : 240,
            ...(f < starts[0] || f >= outroStart
              ? {
                  background: "#090805dc",
                  borderRadius: 28,
                  padding: 16,
                }
              : {}),
            left: 36,
            right: f >= outroStart ? 365 : 36,
            letterSpacing: -1.3,
            fontSize: f < starts[0] || f >= outroStart ? 46 : 56,
            lineHeight: 1.32,
            textWrap: "balance",
          }}
        >
          <Words value={String(line)} at={Number(at)} />
        </div>
      )}

      <Audio src={staticFile("voiceover.mp3")} />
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
