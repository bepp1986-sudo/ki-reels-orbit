import "@fontsource/playfair-display/800.css";
import type { CSSProperties, ReactNode } from "react";
import { Img, staticFile } from "remotion";
import cues from "../data/cues.json";
export const starts = cues.map((c) => Number(c[0]));
export const outroStart = starts[8];
export const outroClick = outroStart + 37;

export const gold = "#ffcb5c";
export const box: CSSProperties = {
  border: "2px solid #977332",
  borderRadius: 36,
  boxShadow: "inset 0 2px #ffeeaa38,0 8px #49310d,0 18px 34px #0008",
};
const p = (t: number, d = 16) => Math.min(1, Math.max(0, t / d));
export const pulse = (t: number) => 1 + 0.085 * Math.sin(Math.PI * p(t));
const enter = (t: number) => 1 - (1 - p(t, 24)) ** 3;
const metal = "linear-gradient(145deg,#fff1ad,#e29721 62%,#ffe8a0)";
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
const panel: CSSProperties = {
  ...box,
  background: "linear-gradient(130deg,#423215,#17130d)",
  fontSize: 44,
  padding: "26px 42px",
};
const paper: CSSProperties = {
  ...box,
  background: "#fff8e9",
  color: ink,
  fontSize: 40,
  padding: 30,
};
const button: CSSProperties = {
  ...panel,
  background: metal,
  color: ink,
  borderRadius: 90,
};
const scale = (v: number) => "scale(" + v + ")";
function coin(x: number, y: number, t: number) {
  return layer(
    x,
    y,
    "€",
    `rotate(${t * 3}deg) scaleX(${0.65 + 0.35 * Math.cos(t / 5)})`,
    {
      background: metal,
      border: "5px solid #ffe480",
      borderRadius: "50%",
      boxShadow: "0 6px #ad6509,0 12px 20px #0005",
      width: 76,
      height: 76,
      fontSize: 52,
      color: "#955607",
    },
  );
}
function rain(t: number) {
  return repeat(14, (i) =>
    coin(45 + ((i * 313) % 990), ((t * 14 + 183 * i) % 1300) + 180, t + i),
  );
}
export function Wipe({ f }: { f: number }) {
  const left = starts.find((s) => s > f)! - f;
  return left <= 16 ? (
    <div
      style={{
        position: "absolute",
        zIndex: 9,
        inset: -440,
        background:
          f > outroStart - 17
            ? metal
            : "radial-gradient(#5fbdff 22%,transparent 24%) 0 0/40px 40px,#0852b8",
        transform:
          "rotate(-16deg) translateX(" + (0.5 - left / 16) * 294 + "%)",
      }}
    />
  ) : null;
}
function cursor(t: number, x: number, y: number) {
  return (
    Math.abs(t) < 25 &&
    layer(
      x + Math.abs(t) * 6,
      y + Math.abs(t) * 5,
      <MousePointer2 size={100} fill="white" color="#121212" />,
      scale(0.75 + 0.25 * p(Math.abs(t), 7)),
    )
  );
}
import {
  Smartphone,
  Zap,
  Receipt,
  ShieldCheck,
  CalendarClock,
  Search,
  Bell,
  Check,
  Upload,
  FileText,
  MousePointer2,
  TriangleAlert,
  Timer,
} from "lucide-react";
export function Logo({ i, size }: { i: number; size: number }) {
  const Mark = [FileText, Smartphone, Zap, Receipt, ShieldCheck, CalendarClock][
    i
  ];
  return i ? (
    <Mark size={size} color={gold} />
  ) : (
    <Img src={staticFile("brands/openai.svg")} width={size} height={size} />
  );
}
export function IntroFX({ f }: { f: number }) {
  return layer(
    445,
    1450,
    <>
      <TriangleAlert size={58} /> Achtung{" "}
      <span
        style={{
          display: "inline-block",
          transform: scale(1 + 0.15 * Math.sin(f / 3)),
        }}
      >
        €
      </span>
    </>,
    "rotate(-5deg)",
    {
      border: "7px double " + gold,
      color: gold,
      padding: "12px 40px",
      fontSize: 66,
      borderRadius: 18,
    },
  );
}
const points = [
  "Monatspreis",
  "Anschlussgebühr",
  "Zusatzkosten",
  "Rabattende",
  "Preisgarantie",
  "Kündigungsfrist",
];
const red = "#ff796f";
function sheet(title: string, detail: string, lit: boolean) {
  return (
    <div style={{ ...paper, width: 350, height: 510, textAlign: "left" }}>
      <FileText size={76} />
      <div style={{ margin: "18px 0 34px" }}>{title}</div>
      {repeat(8, (i) =>
        i === 3 ? (
          <div
            style={{
              background: lit ? "#ffcbc0" : "transparent",
              color: lit ? "#c32916" : ink,
              fontSize: 34,
              padding: "12px 4px",
            }}
          >
            {detail}
          </div>
        ) : (
          <div
            style={{
              height: 11,
              borderRadius: 5,
              background: "#cfc5b2",
              margin: "20px 0",
              width: i % 3 ? "98%" : "67%",
            }}
          />
        ),
      )}
    </div>
  );
}
export function LiveVisualStage({ frame }: { frame: number }) {
  const s = starts.filter((v) => frame >= v).length - 1;
  const t = frame - starts[s];
  const example = [3, 4, 6].includes(s);
  const heading = [
    "Kleingedrucktes",
    "ChatGPT",
    "6 Prüfpunkte",
    "Handyvertrag",
    "Stromvertrag",
    "Was ist geschützt?",
    "Kosten & Fristen",
    "Original abgleichen",
  ][s];
  const rows = (data: string[][], y: number) =>
    data.map(([label, value], i) => (
      <div key={label}>
        {layer(
          540,
          y + i * 146,
          <>
            <span>{label}</span>
            <span style={{ color: gold }}>{value}</span>
          </>,
          "translateY(" + 30 * (1 - enter(t - i * 8)) + "px)",
          {
            ...panel,
            width: 780,
            display: "flex",
            justifyContent: "space-between",
            opacity: enter(t - i * 8),
          },
        )}
      </div>
    ));
  return (
    <>
      {layer(
        540,
        232,
        example ? "BEISPIEL  /  0" + (s + 1) : "VERTRAGSCHECK  /  0" + (s + 1),
        "",
        { color: gold, fontSize: 34, letterSpacing: 6 },
      )}
      {layer(540, 350, heading, scale(0.96 + 0.04 * enter(t)), {
        fontSize: 84,
        letterSpacing: -3,
      })}
      {s === 0 && (
        <>
          {layer(
            310,
            820,
            sheet("Handyvertrag", "Anschlussgebühr", t > 40),
            "rotate(-4deg) translateY(" + 90 * (1 - enter(t)) + "px)",
          )}
          {layer(
            770,
            820,
            sheet("Stromvertrag", "Servicegebühr", t > 82),
            "rotate(4deg) translateY(" + 90 * (1 - enter(t - 5)) + "px)",
          )}
          {layer(
            190 + 630 * p(t - 15, 145),
            810 + 85 * Math.sin(t / 23),
            <Search
              size={256}
              color={gold}
              fill="#ffcc5c22"
              strokeWidth={2.6}
            />,
            "",
            { filter: "drop-shadow(0 6px 6px #0008)" },
          )}
          {layer(
            540,
            1280,
            <>
              <Timer size={53} /> 00:
              {String(30 - Math.floor(t / 30)).padStart(2, "0")}
            </>,
            "",
            { ...button, fontSize: 62 },
          )}
          {layer(540, 1410, "Schnellcheck möglich · Keine Rechtsprüfung", "", {
            fontSize: 36,
          })}
        </>
      )}
      {s === 1 && (
        <>
          {layer(
            540,
            890,
            <>
              <Logo i={0} size={90} />
              <div style={{ margin: "22px 0" }}>
                Persönliche Daten schwärzen
              </div>
              <div style={{ ...paper, margin: "32px 0", textAlign: "left" }}>
                {["Name", "Adresse", "Kundennr."].map((a, i) => (
                  <div key={a} style={{ margin: 20 }}>
                    {a}{" "}
                    <span
                      style={{
                        float: "right",
                        background: "#222",
                        width: 350 * enter(t - i * 10),
                        height: 45,
                      }}
                    />
                  </div>
                ))}
              </div>
              <div
                style={{
                  border: "2px solid #888",
                  borderRadius: 45,
                  padding: 28,
                }}
              >
                <Upload /> Vertrag.pdf　 ↑
              </div>
            </>,
            "",
            { ...panel, width: 740, background: "#222", padding: 54 },
          )}
          {cursor(t - 60, 838, 1130)}
          {layer(540, 1400, "Kostenlos mit Upload-Limits", "", {
            color: gold,
            fontSize: 45,
          })}
        </>
      )}
      {s === 2 && (
        <>
          {layer(
            540,
            905,
            <>
              {points.map((a, i) => (
                <div
                  key={a}
                  style={{
                    display: "flex",
                    gap: 32,
                    alignItems: "center",
                    height: 139,
                    borderBottom: i < 5 ? "2px solid #d6cbb3" : "none",
                  }}
                >
                  <span style={{ color: "#987336", fontSize: 32 }}>
                    0{i + 1}
                  </span>
                  {a}
                  <Check
                    style={{
                      marginLeft: "auto",
                      transform: scale(enter(t - 12 - i * 19)),
                    }}
                    color="#13845d"
                    size={66}
                  />
                </div>
              ))}
            </>,
            "",
            { ...paper, width: 740, fontSize: 52, padding: "24px 58px" },
          )}
          {layer(540, 486 + 835 * p(t, 122), "", "", {
            height: 6,
            width: 900,
            background: "#29bfff",
            boxShadow: "0 0 28px 8px #2dbfff",
            opacity: 1 - p(t - 122),
          })}
        </>
      )}
      {s === 3 && (
        <>
          {t > 90 && rain(t - 90)}
          {["19,99 €", "39,99 €"].map((v, i) => (
            <div key={v}>
              {layer(
                540,
                650 + i * 300,
                <>
                  <div
                    style={{ display: "flex", justifyContent: "space-between" }}
                  >
                    Monat {i ? "13–24" : "1–12"} <span>{v}</span>
                  </div>
                  <div
                    style={{
                      height: 65,
                      marginTop: 30,
                      background: i ? red : metal,
                      borderRadius: 12,
                      width: (i ? 760 : 380) * enter(t - 12 - i * 48),
                    }}
                  />
                </>,
                "",
                { ...panel, width: 760, fontSize: 54, padding: 48 },
              )}
            </div>
          ))}
          {layer(540, 1270, "+240 € im zweiten Jahr", scale(enter(t - 90)), {
            ...button,
            fontSize: 56,
          })}
        </>
      )}
      {s === 4 && (
        <>
          {rows([["Jahreskosten", "1.200 €"]], 570)}
          {layer(
            540,
            722,
            "Einmaliger Bonus　 −200 €",
            scale(1 - p(t - 120, 10)),
            { ...button, fontSize: 48 },
          )}
          {cursor(t - 120, 820, 745)}
          {["1.000 €", "1.200 €"].map((v, i) => (
            <div key={v}>
              {layer(
                320 + 440 * i,
                1110,
                <>
                  <div style={{ fontSize: 38 }}>Jahr {i + 1}</div>
                  <div
                    style={{
                      fontSize: 78,
                      color: i ? red : gold,
                      marginTop: 20,
                    }}
                  >
                    {v}
                  </div>
                  <div
                    style={{
                      width: 300,
                      height: 18,
                      background: "#ffffff20",
                      marginTop: 36,
                      borderRadius: 10,
                    }}
                  >
                    <div
                      style={{
                        height: 18,
                        background: i ? red : gold,
                        width: (250 + i * 50) * enter(t - 38 - i * 32),
                        borderRadius: 10,
                      }}
                    />
                  </div>
                </>,
                "",
                { ...panel, padding: 48 },
              )}
            </div>
          ))}
          {layer(540, 1390, "Gleiche Preise und gleicher Verbrauch", "", {
            fontSize: 39,
          })}
        </>
      )}
      {s === 5 && (
        <>
          {layer(
            540,
            802,
            <ShieldCheck size={700} color={gold} fill="#553b10" />,
            scale(enter(t)),
          )}
          {["Steuern", "Umlagen"].map((a, i) => (
            <div key={a}>
              {layer(
                540 + (i ? 210 : -210) * enter(t - 50 - i * 15),
                850 + i * 120 + (395 - i * 120) * enter(t - 50 - i * 15),
                a,
                "",
                { ...panel, color: red },
              )}
            </div>
          ))}
          {layer(
            540,
            1410,
            "Eine eingeschränkte Garantie kann z. B. höhere Steuern und Umlagen ausschließen.",
            "",
            { fontSize: 38, width: 910 },
          )}
        </>
      )}
      {s === 6 && (
        <>
          {rows(
            [
              ["1. Jahr inkl. Gebühr", "259,87 €"],
              ["Anschlussgebühr", "19,99 €"],
              ["Rabattende", "Nach 12 Monaten"],
              ["Kündigungsfrist", "1 Monat"],
            ],
            555,
          )}
          {layer(
            540,
            1280,
            <CalendarClock size={270} color={gold} />,
            scale(enter(t - 40)),
          )}
          {layer(
            680,
            1220,
            <Bell size={100} fill={gold} color={ink} />,
            "rotate(" + 25 * Math.sin(t / 3) + "deg) " + scale(enter(t - 64)),
          )}
        </>
      )}
      {s === 7 && (
        <>
          {["KI-Ergebnis", "Original"].map((a, i) => (
            <div key={a}>
              {layer(310 + i * 460, 845, sheet(a, "Kündigungsfrist", false))}
              {layer(310 + i * 460, 851, "", "", {
                height: 68,
                width: 355 * enter(t - 10 - i * 14),
                background: "#ffce2466",
                borderRadius: 12,
              })}
            </div>
          ))}
          {layer(540, 1310, "KI kann Fehler machen.", "", {
            ...panel,
            color: gold,
          })}
        </>
      )}
    </>
  );
}
