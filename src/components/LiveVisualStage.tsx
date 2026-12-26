import "@fontsource/playfair-display/800.css";
import type { CSSProperties, ReactNode } from "react";
import { Img, spring, staticFile } from "remotion";
export const gold = "#F5D061";
export const box: CSSProperties = {
  border: "2px solid #F5D061",
  borderRadius: 36,
  boxShadow: "inset 0 2px #ffeeaa38,0 8px #49310d,0 18px 34px #0008",
};
const p = (t: number, d = 16) => Math.min(1, Math.max(0, t / d));
export const pulse = (t: number) => 1 + 0.085 * Math.sin(Math.PI * p(t));
const enter = (t: number) => 1 - (1 - p(t, 24)) ** 3;
const ink = "#29180b";
function layer(
  x: number,
  y: number,
  content: ReactNode,
  transform = "",
  style: CSSProperties = {},
) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: "max-content",
        transform: "translate(-50%,-50%) " + transform,
        ...style,
      }}
    >
      {content}
    </div>
  );
}
const repeat = (n: number, fn: (i: number) => ReactNode) =>
  Array.from({ length: n }, (_, i) => <span key={i}>{fn(i)}</span>);
export function Decor({ f }: { f: number }) {
  return (
    <>
      {repeat(76, (i) =>
        layer(
          (i * 379 + 15) % 1080,
          (i * 631 + f * (0.43 + (i % 4) * 0.27)) % 1920,
          i % 7 ? "•" : "✦",
          "",
          {
            fontSize: 10 + (i % 6) * 5,
            color: gold,
            opacity: 0.32 + 0.24 * Math.sin(i + f / 14),
            textShadow: "0 0 14px orange",
          },
        ),
      )}
    </>
  );
}
import data from "../data/episode.json";
import { ArrowUp, FileText } from "lucide-react";

const maskImage = "linear-gradient(to bottom, black 78%, transparent 100%)";
const panel = {
  ...box,
  background: "linear-gradient(145deg,#322919,#100e0b 66%)",
  textAlign: "center",
} as const;
function valuePill(gain: boolean): CSSProperties {
  return {
    color: gain ? "#FFFFFF" : "#FF5A5A",
    background: "rgba(25,20,10,0.9)",
    border: "1.5px solid rgba(245,208,97,0.45)",
    borderRadius: 14,
    backdropFilter: "blur(12px)",
    boxShadow: "0 9px 23px #0009,inset 0 2px #ffffff18",
  };
}
const neon = { background: "#FFFFFF", boxShadow: "0 0 24px #38BDF8" };
function mark(s: string) {
  return s.split("*").map((v, i) =>
    i % 2 ? (
      <span key={i} style={{ color: gold }}>
        {v}
      </span>
    ) : (
      v
    ),
  );
}
type IconRenderer = React.ComponentType<{ brand: string; icon: string }>;
function Cards({
  hero,
  t,
  CardIcon,
}: {
  hero: boolean;
  t: number;
  CardIcon: IconRenderer;
}) {
  return (
    <>
      {data.cards
        .slice(0, hero ? 3 : 6)
        .map(({ title, description, brand, icon }, i) => {
          return (
            <div key={title}>
              {layer(
                hero ? 540 + (i - 1) * 339 : 300 + (i % 2) * 480,
                hero
                  ? 830 + Math.abs(i - 1) * 42
                  : 310 + Math.floor(i / 2) * 290,
                <>
                  <CardIcon
                    brand={brand}
                    icon={
                      ["", "dokument", "lupe-gold", "kalender-3d"][i] || icon
                    }
                  />
                  <div style={{ fontSize: hero ? 36 : 34, margin: "14px 0" }}>
                    {title}
                  </div>
                  <div
                    style={{
                      fontSize: hero ? 29 : 28,
                      fontWeight: 700,
                      color: "#ded7c9",
                    }}
                  >
                    {mark(description)}
                  </div>
                </>,
                hero
                  ? "rotate(" + (i - 1) * -7 + "deg)"
                  : "scale(" + enter(t - i * 3) + ")",
                {
                  ...panel,
                  boxSizing: "border-box",
                  width: hero ? 319 : 453,
                  height: hero ? 375 : 255,
                  padding: "30px 14px",
                  borderColor: gold,
                },
              )}
            </div>
          );
        })}
    </>
  );
}
export const fps = 30;

export const durationInFrames = 1399;
export const starts = [
  ...data.segments.map((x) => x.startFrame),
  data.segments[5].endFrame + 1,
];
export const sceneLength = (s: number) =>
  (starts[s + 1] ?? durationInFrames) - starts[s];
const sceneTime = (f: number, s: number) => f - (starts[s - 1] ?? 0);
const captions = [
  [],
  ...data.segments.map(({ text }, i) => {
    const breaks = [
      "googeln|Minuten",
      "Check|schwärzen,|machen",
      "Fachbegriff|Werte",
      "direkt|Fragen",
      "Beipackzetteln|Einnahme",
      "Blutbild|Bericht|Arzt,",
    ][i].split("|");
    let rest = text;
    return [
      ...breaks.map((word) => {
        const end = rest.indexOf(word) + word.length;
        const cut = end + Number(rest[end] === "*");
        const part = rest.slice(0, cut);
        rest = rest.slice(cut).trim();
        return part;
      }),
      rest,
    ];
  }),
];
const cuts = [
  [],
  [0, 100, 150],
  [0, 80, 119, 143],
  [0, 81, 135],
  [0, 61, 113],
  [0, 84, 148],
  [0, 50, 102, 159],
];
const cueIndex = (f: number, s: number) =>
  cuts[s].filter((x) => x <= sceneTime(f, s)).length - 1;
const captionAt = (f: number, s: number) => captions[s][cueIndex(f, s)];
export function Overlay({ frame: f }: { frame: number }) {
  const s = starts.filter((a) => a <= f).length,
    t = sceneTime(f, s);
  const line = <div style={{ background: gold, width: 180, height: 2 }} />;
  return (
    <>
      {layer(
        540,
        91,
        <>
          {line}
          {data.tag.toUpperCase()}
          {line}
        </>,
        "",
        {
          display: "flex",
          alignItems: "center",
          gap: 38,
          color: gold,
          whiteSpace: "nowrap",
          letterSpacing: 7,
          fontSize: 39,
        },
      )}
      {layer(887, 163, "@updaite_ki", "", { fontSize: 31, color: gold })}
      {!f ? (
        layer(
          540,
          1630,
          <Img
            src={staticFile("avatar.png")}
            style={{ width: 680, maskImage }}
          />,
        )
      ) : s === 7 ? (
        <Comment t={t} />
      ) : (
        <>
          {layer(
            341,
            1600,
            captionAt(f, s)
              .replace(/\[[^\]]*\]/g, "")
              .split("*")
              .map((v, i) =>
                i % 2 ? (
                  <span
                    key={i}
                    style={{
                      display: "inline-block",
                      border: "4px solid " + gold,
                      padding: "0 12px 5px",
                      borderRadius: 17,
                      transform:
                        "scale(" + pulse(t - cuts[s][cueIndex(f, s)]) + ")",
                    }}
                  >
                    {v}
                  </span>
                ) : (
                  v
                ),
              ),
            "",
            { width: 610, fontSize: 56, lineHeight: 1.32, letterSpacing: -1 },
          )}
        </>
      )}
    </>
  );
}
const row: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 12,
};
const tile: CSSProperties = {
  background: "#ffffff0c",
  border: "2px solid #ffffff25",
  borderRadius: 26,
  padding: 23,
};
const glow = {
  ...tile,
  borderColor: gold,
  boxShadow: "0 0 38px #ffae2038",
  background: "#30240e",
};
function Keys({ value }: { value: string }) {
  const key = value.slice(-1).toUpperCase();
  return (
    <div style={{ ...row, gap: 4, marginTop: 16 }}>
      {Array.from(
        /\d/.test(key)
          ? "1234567890"
          : "QWERTZUIOP".includes(key)
            ? "QWERTZUIOP"
            : "ASDFGHJKL".includes(key)
              ? "ASDFGHJKL"
              : "YXCVBNMÜ- ",
      ).map((k) => (
        <div
          key={k}
          style={{
            padding: "10px 0",
            flex: 1,
            textAlign: "center",
            borderRadius: 8,
            fontSize: 23,
            background: k === key ? gold : "#ffffff19",
            color: k === key ? ink : "white",
          }}
        >
          {k}
        </div>
      ))}
    </div>
  );
}
function Comment({ t }: { t: number }) {
  const value = "KLAR".slice(0, Math.floor(p(t - 8, 30) * 4));
  return layer(
    320,
    1570,
    <>
      <div
        style={{
          ...tile,
          ...row,
          borderColor: gold,
          marginTop: 20,
          fontSize: 45,
        }}
      >
        <div>
          <div style={{ fontSize: 26, color: gold }}>Kommentiere jetzt</div>
          {value + "|"}
        </div>
        <ArrowUp color={gold} size={46} />
      </div>
      {t < 50 ? (
        <Keys value={value} />
      ) : (
        <div
          style={{
            ...glow,
            ...row,
            marginTop: 24,
            transform: "scale(" + enter(t - 50) + ")",
          }}
        >
          <FileText size={76} color={gold} />
          <div>
            <small style={{ color: gold }}>DM · @updaite_ki</small>
            <br />
            Hier ist deine kostenlose PDF-Anleitung!
          </div>
        </div>
      )}
    </>,
    "",
    { width: 560, fontSize: 32 },
  );
}
export function LiveVisualStage({
  frame: f,
  CardIcon,
}: {
  frame: number;
  CardIcon: IconRenderer;
}) {
  const s = starts.filter((a) => a <= f).length,
    t = sceneTime(f, s);
  return (
    <div
      style={{
        position: "absolute",
        inset: "240px 0 600px",
        overflow: "hidden",
      }}
    >
      {s === 0 && (
        <>
          {layer(
            540,
            91,
            <>
              {data.headline.replaceAll("*", "")}
              <div style={{ color: gold, fontSize: 47 }}>
                {data.subHeadline.replaceAll("*", "")}
              </div>
            </>,
            "",
            {
              textAlign: "center",
              fontSize: 51,
              whiteSpace: "nowrap",
              letterSpacing: -2,
              lineHeight: 1.16,
            },
          )}

          <Studio s={0} t={0} />
        </>
      )}
      {f > 0 && f < starts[6] && <Studio s={s} t={t} />}
      {s === 7 && (
        <>
          {layer(540, 72, mark(data.outroTitle), "", { fontSize: 49 })}
          <Cards hero={false} CardIcon={CardIcon} t={t} />
        </>
      )}
    </div>
  );
}
function object(name: string, w: number, h = w) {
  return (
    <Img
      src={staticFile(name + ".png")}
      style={{
        width: w,
        height: h,
        objectFit: "contain",
        filter: "drop-shadow(0 18px 14px #000b)",
      }}
    />
  );
}
function logo(name = "openai", size = 125) {
  return (
    <Img
      src={staticFile("brands/" + name + ".svg")}
      style={{
        width: size,
        height: size,
        filter: "drop-shadow(0 0 24px #fff3)",
      }}
    />
  );
}
function pill(label: string, good = true, size = 38) {
  return (
    <div
      style={{
        ...valuePill(good),
        padding: "15px 26px",
        fontSize: size,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </div>
  );
}
function ChatGPTBadge() {
  return (
    <div style={{
      display: "flex", alignItems: "center",
      gap: 12,
      color: "#FFFFFF", fontSize: 37, fontWeight: 800,
    }}>
      {logo("openai", 60)} ChatGPT
    </div>
  );
}

function Studio({ s, t }: { s: number; t: number }) {
  const pop = (delay: number) =>
    "scale(" + enter(t - delay) * pulse(t - delay - 10) + ")";
  const drift = 9 * Math.sin(t / 32);
  const lab = (size: number) => (
    <div
      style={{
        position: "relative",
        width: 610,
        height: 605,
        transform: "scale(" + size + ")",
      }}
    >
      {object("scenes/befund", 610, 605)}
      {s !== 1 &&
        layer(
          315,
          209,
          null,
          "rotate(-5deg) scaleX(" + (s === 2 ? p(t, 32) : 1) + ")",
          { width: 150, height: 34, background: "black" },
        )}
    </div>
  );
  const warningY = 405 + 98 * Math.sin(t / 14);
  const scanY = 192 + 511 * ((t % 178) / 178);
  return (
    <div style={{position:"absolute", inset:0}}>
      {(s === 0 || s === 2 || s === 4) &&
        layer(
          s === 0 ? 416 : 510,
          (s === 0 ? 535 : 465) + drift,
          s === 4 ? lab(1.39) : object("scenes/laborbefund", 670, 690),
          s === 4 ? "" : "rotate(-2deg)",
        )}
      {s < 6 &&
        layer(
          s === 1 || s === 5 ? 540 : 875,
          s === 1 ? 34 : s === 5 ? 63 : !s ? 245 : 65,
          "Fiktives Beispiel",
          "",
          {
            fontSize: 26,
            color: gold,
            background: "#161109",
            padding: "10px 20px",
            borderRadius: 24,
          },
        )}
      {!s && (
        <>
          {layer(899, 535, <ChatGPTBadge />)}
          {layer(322, 899, pill("Google · Panik", false, 39))}
          {layer(741, 899, pill("KI · Klartext ✓", true, 39))}
        </>
      )}
      {s === 1 && (
        <>
          {layer(540, 393, object("scenes/laborbefund", 670, 632))}
          {layer(540, warningY, null, "", {
            width: 650, height: 6, background: "#FF3232",
            boxShadow: "0 0 8px #ff1010, 0 0 26px 8px #ff2020aa",
          })}
          {layer(583, warningY, null, `scale(${0.4 + ((t + 13) % 30) / 32})`, {
            width: 128, height: 128, borderRadius: "50%", opacity: 1 - ((t + 13) % 30) / 30,
            border: "6px solid #ff3030", boxShadow: "0 0 20px red, inset 0 0 18px red",
          })}
          {layer(540, 780, <>⌕　{"Blutwerte erhöht – was tun?".slice(0, Math.floor(p(t, 44) * 27))}{t < 53 ? "|" : ""}</>, "", {
            width: 730, whiteSpace: "nowrap", textAlign: "center", fontSize: 37, padding: "14px 30px",
            borderRadius: 60, background: "#fffaf4", color: "#292421", opacity: p(t, 8),
          })}
          {layer(540, 935, "GOOGLE-PANIK · FACHCHINESISCH", pop(50), {
            color: "#FFFFFF", fontSize: 48, fontWeight: 900, padding: "25px 35px",
            background: "linear-gradient(#ef2828,#b30612)", borderRadius: 16,
            boxShadow: "0 8px 0 #700810, 0 0 42px #ff242444",
          })}
        </>
      )}
      {s === 2 && (
        <>
          {layer(759, 363, pill("Name geschwärzt ✓", true, 30), pop(30))}
          {t >= 60 &&
            t < 165 &&
            layer(540, 89 + 760 * p(t - 60, 105), null, "", {
              ...neon,
              width: 720,
              height: 9,
            })}
          {layer(540, 765, logo("openai", 135), pop(155))}
          {layer(540, 950, pill("✓ Sicher hochgeladen · 15 Sek."), pop(161))}
        </>
      )}
      {s === 3 && (
        <>
          {layer(312, 448, object("scenes/laborbefund", 560, 528))}
          {layer(830, 209, <ChatGPTBadge />)}
          {layer(312, scanY, null, "", {
            width: 554, height: 5, background: "#FFFFFF",
            boxShadow: "0 0 5px 2px #38BDF8, 0 0 23px 9px #38BDF8aa",
          })}
          {[
            ["Fachbegriffe", "Klartext"],
            ["Laborwerte", "Im Normalbereich"],
            ["3 Fragen", "Für deinen Arzt"],
          ].map(([label, result], i) => {
            const sourceY = [396, 500, 623][i];
            const targetY = 373 + i * 219;
            const age = t - Math.round((sourceY - 192) * 178 / 511);
            if (age < 0) return null;
            const reveal = spring({frame: age, fps, config: {damping: 20, stiffness: 230}});
            return <div key={label}>
              <svg width={1080} height={1080} style={{position:"absolute", inset:0}}>
                <path d={`M571 ${sourceY} H603 L634 ${targetY} H651`}
                  fill="none" stroke={gold} strokeWidth={4} pathLength={1}
                  strokeDasharray={1} strokeDashoffset={1 - p(age, 7)} />
                <circle cx={571} cy={sourceY} r={8} fill={gold} stroke="#61491e" strokeWidth={3} />
              </svg>
              {layer(845, targetY, <>
                <div style={{color:gold, fontSize:32, marginBottom:10}}>{label} →</div>
                {result} <span style={{color:"#10A37F"}}>✓</span>
              </>, `translateX(${35 * (1 - reveal)}px)`, {
                width: 390, padding: "23px 0", borderRadius: 24, opacity: p(age, 8),
                background: "linear-gradient(135deg,#31291a,#12100c)",
                border: "2px solid #F5D06199", boxShadow:"0 10px 24px #0009",
                textAlign: "center", fontSize: 34, color:"#FFFFFF",
              })}
            </div>;
          })}
        </>
      )}
      {s === 4 &&
        layer(
          540,
          640,
          <>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: 55,
                marginBottom: 30,
              }}
            >
              {["openai", "claude", "gemini"].map((name) => (
                <span key={name}>{logo(name, 110)}</span>
              ))}
            </div>
            {pill("3 gezielte Fragen für den Arzt ✓")}
          </>,
          pop(0),
          { ...panel, padding: 54 },
        )}
      {s === 5 && (
        <>
          {layer(540, 504 + drift, object("scenes/arznei", 812), pop(-12))}
          {layer(540, 964, pill("✓ Beipackzettel in 3 Sätzen"), pop(19))}
        </>
      )}
      {s === 6 &&
        [
          "Arztbriefe & Befunde",
          "Blutbild & Laborwerte",
          "MRT- & Röntgen-Berichte",
        ].map((v, i) => (
          <div key={v}>
            {layer(
              540,
              185 + 349 * i,
              <>
                {i === 0
                  ? lab(0.43)
                  : object("scenes/" + (i === 1 ? "blut" : "mrt"), 253)}
                <div style={{ ...valuePill(true), fontSize: 38, padding: "14px 26px", whiteSpace: "nowrap" }}>{v}</div>
              </>,
              pop(i * 34 - 10),
              {
                ...panel,
                width: 895,
                height: 298,
                display: "grid",
                gridTemplateColumns: "290px 1fr",
                justifyItems: "center",
                alignItems: "center",
                paddingRight: 28,
                gridTemplateRows: "298px",
              },
            )}
          </div>
        ))}
    </div>
  );
}
