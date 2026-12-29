import "@fontsource/playfair-display/800.css";
import type { CSSProperties, ReactNode } from "react";
import { Img, staticFile } from "remotion";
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
import { ArrowUp, CircleCheck, FileText } from "lucide-react";

const maskImage = "linear-gradient(to bottom, black 78%, transparent 100%)";
const panel = {
  ...box,
  background: "linear-gradient(145deg,#322919,#100e0b 66%)",
  textAlign: "center",
} as const;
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
import {
  Mail,
  MessageCircle,
  Notebook,
  MousePointer2,
  Mic,
  Sparkles,
  TriangleAlert,
  MousePointerClick,
} from "lucide-react";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";

import { useCurrentFrame, Sequence } from "remotion";
// Absolute word onsets in frames, measured against voiceover.mp3.
const captions: [number, string][][] = [
  [],
  [
    [1, "Bezahlte *Diktier-Apps* im Abo"],
    [50, "kannst du ab heute *kündigen*,"],
    [103, "denn *Claude* schreibt jetzt"],
    [134, "*kostenlos* in fast jedem Programm"],
    [193, "*direkt* für dich mit."],
  ],
  [
    [238, "Und so *schaltest* du das"],
    [275, "in *10 Sekunden* frei."],
    [331, "Öffne die *Claude Desktop* App,"],
    [386, "gehe in die *Einstellungen*"],
    [417, "unter *Desktop-App*"],
    [449, "und schalte *Quick Write* ein."],
  ],
  [
    [503, "Danach *klickst* du in ein"],
    [532, "beliebiges *Textfeld*,"],
    [573, "egal ob *E-Mail*,"],
    [608, "*Chat* oder Notiz,"],
    [651, "hältst am Mac die rechte *Command-*"],
    [700, "oder unter *Windows*"],
    [731, "die rechte *Steuerungstaste* gedrückt"],
    [785, "und *sprichst* einfach los."],
  ],
  [
    [831, "Selbst wenn du dich *verhaspelst*,"],
    [898, "streicht die *KI* alle"],
    [929, "*Füllwörter* wie „ähm“"],
    [970, "*komplett* raus"],
    [1000, "und setzt *Satzzeichen*"],
    [1044, "völlig *selbstständig*."],
  ],
  [
    [1088, "Und mit *Option* oder *Shift*"],
    [1128, "wird aus einem kurzen *Zuruf*"],
    [1177, "sofort ein fertiger *Profi-Befehl*."],
    [1249, "Ganz ohne *Tippen*."],
  ],
];
const timeline = [0, ...captions.slice(1).map((scene) => scene[0][0]), 1284];
export const outroStart = timeline[6];
export const durationInFrames = 1458;
export const sounds: [number, string, number][] = [
  [1, "pop", 0.18],
  [6, "pop", 0.18],
  [11, "pop", 0.18],
  [timeline[2] + 231, "click", 0.22],
  [timeline[3] + 165, "click", 0.18],
  [timeline[4] + 97, "whoosh", 0.21],
  [timeline[5] + 54, "pop", 0.18],
];
const sceneTime = (f: number, s: number) => f - timeline[s];
const cueAt = (f: number, s: number) =>
  captions[s].filter(([at]) => at <= f).at(-1)!;
function Cards({ hero, CardIcon }: { hero: boolean; CardIcon: IconRenderer }) {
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
                  <CardIcon brand={brand} icon={icon} />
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
                hero ? "rotate(" + (i - 1) * -7 + "deg)" : "",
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

export function Overlay({ frame: f }: { frame: number }) {
  const s = timeline.filter((a) => a <= f).length - 1,
    t = sceneTime(f, s);
  const line = <div style={{ background: gold, width: 138, height: 2 }} />;
  return (
    <>
      {layer(
        540,
        f ? 91 : 306,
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
      {layer(887, f ? 163 : 378, data.handle, "", {
        fontSize: 31,
        color: gold,
      })}
      {!f ? (
        layer(
          540,
          1550,
          <Img
            src={staticFile("avatar.png")}
            style={{ width: 680, maskImage }}
          />,
        )
      ) : s === 6 ? (
        <Comment t={t} />
      ) : (
        <>
          {layer(
            341,
            1600,
            cueAt(f, s)[1]
              .replace(/\[[^\]]*\]/g, "")
              .split("*")
              .map((v, i) =>
                i % 2 ? (
                  <span
                    key={i}
                    style={{
                      display: "inline-block",
                      maxWidth: 550,
                      whiteSpace: "normal",
                      letterSpacing: v.length > 17 ? -3 : -2,
                      border: "4px solid " + gold,
                      padding: "0 12px 5px",
                      borderRadius: 17,
                      transform: "scale(" + pulse(f - cueAt(f, s)[0]) + ")",
                    }}
                  >
                    {v}
                  </span>
                ) : (
                  v
                ),
              ),
            "",
            { width: 610, fontSize: 56, lineHeight: 1.32, letterSpacing: -2 },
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
  const value = data.keyword.slice(
    0,
    Math.floor(p(t - 19, 21) * data.keyword.length),
  );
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
import { Lottie } from "@remotion/lottie";
const red = "#FF5A5A";
const logo = (width: number) => (
  <Img src={staticFile("brands/claude.svg")} style={{ width, height: width }} />
);
const pill = (label: string, color = gold) => (
  <div
    style={{
      ...glow,
      color,
      fontSize: 40,
      padding: "20px 44px",
      borderRadius: 90,
    }}
  >
    {mark(label)}
  </div>
);
function Hero() {
  return (
    <>
      {layer(
        540,
        330,
        <>
          {mark(data.headline.replace(" ", "\n"))}
          <div style={{ fontSize: 42, letterSpacing: 0, marginTop: 18 }}>
            {data.subHeadline}
          </div>
        </>,
        "",
        {
          fontSize: 88,
          textAlign: "center",
          whiteSpace: "pre",
          letterSpacing: -3,
          lineHeight: 1.08,
        },
      )}
      {layer(
        540,
        635,
        <>
          {logo(158)}
          <div
            style={{
              ...panel,
              fontSize: 40,
              padding: "24px 58px",
              position: "relative",
            }}
          >
            Diktier-Abo<div style={{ color: "#ccc" }}>12 €/Monat</div>
            <div
              style={{
                position: "absolute",
                inset: "50% -18px auto",
                height: 12,
                background: red,
                transform: "rotate(-19deg)",
                borderRadius: 10,
              }}
            />
          </div>
        </>,
        "",
        { ...row, gap: 68 },
      )}
      {layer(540, 852, pill("0 € · *Ab Free-Plan*", "white"))}
    </>
  );
}
function LottieBadge({ src }: { src: string }) {
  const Icon = src.includes("alert")
    ? TriangleAlert
    : src.includes("check")
      ? CircleCheck
      : src.includes("click")
        ? MousePointerClick
        : Sparkles;
  const color = Icon === TriangleAlert ? red : gold;
  const animationData = {
    v: "5.7.4",
    fr: 30,
    ip: 0,
    op: 40,
    w: 100,
    h: 100,
    assets: [],
    layers: [
      {
        ty: 4,
        ind: 1,
        ip: 0,
        op: 40,
        st: 0,
        sr: 1,
        ks: {
          o: { a: 0, k: 100 },
          r: { a: 0, k: 0 },
          p: { a: 0, k: [50, 50] },
          a: { a: 0, k: [0, 0] },
          s: {
            a: 1,
            k: [
              {
                t: 0,
                s: [65, 65],
                e: [100, 100],
                i: { x: [0.4, 0.4], y: [1, 1] },
                o: { x: [0.4, 0.4], y: [0, 0] },
              },
              { t: 40, s: [100, 100] },
            ],
          },
        },
        shapes: [
          { ty: "el", p: { a: 0, k: [0, 0] }, s: { a: 0, k: [96, 96] } },
          {
            ty: "st",
            c: { a: 0, k: [1, 0.8, 0.4, 1] },
            o: { a: 0, k: 65 },
            w: { a: 0, k: 3 },
            lc: 1,
            lj: 1,
          },
        ],
      },
    ],
  };
  return (
    <div
      style={{
        width: 100,
        height: 100,
        display: "grid",
        placeItems: "center",
        position: "relative",
      }}
    >
      <Lottie
        animationData={animationData}
        loop
        style={{ position: "absolute", inset: 0 }}
      />
      <Icon size={48} color={color} />
    </div>
  );
}
function Apps({ t }: { t: number }) {
  return (
    <>
      <div style={{ ...row, gap: 16 }}>
        {[
          ["Wispr", "12 €/Mo"],
          ["Diktier-Pro", "15 €/Mo"],
          ["Abo-App", "9 €/Mo"],
        ].map(([name, price], i) => (
          <div
            key={name}
            style={{
              ...tile,
              flex: 1,
              padding: "13px 0",
              textAlign: "center",
              fontSize: 32,
              color: red,
              background: "#321b1c",
              borderColor: "#a43e3e",
              position: "relative",
            }}
          >
            {name}
            <div style={{ fontSize: 37 }}>{price}</div>
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "5%",
                width: "90%",
                height: 7,
                borderRadius: 6,
                background: red,
                boxShadow: "0 2px 3px #210202",
                transformOrigin: "left",
                transform:
                  "translateY(42px) rotate(-20deg) scaleX(" +
                  p(t - i * 5, 12) +
                  ")",
              }}
            />
          </div>
        ))}
      </div>
      {[Mail, MessageCircle, Notebook].map((Icon, i) => {
        const msg = [
          "Angebot geht heute raus",
          "Bin gleich am Bahnhof",
          "Steuer-Belege morgen sortieren",
        ][i];
        return (
          <div
            key={msg}
            style={{
              ...tile,
              ...row,
              justifyContent: "start",
              gap: 32,
              margin: "18px 0",
              height: 130,
              transform: "scale(" + (0.94 + 0.06 * enter(t - i * 5)) + ")",
            }}
          >
            <div
              style={{
                background: ["#eb443a", "#28b763", "#efbc29"][i],
                padding: 22,
                borderRadius: 30,
                boxShadow: "inset 0 5px 9px #fff8,0 8px 12px #0009",
                display: "flex",
              }}
            >
              <Icon size={64} />
            </div>
            <div>
              <div style={label}>{["E-Mail", "Chat", "Notizen"][i]}</div>
              {msg.slice(0, Math.ceil(msg.length * p(t - 12, 52)))}
              <span style={{ color: gold, opacity: t % 30 < 18 ? 1 : 0 }}>
                |
              </span>
            </div>
          </div>
        );
      })}
    </>
  );
}
const label: CSSProperties = { fontSize: 28, color: gold, marginBottom: 10 };

import {
  Settings2,
  UserRound,
  LockKeyhole,
  Blocks,
  Monitor,
  ChevronDown,
  Plus,
  CodeXml,
  BriefcaseBusiness,
  MessageSquare,
} from "lucide-react";
const mutedText: CSSProperties = {
  fontSize: 26,
  fontWeight: 700,
  color: "#bcbab5",
  marginTop: 12,
};
function Settings({ t: frame }: { t: number }) {
  const t = frame - 133;
  const move = p(t - 40, 54);
  const travel = move * move * (3 - 2 * move);
  const clicked = p(t - 98, 8);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "315px 1fr",
        height: 783,
        overflow: "hidden",
        borderRadius: "0 0 40px 40px",
        position: "relative",
      }}
    >
      <div
        style={{
          background: "#222221",
          borderRight: "2px solid #373735",
          padding: "60px 17px",
        }}
      >
        <div style={{ fontSize: 34, margin: "0 10px 49px" }}>Einstellungen</div>
        {[Settings2, UserRound, LockKeyhole, Blocks, Monitor].map((Icon, i) => (
          <div
            key={i}
            style={{
              ...row,
              justifyContent: "start",
              fontSize: 28,
              gap: 16,
              fontWeight: i === 4 ? 800 : 700,
              color: i === 4 ? "white" : "#ceccc7",
              background: i === 4 ? "#41413f" : "transparent",
              padding: "23px 15px",
              borderRadius: 18,
              marginBottom: 12,
            }}
          >
            <Icon size={34} strokeWidth={1.8} />
            {
              [
                "Allgemein",
                "Konto",
                "Datenschutz",
                "Funktionen",
                "Desktop-App",
              ][i]
            }
          </div>
        ))}
      </div>
      <div style={{ padding: "56px 36px" }}>
        <div style={{ ...row, justifyContent: "start", fontSize: 30, gap: 16 }}>
          {logo(48)} Desktop-App
        </div>
        <div style={{ fontSize: 49, letterSpacing: -2, marginTop: 57 }}>
          Schnellschreiben
        </div>
        <div style={{ ...mutedText, marginBottom: 42 }}>
          auf Englisch: Quick Write
        </div>
        {[
          ["Überall diktieren", "Taste halten und sprechen"],
          ["Diktat bereinigen", "Ohne Ähms und Fehler"],
        ].map(([title, hint], i) => {
          const progress = i ? 1 : clicked;
          return (
            <div
              key={title}
              style={{ ...row, height: 172, borderTop: "2px solid #41413f" }}
            >
              <div style={{ fontSize: 34, letterSpacing: -0.8 }}>
                {title}
                <div style={mutedText}>{hint}</div>
              </div>
              <div
                role="switch"
                aria-label={title}
                aria-checked={progress > 0.5}
                style={{
                  background: progress > 0.5 ? "#cf704d" : "#565653",
                  padding: 6,
                  width: 94,
                  borderRadius: 60,
                  flexShrink: 0,
                  boxShadow:
                    !i && t >= 98 && t < 119
                      ? "0 0 0 " +
                        (t - 98) +
                        "px rgba(245,208,97," +
                        0.5 * (1 - p(t - 98, 21)) +
                        ")"
                      : "none",
                }}
              >
                <div
                  style={{
                    width: 46,
                    height: 46,
                    background: "white",
                    borderRadius: 50,
                    boxShadow: "0 2px 6px #0005",
                    transform: "translateX(" + 48 * progress + "px)",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
      {layer(
        256 + 612 * travel,
        550 - 113 * travel,
        <MousePointer2
          size={72}
          color="#111"
          fill="white"
          style={{ filter: "drop-shadow(0 3px 4px #0009)" }}
        />,
        "scale(" + (1 - 0.18 * Math.sin(Math.PI * p(t - 94, 10))) + ")",
      )}
    </div>
  );
}
function KeyboardDemo({ t }: { t: number }) {
  return (
    <>
      <div style={{ ...glow, ...row, height: 100, marginBottom: 36 }}>
        <Mic size={56} color={gold} />
        {repeat(39, (i) => (
          <div
            style={{
              background: gold,
              width: 7,
              borderRadius: 9,
              height:
                t < 165
                  ? 6
                  : 14 +
                    78 *
                      Math.abs(
                        Math.sin(t * 0.14 + i * 0.7) * Math.sin(i * 0.08),
                      ),
            }}
          />
        ))}
      </div>
      {["fn control option command", "Strg Win Alt AltGr Fn Strg"].map(
        (keys, i) => (
          <div key={keys} style={{ marginTop: 36 }}>
            <div style={label}>{i ? "Windows" : "Mac"}</div>
            <div
              style={{
                ...row,
                background: "linear-gradient(#fafafa,#86898e)",
                padding: 17,
                borderRadius: 24,
              }}
            >
              {keys.split(" ").map((k, j, arr) => {
                const active = j === arr.length - 1 && t >= 165;
                return (
                  <div
                    key={j}
                    style={{
                      flex: k.length + 3,
                      textAlign: "center",
                      fontSize: 31,
                      padding: "24px 0",
                      borderRadius: 14,
                      background: active
                        ? gold
                        : "linear-gradient(#41444a,#18191b)",
                      color: active ? ink : "white",
                      boxShadow: active ? "0 0 26px gold" : "0 6px #101010",
                    }}
                  >
                    {k}
                  </div>
                );
              })}
            </div>
          </div>
        ),
      )}
    </>
  );
}

function Correction({ t }: { t: number }) {
  const scan = 100 * p(t - 20, 230);
  const glowColor = "rgba(245,208,97,0.22)";
  const strike = (word: string) => (
    <span style={{ textDecoration: "line-through 6px " + red }}>{word}</span>
  );
  const column: CSSProperties = {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: "50%",
    boxSizing: "border-box",
    padding: "56px 36px",
    fontSize: 44,
    lineHeight: 1.45,
    letterSpacing: -1,
  };
  return (
    <div
      style={{
        ...tile,
        position: "relative",
        height: 538,
        overflow: "hidden",
        background: "linear-gradient(120deg,#241a1c,#15120d 50%,#282312)",
        borderColor: glowColor,
      }}
    >
      <div
        style={{
          ...column,
          left: 0,
          color: "#ddd",
          clipPath: "inset(0 " + Math.max(0, 100 - 2 * scan) + "% 0 0)",
        }}
      >
        <div style={{ ...label, color: red, marginBottom: 34 }}>Gesprochen</div>
        {strike("Ähm,")} {strike("also,")}
        <br />
        schickst du
        <br />
        mir {strike("äh")} morgen
        <br />
        den Vertrag?
      </div>
      <div
        style={{
          ...column,
          right: 0,
          opacity: p(t - 45, 50),
        }}
      >
        <div style={{ ...label, marginBottom: 34 }}>Korrigiert</div>
        Schickst du
        <br />
        mir <span style={{ color: gold }}>morgen</span>
        <br />
        den Vertrag<span style={{ color: gold }}>?</span>
      </div>
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: scan + "%",
          width: 6,
          background: gold,
          boxShadow: `0 0 8px 3px ${gold}, 0 0 52px 14px ${glowColor}`,
          transform: "translateX(-50%)",
        }}
      />
    </div>
  );
}

function Prompt({ t }: { t: number }) {
  const dictation = "Plane meinen Städtetrip Rom.";
  const expanded =
    "Erstelle einen 3-Tage-Reiseplan für Rom. Gruppiere die Ziele nach Vierteln und ergänze für jeden Tag einen Geheimtipp und eine Restaurantempfehlung.";
  const text =
    t < 54
      ? dictation.slice(0, Math.ceil(dictation.length * p(t, 32)))
      : expanded.slice(0, Math.ceil(expanded.length * p(t - 54, 76)));
  return (
    <div style={{ padding: "52px 40px 0" }}>
      <div
        style={{
          ...row,
          background: "#302d29",
          border: "2px solid #846747",
          borderRadius: 70,
          padding: "22px 24px",
          boxShadow: "0 14px 36px #0007",
          fontSize: 29,
          letterSpacing: -0.6,
        }}
      >
        <div
          style={{
            display: "flex",
            background: "#652f29",
            padding: 14,
            borderRadius: 60,
          }}
        >
          <Mic size={36} color={gold} />
        </div>
        <div>
          <span style={{ color: gold }}>Du sagst: </span>
          {dictation}
        </div>
        <div style={{ ...row, gap: 6, height: 60 }}>
          {repeat(11, (i) => (
            <div
              style={{
                width: 6,
                borderRadius: 6,
                background: gold,
                height:
                  10 +
                  42 *
                    Math.abs(
                      Math.sin(t * 0.16 + i * 0.87) * Math.sin(i * 0.32),
                    ),
              }}
            />
          ))}
        </div>
      </div>
      <div
        style={{
          ...row,
          width: "fit-content",
          margin: "52px auto 32px",
          background: "#232322",
          borderRadius: 48,
          padding: 7,
          border: "1px solid #444",
        }}
      >
        {[MessageSquare, BriefcaseBusiness, CodeXml].map((Icon, i) => (
          <div
            key={i}
            style={{
              ...row,
              background: i ? "transparent" : "#464542",
              padding: "14px 26px",
              borderRadius: 40,
              fontSize: 29,
              color: i ? "#c7c5c0" : "white",
            }}
          >
            <Icon size={31} />
            {["Chat", "Cowork", "Code"][i]}
          </div>
        ))}
      </div>
      <div
        style={{
          background: "#30302e",
          border: "2px solid #555551",
          borderRadius: 38,
          padding: 34,
          height: 408,
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxShadow: "0 16px 38px #0005",
        }}
      >
        <div
          style={{
            fontSize: 35,
            lineHeight: 1.42,
            fontWeight: 700,
            letterSpacing: -0.5,
            background: t >= 43 && t < 54 ? "#735337" : "transparent",
          }}
        >
          {text}
          <span style={{ color: gold, opacity: t % 30 < 19 ? 1 : 0 }}>|</span>
        </div>
        <div style={row}>
          <Plus size={44} />
          <div style={{ ...row, gap: 24 }}>
            <div
              style={{
                ...row,
                fontSize: 28,
                background: "#3c3c39",
                borderRadius: 34,
                padding: "12px 19px",
              }}
            >
              Opus 5.6 <ChevronDown size={29} />
            </div>
            <div
              style={{
                background: "#cf704d",
                borderRadius: 20,
                padding: 12,
                display: "flex",
              }}
            >
              <ArrowUp size={42} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
function Scene({ s }: { s: number }) {
  const t = useCurrentFrame();
  const desktop = s === 1 || s === 4;
  const Content = [Apps, Settings, KeyboardDemo, Correction, Prompt][s];
  const step = [
    "",
    "1. Quick Write einschalten",
    "2. Rechte Taste halten & reden",
    "3. Ähms & Fehler automatisch weg",
    "4. Zuruf wird zum Profi-Prompt",
  ][s];
  return (
    <>
      {layer(
        540,
        463,
        <>
          <div
            style={{
              ...row,
              borderBottom: "2px solid #444",
              padding: "25px 38px",
              fontSize: 26,
              color: "#ccc",
            }}
          >
            <div style={row}>
              {["#ff6258", "#ffbf31", "#28c940"].map((background) => (
                <div
                  key={background}
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 20,
                    background,
                  }}
                />
              ))}
            </div>
            {desktop && (
              <div style={{ ...row, fontSize: 29 }}>{logo(37)} Claude</div>
            )}
            Fiktives Beispiel
          </div>
          {desktop ? (
            <Content t={t} />
          ) : (
            <div style={{ padding: "20px 45px" }}>
              <div style={{ ...row, marginBottom: 14, fontSize: 48 }}>
                {
                  [
                    "Überall diktieren",
                    "Quick Write",
                    "Rechte Taste halten",
                    "Automatische Korrektur",
                    "Profi-Prompt",
                  ][s]
                }
                <LottieBadge
                  src={
                    "lottie/" +
                    [
                      t < 45 ? "alert" : "sparkle",
                      "click",
                      "click",
                      "check",
                      "sparkle",
                    ][s] +
                    ".json"
                  }
                />
              </div>
              <Content t={t} />
            </div>
          )}
        </>,
        "scale(" + (1 + 0.012 * p(t, 250)) + ")",
        {
          width: 942,
          height: 866,
          background: desktop ? "#191919" : "#141414",
          border: "2px solid #555",
          borderRadius: 42,
          boxShadow: "0 28px 72px #000b",
          fontSize: 38,
        },
      )}
      {step && layer(540, 1002, pill(step, s % 2 ? gold : "white"))}
    </>
  );
}
export function LiveVisualStage({
  frame,
  CardIcon,
}: {
  frame: number;
  CardIcon: IconRenderer;
}) {
  return (
    <div
      style={{
        position: "absolute",
        inset: "240px 0 600px",
        overflow: "hidden",
      }}
    >
      {!frame ? (
        <Hero />
      ) : frame >= timeline[6] ? (
        <>
          {layer(540, 72, mark(data.outroTitle), "", { fontSize: 49 })}
          <Cards hero={false} CardIcon={CardIcon} />
        </>
      ) : (
        <Sequence from={1}>
          <TransitionSeries>
            {timeline.slice(1, 6).flatMap((start, s) => [
              s > 0 ? (
                <TransitionSeries.Transition
                  key={"cut" + s}
                  presentation={fade()}
                  timing={linearTiming({ durationInFrames: 10 })}
                />
              ) : null,
              <TransitionSeries.Sequence
                key={s}
                durationInFrames={timeline[s + 2] - start + (s === 4 ? 0 : 10)}
              >
                <Scene s={s} />
              </TransitionSeries.Sequence>,
            ])}
          </TransitionSeries>
        </Sequence>
      )}
    </div>
  );
}
