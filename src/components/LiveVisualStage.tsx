import "@fontsource/playfair-display/800.css";
import type { CSSProperties, ReactNode } from "react";
import { Img, interpolate, staticFile } from "remotion";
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
function FreefallDrop({ size = 64 }: { size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        margin: "auto",
        display: "grid",
        placeItems: "center",
        filter: "drop-shadow(0 6px 6px #0009) drop-shadow(0 0 12px #f5d06155)",
      }}
    >
      <div
        style={{
          width: "72%",
          height: "72%",
          transform: "translateY(9%) rotate(-45deg)",
          borderRadius: "55% 9% 55% 55%",
          background:
            "radial-gradient(ellipse at 38% 18%,white 2%,transparent 17%),radial-gradient(ellipse at 35% 36%,#ffffff 0%,#dce4ed 17%,#748194 36%,#2c3039 49%,#b77a1b 54%,#ffe593 64%,#fff5ce 69%,#ac7018 79%)",
          boxShadow: "inset 2px 3px 4px #fff,inset -3px -3px 5px #ffdc84",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "8% 12% 39% 7%",
            borderRadius: "70% 8% 80% 10%",
            background: "linear-gradient(165deg,#fff 5%,#fff1 70%)",
          }}
        />
      </div>
    </div>
  );
}
function FreefallLogo({ hero = false }: { hero?: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        flexDirection: hero ? "column" : "row",
        gap: 12,
        whiteSpace: "nowrap",
      }}
    >
      {hero && <FreefallDrop size={156} />}
      {!hero && <FreefallDrop size={96} />}
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontSize: 42,
            fontWeight: 900,
            letterSpacing: 2,
            color: "#F5D061",
            lineHeight: 1.1,
            textShadow: "0 2px 3px black",
          }}
        >
          FREEFALL
        </div>
        <div
          style={{
            ...valuePill(true),
            fontSize: 25,
            padding: "3px 12px",
            marginTop: 5,
          }}
        >
          0 € · Open Source
        </div>
      </div>
    </div>
  );
}
function Duel() {
  return (
    <>
      {[false, true].map((free) => {
        const accent = free ? gold : "#FF5A5A";
        return (
          <div key={String(free)}>
            {layer(
              free ? 765 : 315,
              401,
              <>
                {free ? (
                  <FreefallLogo hero />
                ) : (
                  <>
                    <div style={{ height: 168 }}>{logo("openai", 146)}</div>
                    <div
                      style={{
                        fontSize: 42,
                        lineHeight: 1.1,
                        letterSpacing: -1,
                      }}
                    >
                      OpenAI Skydive
                    </div>
                    <div
                      style={{
                        fontSize: 25,
                        marginTop: 5,
                        padding: "4px 12px",
                      }}
                    >
                      ChatGPT
                    </div>
                  </>
                )}
                <div
                  style={{
                    margin: "26px auto 8px",
                    height: 2,
                    width: 310,
                    background: accent + "55",
                  }}
                />
                <div
                  style={{ fontSize: 78, lineHeight: 1.2, letterSpacing: -3 }}
                >
                  {free ? "0 €" : "100 $"}
                </div>
                <div style={{ fontSize: 36, color: free ? "white" : accent }}>
                  {free ? "Mac-Autopilot" : "/ Business"}
                </div>
              </>,
              "",
              {
                color: accent,
                textAlign: "center",
                width: 418,
                height: 488,
                paddingTop: 21,
                boxSizing: "border-box",
                borderRadius: 32,
                border: "2px solid " + accent + "bf",
                background:
                  "radial-gradient(ellipse at top," +
                  (free ? "#493716" : "#46191d") +
                  ",#141211 80%)",
                boxShadow:
                  "inset 0 2px 3px #ffffff30,0 12px 30px #000b,0 0 26px " +
                  accent +
                  "22",
              },
            )}
          </div>
        );
      })}
      {layer(
        540,
        730,
        <>
          Läuft mit: {logo("openai", 72)}
          {logo("claude", 72)}
          {logo("gemini", 72)}
        </>,
        "",
        { ...row, fontSize: 32, gap: 44 },
      )}
    </>
  );
}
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
                  {i === 1 ? (
                    <FreefallDrop />
                  ) : (
                    <CardIcon
                      brand={brand}
                      icon={["", "", "", "", "kalender-3d", "uhr"][i] || icon}
                    />
                  )}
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

export const durationInFrames = data.segments[5].endFrame + 1;
export const starts = [
  0,
  ...data.segments.map((segment) => segment.startFrame),
];
export const sceneLength = (s: number) =>
  (starts[s + 1] ?? durationInFrames) - starts[s];
const sceneTime = (f: number, s: number) => f - starts[s];
const captions = [
  [],
  ...data.segments.map((segment) => segment.cues.map((c) => c.text)),
];
const cuts = [
  [],
  ...data.segments.map((segment) =>
    segment.cues.map((c) => c.frame - segment.startFrame),
  ),
];
export const modelClicks = [0, 36, 52, 88];
export const escapePresses = [215, 229];
export const sounds: [number, string, number][] = [
  [starts[1] + 84, "pop", 0.21],
  [starts[1] + 197, "hit", 0.22],
  [starts[1] + 318, "click", 0.21],
  [starts[2], "whoosh", 0.21],
  ...modelClicks.map((offset): [number, string, number] => [
    starts[3] + offset,
    "click",
    0.19,
  ]),
  [starts[3] + 132, "pop", 0.18],
  [starts[5] + 6, "hit", 0.21],
  ...escapePresses.map((offset): [number, string, number] => [
    starts[5] + offset + 6,
    "click",
    0.24,
  ]),
  [starts[6] + 26, "chime", 0.18],
];
const cueIndex = (f: number, s: number) =>
  cuts[s].filter((n) => n <= sceneTime(f, s)).length - 1;
const captionAt = (f: number, s: number) => captions[s][cueIndex(f, s)];
export function Overlay({ frame: f }: { frame: number }) {
  const s = starts.filter((a) => a <= f).length - 1,
    t = sceneTime(f, s);
  const line = <div style={{ background: gold, width: 138, height: 2 }} />;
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
      ) : s === 6 ? (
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
                      maxWidth: 550,
                      whiteSpace: "normal",
                      letterSpacing: v.length > 17 ? -3 : -2,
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
  const value = "SKYDIVE".slice(0, Math.floor(p(t - 19, 21) * 7));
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
  const s = starts.filter((a) => a <= f).length - 1,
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
      {s === 6 && (
        <>
          {layer(540, 72, mark(data.outroTitle), "", { fontSize: 49 })}
          <Cards hero={false} CardIcon={CardIcon} />
        </>
      )}
    </div>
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
        padding: "14px 28px",
        fontWeight: 800,
        fontSize: Math.max(28, size),
        boxShadow: "0 0 28px rgba(245,208,97,0.28)",
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </div>
  );
}
import {
  Folder,
  Mail,
  CalendarDays,
  MousePointer2,
  LockKeyhole,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
const surface: CSSProperties = {
  background: "linear-gradient(145deg,#38393e,#191a1f)",
  border: "2px solid #ffffff36",
  borderRadius: 28,
  boxShadow: "0 24px 44px #000b,inset 0 2px #ffffff19",
  padding: 26,
  fontSize: 36,
};
function Studio({ s, t }: { s: number; t: number }) {
  const events = [
    [0],
    [0, 84, 197, 318],
    [0, 50, 130, 212],
    [...modelClicks, 132],
    [0, 70, 100, 138, 154, 170, 190],
    [0, 120, ...escapePresses],
  ];
  const age = t - Math.max(...events[s].filter((n) => n <= t));
  const flash = 1 - p(age, 25),
    float = Math.sin(t / 14) * 9;
  const zoom = interpolate(t, [0, sceneLength(s)], [1, 1.12]);
  const red = "#FF5A5A";
  const shadow = "drop-shadow(0 22px 14px #000b)";
  const mouse = (x: number, y: number) =>
    layer(
      x,
      y + float,
      <div
        style={{
          width: 126,
          height: 205,
          borderRadius: "50% 50% 45% 45%",
          background:
            "radial-gradient(ellipse at 38% 30%,white 20%,#e2e4e9 59%,#888e97 74%)",
          boxShadow:
            "inset 2px 3px 6px white,0 6px 1px #999,0 " +
            (32 - float) +
            "px 24px #000b",
          textAlign: "center",
          color: "#b2b5bc",
          fontSize: 47,
        }}
      >
        │
      </div>,
      "rotate(23deg)",
    );
  const cursor = (x: number, y: number) =>
    layer(
      x + float,
      y,
      <MousePointer2 size={72} fill={gold} color="#352400" />,
      "scale(" + pulse(age) + ")",
      { filter: "drop-shadow(0 0 " + (6 + flash * 30) + "px #ffcd55)" },
    );
  const models = ["ChatGPT", "Claude", "Gemini", "Ollama"];
  const selected = modelClicks.filter((x) => x <= t).length - 1;
  const remaining = 1 - p(t - 318, 60);
  const minutes = Math.ceil(300 * remaining);
  const clock = [Math.floor(minutes / 60), minutes % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
  const warning: CSSProperties = {
    ...valuePill(false),
    background: "radial-gradient(ellipse at top,#571818,#210d10 78%)",
    border: "3px solid #ff5a5a",
    borderRadius: 36,
    textAlign: "center",
    padding: "38px 44px",
    boxShadow:
      "inset 0 3px 6px #ffaaaa66,0 12px 0 #661518,0 20px 75px #ff303065",
  };
  const command = (text: string, y: number) =>
    layer(540, y, text, "", {
      ...surface,
      borderColor: gold,
      color: gold,
      fontSize: 40,
      boxShadow: "0 0 40px #ffc64230,0 20px 34px #0009",
    });
  return layer(
    540,
    s ? 540 : 615,
    <>
      <div
        style={{
          ...row,
          padding: s >= 2 ? "4px 26px" : "20px 30px",
          fontSize: 26,
          background: "#303034",
          borderRadius: "34px 34px 0 0",
        }}
      >
        <div style={{ letterSpacing: 6, color: red }}>
          ●<span style={{ color: "#ffbd46" }}>●</span>
          <span style={{ color: "#32c654" }}>●</span>
        </div>
        {s >= 2 ? <FreefallLogo /> : s ? "Posteingang" : "Arbeitsbereich"}
        {pill("Fiktives Beispiel", true, 20)}
      </div>
      <div
        style={{
          position: "absolute",
          display: s ? "block" : "none",
          top: 101,
          bottom: 0,
          width: 116,
          background: "#ffffff08",
          borderRight: "1px solid #ffffff1c",
          textAlign: "center",
          paddingTop: 60,
        }}
      >
        {[Mail, CalendarDays, Folder].map((Icon, i) => (
          <div key={i} style={{ marginBottom: 48 }}>
            <Icon size={48} color={["#76bcff", "#ff8585", "#74bcff"][i]} />
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", inset: "0 0 0 -72px" }}>
        {" "}
        {s === 0 ? (
          <Duel />
        ) : (
          repeat(6, (i) =>
            layer(
              600,
              166 + i * 110,
              <>
                <Mail color="#88caff" size={40} />
                <span>
                  {
                    [
                      "Lena Berger",
                      "Team",
                      "Reiseplanung",
                      "Alex",
                      "Rechnung",
                      "Entwürfe",
                    ][i]
                  }
                </span>
                <span style={{ marginLeft: "auto" }}>0{9 - i}:15</span>
              </>,
              "",
              {
                ...row,
                width: 710,
                fontSize: 27,
                paddingBottom: 24,
                borderBottom: "2px solid #ffffff35",
                opacity: 0.15,
              },
            ),
          )
        )}
        {s >= 2 &&
          s !== 3 &&
          layer(540, 890, "FREEFALL · ⌃ Control + Space", "", {
            ...surface,
            fontSize: 35,
            padding: "14px 32px",
            color: gold,
            borderColor: gold,
          })}
        {s === 1 &&
          (t < 84 ? (
            <>
              {layer(
                540,
                406 + float,
                logo("openai", 324),
                "scale(" + (1 + 0.12 * p(t, 84)) + ")",
              )}
              {command("OpenAI Skydive · PC-Autopilot", 712)}
            </>
          ) : t < 197 ? (
            <>
              {layer(540, 248 + float, logo("openai", 146))}
              {layer(
                540,
                567,
                <>
                  <div style={{ fontSize: 42 }}>OpenAI Skydive</div>
                  <div
                    style={{
                      fontSize: 155,
                      letterSpacing: -7,
                      lineHeight: 1.24,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    -{Math.round(100 * p(t - 84, 21))} $
                  </div>
                  <div style={{ fontSize: 48 }}>/ Monat</div>
                </>,
                "scale(" + pulse(t - 84) * pulse(t - 135) + ")",
                { ...warning, width: 580 },
              )}
            </>
          ) : t < 318 ? (
            <>
              {layer(
                540,
                411 + float,
                <>
                  <LockKeyhole
                    size={122}
                    style={{ filter: "drop-shadow(0 0 20px #ff4040aa)" }}
                  />
                  <div style={{ fontSize: 49 }}>Pro-Tarife in DE gesperrt</div>
                  <div
                    style={{
                      fontSize: 43,
                      borderTop: "2px solid #ff5a5a77",
                      marginTop: 20,
                      paddingTop: 20,
                    }}
                  >
                    Nur ChatGPT Business
                  </div>
                </>,
                "scale(" + pulse(t - 197) + ")",
                warning,
              )}
              {layer(
                540,
                739,
                pill("-100 $ / Monat", false, 55),
                "scale(" + pulse(t - 263) + ")",
              )}
            </>
          ) : (
            <>
              {layer(540, 233, logo("openai", 138))}
              {layer(
                540,
                573,
                <>
                  <div style={{ fontSize: 54 }}>Max. 5 Std./Woche</div>
                  <div
                    style={{
                      height: 32,
                      margin: "32px 0",
                      borderRadius: 16,
                      overflow: "hidden",
                      background: "#100608",
                      border: "2px solid #a03737",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: remaining * 100 + "%",
                        background: red,
                        boxShadow: "0 0 24px #ff5050",
                      }}
                    />
                  </div>
                  <div
                    style={{
                      fontSize: minutes ? 116 : 65,
                      height: 148,
                      display: "grid",
                      placeItems: "center",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {minutes ? clock : "00:00 · Schluss!"}
                  </div>
                </>,
                "scale(" + pulse(t - 378) + ")",
                { ...warning, width: 624 },
              )}
            </>
          ))}
        {s === 2 && (
          <>
            {layer(
              540,
              335 + float,
              <FreefallLogo />,
              "scale(" +
                (1.85 + 0.11 * p(t, 50) + 0.05 * Math.sin(t / 16)) +
                ")",
            )}
            {layer(
              540,
              570,
              pill("0 € · Kein Business-Abo", true, 46),
              "scale(" + pulse(t - 130) * pulse(t - 182) + ")",
            )}
            {layer(
              540,
              732,
              pill("∞ Ohne Zeitlimit", true, 48),
              "scale(" + pulse(t - 212) + ")",
            )}
          </>
        )}
        {s === 3 && (
          <>
            {layer(
              540,
              195,
              pill(
                "Bildschirmaufnahme & Bedienungshilfen " +
                  (t >= 52 ? "✓" : "○"),
                true,
                31,
              ),
            )}
            {command("FREEFALL · ⌃ Control + Space", 331)}
            {layer(
              540,
              634,
              models.map((m, i) => (
                <div
                  key={m}
                  style={{
                    ...row,
                    width: 485,
                    padding: "8px 16px",
                    borderRadius: 18,
                    background: selected === i ? "#63502c" : "transparent",
                    justifyContent: "start",
                    gap: 6,
                  }}
                >
                  {i < 3 ? (
                    logo(["openai", "claude", "gemini"][i], 62)
                  ) : (
                    <span style={{ width: 62 }}>◎</span>
                  )}
                  {m}
                  {selected === i && (
                    <MousePointer2
                      size={54}
                      fill={gold}
                      color="#352400"
                      style={{
                        marginLeft: "auto",
                        transform: "scale(" + pulse(age) + ")",
                        filter: "drop-shadow(0 0 8px #ffcd55)",
                      }}
                    />
                  )}
                </div>
              )),
              "",
              { ...surface, display: "grid", gap: 6, padding: 18 },
            )}
          </>
        )}
        {s === 4 && (
          <>
            {layer(
              550,
              250,
              <>
                <Mail size={85} fill="#308ee7" /> An Lena
                <br />
                {"Hallo Lena, morgen 10:00 ✓".slice(
                  0,
                  Math.floor(p(t, 100) * 26),
                )}
                │
              </>,
              "",
              {
                ...surface,
                width: 680,
                background: "#e7f2ff",
                color: "#123761",
              },
            )}
            {layer(
              330,
              535,
              <>
                <div
                  style={{ background: "#cd3b3b", color: "white", padding: 9 }}
                >
                  Morgen
                </div>
                {t >= 100 ? "10:00" : "–"}
              </>,
              "rotate(-6deg)",
              {
                ...surface,
                padding: 0,
                width: 232,
                textAlign: "center",
                fontSize: 52,
                background: "white",
                color: "#232329",
                overflow: "hidden",
              },
            )}
            {repeat(3, (i) =>
              layer(
                524 + i * 48 + (222 - i * 48) * p(t - 138 - i * 16, 20),
                486 - 85 * Math.sin(Math.PI * p(t - 138 - i * 16, 20)),
                "PDF",
                "rotate(" + i * 9 + "deg)",
                {
                  ...surface,
                  padding: 16,
                  background: "white",
                  color: red,
                  fontSize: 24,
                },
              ),
            )}
            {layer(
              753,
              548,
              <Folder size={220} fill="#459ce9" color="#8aceff" />,
              "",
              { filter: shadow },
            )}
            {mouse(335 + 110 * Math.sin(t / 35), 720)}
            {layer(
              703,
              743,
              pill(
                t > 190 ? "3 Aufgaben erledigt ✓" : "Deine Maus frei",
                true,
                31,
              ),
            )}
            {cursor(
              t < 100 ? 320 + 410 * p(t, 100) : 350 + 434 * p(t - 104, 35),
              t < 100 ? 318 : 555,
            )}
          </>
        )}
        {s === 5 && (
          <>
            {t < 120 ? (
              <>
                {layer(540, 205, pill("✓ freefall.run"))}
                {layer(
                  540,
                  416,
                  <>
                    <TriangleAlert
                      size={88}
                      style={{ display: "block", margin: "0 auto 10px" }}
                    />
                    Fake-Repo blockiert
                    <div style={{ fontSize: 38 }}>freefall.site</div>
                  </>,
                  "scale(" + enter(t) + ")",
                  {
                    ...valuePill(false),
                    fontSize: 51,
                    textAlign: "center",
                    padding: "28px 54px",
                    boxShadow: "0 0 52px #ff41415c",
                  },
                )}
              </>
            ) : (
              layer(
                540,
                364,
                <>
                  <ShieldCheck
                    size={176}
                    strokeWidth={1.6}
                    fill="#503912"
                    style={{
                      display: "block",
                      margin: "0 auto 14px",
                      filter: "drop-shadow(0 0 22px #ffc52c88)",
                    }}
                  />
                  ✓ Original geprüft
                  <div style={{ fontSize: 34, color: "white", marginTop: 15 }}>
                    Vorschau-Modus &amp; 2× ESC Stopp aktiv
                  </div>
                </>,
                "scale(" + pulse(t - 120) + ")",
                {
                  ...valuePill(true),
                  borderRadius: 34,
                  color: gold,
                  border: "2px solid #f5d061",
                  fontSize: 60,
                  textAlign: "center",
                  padding: "34px 42px",
                  boxShadow: "inset 0 0 50px #f5d06129,0 0 60px #ffc44066",
                },
              )
            )}
            {repeat(2, (i) => {
              const down = Math.sin(Math.PI * p(t - escapePresses[i], 12));
              return layer(
                403 + i * 274,
                689 + float + down * 13,
                <div
                  style={{
                    position: "absolute",
                    inset: "6px 12px 24px",
                    display: "grid",
                    placeItems: "center",
                    background: "linear-gradient(145deg,#404046,#141416 70%)",
                    borderRadius: 19,
                    border: "2px solid #77777e",
                    fontSize: 54,
                    textShadow: "0 3px 3px black",
                    boxShadow: "inset 0 4px 12px #0007",
                  }}
                >
                  ESC
                </div>,
                "perspective(550px) rotateX(17deg) scale(" +
                  enter(t - 70) +
                  ")",
                {
                  width: 180,
                  height: 150,
                  borderRadius: 24,
                  background:
                    "conic-gradient(from 45deg,#39393e,#141415 25%,#29292d 25%,#111113 50%,#57575c 50%,#333339 75%,#93939a 75%,#54545a)",
                  boxShadow: "0 14px 0 #09090b, 0 24px 40px rgba(0,0,0,0.9)",
                  filter:
                    "drop-shadow(0 0 " +
                    down * 28 +
                    "px rgba(245,208,97," +
                    down +
                    "))",
                  outline: "3px solid rgba(245,208,97," + down + ")",
                },
              );
            })}
          </>
        )}
        {s > 0 &&
          flash > 0 &&
          repeat(24, (i) =>
            layer(
              540 + 420 * Math.cos(i * 4) * (1 - flash),
              472 + 340 * Math.sin(i * 4) * (1 - flash),
              "✦",
              "",
              {
                color: gold,
                fontSize: 26,
                opacity: flash,
                textShadow: "0 0 14px #ffc255",
              },
            ),
          )}
      </div>{" "}
    </>,
    "scale(" + (s ? zoom : 1) + ")",
    {
      width: 940,
      boxSizing: "border-box",
      height: s ? 950 : 820,
      background: "#141414",
      border: "2px solid rgba(245,208,97,0.35)",
      borderRadius: 36,
      overflow: "hidden",
      boxShadow: "0 30px 80px rgba(0,0,0,0.9)",
    },
  );
}
