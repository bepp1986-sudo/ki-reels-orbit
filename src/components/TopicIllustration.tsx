import { CaptionVisual } from "./CaptionVisual";
import type { CSSProperties } from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import type { Card } from "../data/episode";

const gold = "#ffc756",
  cyan = "#59e3ff",
  mint = "#55f6b6";
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const visible = { overflow: "visible" } as const;
const glow = { filter: "drop-shadow(0 0 7px currentColor)" };
const glass: CSSProperties = {
  position: "absolute",
  overflow: "visible",
  transformStyle: "preserve-3d",
  borderRadius: 22,
  boxSizing: "border-box",
  border: "2px solid currentColor",
  background:
    "linear-gradient(138deg,#fff3,#111a23ed 36%,#101723ed 70%,#ffffff20)",
  boxShadow:
    "inset 0 2px 3px #fff6,inset 0 0 22px #ffffff10,0 6px 0 #423829,0 8px 0 #ffe4ac60,0 24px 28px #000b",
};
const face: CSSProperties = {
  ...glass,
  left: 28,
  top: 25,
  width: 352,
  height: 220,
  color: gold,
};
const { sin, cos } = Math;
export function visualFor(card: Card) {
  const kinds = ["documents", "vision", "design", "sources", "video"];
  if (card.visualType && kinds.includes(card.visualType))
    return card.visualType;
  const text = (card.title + " " + card.description).toLowerCase();
  if (/animier|video|audio|film|bewegung/.test(text)) return "video";
  if (/quell|such|fakt|recherch/.test(text)) return "sources";
  if (/grafik|design|gestalt|layout/.test(text)) return "design";
  if (/text|dokument|vergleich|ideen|struktur/.test(text)) return "documents";
  if (/bild|vision|versteh|foto/.test(text)) return "vision";
  return "documents";
}

function Check({ x, y }: { x: number; y: number }) {
  return (
    <g transform={"translate(" + x + " " + y + ")"} color={mint} style={glow}>
      <circle r={22} stroke={mint} strokeWidth={3} fill="#08352c" />
      <path
        d="M-10 0l7 7 14-15"
        stroke="#bcffe6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={5}
      />
    </g>
  );
}
function Documents({ t }: { t: number }) {
  const y = 122 + 66 * sin(t / 21);
  return (
    <>
      {[gold, cyan].map((c, i) => (
        <div
          key={c}
          style={{
            ...glass,
            color: c,
            left: 20 + i * 188,
            top: 16 + i * 25,
            width: 178,
            height: 212,
            transform:
              "translate3d(0," +
              9 * sin(t / 20 + i * 2) +
              "px," +
              i * 22 +
              "px) rotateY(" +
              (i ? -17 : 16) +
              "deg) rotateZ(" +
              (i ? 6 : -7) +
              "deg)",
          }}
        >
          <svg width="100%" height="100%" viewBox="0 0 178 212" style={visible}>
            <path
              d="M124 1v30q0 12 12 12h40"
              stroke={c}
              strokeWidth="2"
              fill={c + "33"}
            />
            <path
              d="M23 31h58"
              stroke={c}
              strokeWidth="11"
              strokeLinecap="round"
              style={glow}
            />
            {range(7).map((j) => (
              <path
                key={j}
                d={
                  "M23 " +
                  (63 + j * 18) +
                  "h" +
                  [122, 91, 129, 68, 106, 82, 61][j]
                }
                stroke={j === 2 || j === 4 ? c : "#fff8"}
                strokeLinecap="round"
                strokeWidth={6}
                style={j === 2 ? glow : undefined}
              />
            ))}
            <Check x={146} y={182} />
          </svg>
        </div>
      ))}
      <div
        style={{
          position: "absolute",
          top: y,
          width: 410,
          height: 4,
          transform: "translateZ(66px)",
          background:
            "linear-gradient(90deg,transparent,#ffd479 10%,white 52%,#6befff 90%,transparent)",
          filter: "drop-shadow(0 0 5px white) drop-shadow(0 0 12px #00d9ff)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -5,
            left: 200 - 171 * cos(t / 13),
            width: 14,
            height: 14,
            borderRadius: "50%",
            background: "white",
          }}
        />
      </div>
    </>
  );
}
function Vision({ t }: { t: number }) {
  const x = 158 + 105 * sin(t / 22);
  return (
    <div style={{ ...face, transform: "rotateY(-9deg) rotateZ(3deg)" }}>
      <svg width="100%" height="100%" viewBox="0 0 350 220" style={visible}>
        <path
          d="M18 167L115 63 210 167 274 98 333 167Z"
          stroke={cyan}
          strokeWidth={4}
          fill="#38bdf81f"
          strokeLinejoin="round"
          color={cyan}
          style={glow}
        />
        <path
          d="M79 102l34-12 22 17 20-1M34 185H314"
          stroke={cyan}
          fill="none"
          strokeWidth="3"
        />
        <circle
          cx="238"
          cy="61"
          r="29"
          stroke={gold}
          fill="#f59e0b48"
          strokeWidth="5"
          style={glow}
        />
        {range(3).map((i) => (
          <circle key={i} cx={24 + 15 * i} cy="23" r="4" fill={gold} />
        ))}
      </svg>
      <svg
        width="102"
        height="210"
        viewBox="0 0 102 210"
        style={{
          ...visible,
          position: "absolute",
          top: 3,
          left: x - 36,
          transform: "translateZ(32px)",
          color: mint,
        }}
      >
        <rect width="102" height="210" rx="8" fill="#42efbf15" stroke={mint} />
        {range(6).map((i) => (
          <path
            key={i}
            stroke="#7bffdd9c"
            d={"M" + 17 * i + " 0v210M0 " + 35 * i + "h102"}
          />
        ))}
        <path d="M51 -6v222" stroke="#dafff8" strokeWidth="4" style={glow} />
      </svg>
    </div>
  );
}
function Design({ t }: { t: number }) {
  return (
    <div style={{ ...face, transform: "rotateZ(-5deg)" }}>
      <svg width="350" height="220" viewBox="0 0 350 220" style={visible}>
        {range(10).map((i) => (
          <path
            key={i}
            stroke="#ffffff14"
            d={"M" + (28 + i * 32) + " 18v180M20 " + (20 + i * 20) + "h308"}
          />
        ))}
        <circle
          cx="120"
          cy={96 + 10 * sin(t / 15)}
          r="61"
          fill="#b26effcc"
          stroke="#eacaff"
          strokeWidth="3"
        />
        <path
          d="M148 156L228 34 301 156Z"
          fill="#13cacebb"
          stroke={cyan}
          strokeWidth="4"
        />
        <g transform={"translate(" + 8 * sin(t / 21) + " 0)"}>
          <rect
            x="144"
            y="28"
            width="160"
            height="134"
            fill="none"
            stroke={gold}
            strokeDasharray="7 4"
            strokeWidth="2"
          />
          {[144, 304].flatMap((x) =>
            [28, 162].map((y) => (
              <rect
                key={x + y}
                x={x - 6}
                y={y - 6}
                width={12}
                height={12}
                fill="white"
                stroke={gold}
              />
            )),
          )}
        </g>
      </svg>
      <div
        style={{
          ...glass,
          display: "flex",
          gap: 12,
          background: "#13141a",
          padding: 12,
          left: 46,
          bottom: -21,
          transform: "translateZ(40px)",
        }}
      >
        {[gold, cyan, mint, "#c485ff", "#ff8396"].map((c) => (
          <div
            key={c}
            style={{ width: 32, height: 32, borderRadius: 8, background: c }}
          />
        ))}
      </div>
    </div>
  );
}
function Sources({ t }: { t: number }) {
  return (
    <>
      {range(3).map((i) => (
        <div
          key={i}
          style={{
            ...glass,
            color: gold,
            top: 10 + i * 81,
            left: 16 + i * 15,
            width: 282,
            height: 66,
            transform:
              "translate3d(0," + 5 * sin(t / 20 + i) + "px," + i * 10 + "px)",
          }}
        >
          <svg width="280" height="64" viewBox="0 0 280 64" style={visible}>
            <Check x={34} y={32} />
            <path
              d="M77 23h140M77 42h91"
              stroke={i === 1 ? cyan : gold}
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ))}
      <div
        style={{
          ...glass,
          width: 143,
          height: 143,
          top: 50 + 26 * sin(t / 20),
          left: 210 + 27 * cos(t / 20),
          borderRadius: "50%",
          border: "9px solid #ffcf69",
          background:
            "radial-gradient(circle at 30% 20%,#fff8,#38bdf832 36%,#081d36aa)",
          transform: "translateZ(57px)",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 23,
            height: 90,
            background: "linear-gradient(90deg,#935109,#ffdd75,#c97713)",
            left: 98,
            top: 117,
            transformOrigin: "top",
            transform: "rotate(-39deg)",
            borderRadius: 10,
          }}
        />
      </div>
    </>
  );
}
function Video({ t }: { t: number }) {
  return (
    <div style={{ ...face, transform: "rotateZ(4deg)" }}>
      <svg width="350" height="210" viewBox="0 0 350 210" style={visible}>
        {range(10).map((i) => (
          <rect
            key={i}
            x={24 + 31 * i}
            y="14"
            width="17"
            height="10"
            rx="3"
            fill="#ffe1a4"
          />
        ))}
        <path
          d="M106 78L79 105l27 27M246 78l27 27-27 27"
          stroke={cyan}
          fill="none"
          strokeWidth={7}
          opacity={0.75 + 0.25 * sin(t / 8)}
        />
      </svg>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: 55,
            left: 144,
            width: 80,
            height: 97,
            background:
              i === 2 ? "linear-gradient(140deg,#fff5bc,#ffa10f)" : "#b86309",
            clipPath: "polygon(0 0,100% 50%,0 100%)",
            transform:
              "translateZ(" +
              (i * 6 + 14 + 8 * sin(t / 19)) +
              "px) translateY(" +
              -i * 3 +
              "px)",
          }}
        />
      ))}
      <div
        style={{
          ...glass,
          bottom: -18,
          left: -9,
          width: 360,
          height: 55,
          background: "#151621",
          transform: "translateZ(40px)",
        }}
      >
        <svg width="350" height="50" viewBox="0 0 350 50" style={visible}>
          <path d="M18 25h314" stroke={cyan} strokeWidth="4" />
          {[46, 175, 304].map((x) => (
            <rect
              key={x}
              width="17"
              height="17"
              transform={"translate(" + x + " 13) rotate(45)"}
              fill={gold}
            />
          ))}
          <path
            d={"M" + (175 + 144 * sin(t / 24)) + " -5v60"}
            stroke="white"
            strokeWidth="5"
            style={glow}
          />
        </svg>
      </div>
    </div>
  );
}
export function TopicIllustration({
  card,
  caption,
  time,
  below,
}: {
  card: Card;
  caption: Card["captions"][number];
  time: number;
  below: boolean;
}) {
  const { fps } = useVideoConfig();
  const entry = spring({
    frame: time,
    fps,
    durationInFrames: 20,
    config: { damping: 17, stiffness: 150 },
  });
  const kind = visualFor(card);
  const Content =
    {
      documents: Documents,
      vision: Vision,
      design: Design,
      sources: Sources,
      video: Video,
    }[kind] ?? Documents;
  const lift = interpolate(entry, [0, 1], [58, 0]) + sin(time / 27) * 8;
  return (
    <div
      style={{
        position: "absolute",
        left: below ? 94 : 580,
        top: below ? 1203 : 473,
        width: 410,
        height: 266,
        perspective: 1000,
        overflow: "visible",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transform:
            "translateY(" +
            lift +
            "px) rotateY(" +
            (interpolate(entry, [0, 1], [-45, 3]) + 7 * sin(time / 36)) +
            "deg) rotateX(7deg) scale(" +
            entry * (below ? 0.87 : 1) +
            ")",
        }}
      >
        {caption.visual ? (
          <CaptionVisual kind={caption.visual} t={time} />
        ) : (
          <Content t={time} />
        )}
      </div>
    </div>
  );
}
