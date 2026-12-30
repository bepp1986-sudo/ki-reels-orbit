import { StudioPhone, IOSKeyboard } from "./StudioPhone";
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
import { ArrowUp, FileText } from "lucide-react";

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
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";

import { useCurrentFrame, Sequence } from "remotion";
import {
  Menu,
  ChevronDown,
  SquarePen,
  Plus,
  Mic,
  Hand,
  ArrowRight,
  Share,
  ChevronLeft,
  CloudSun,
  NotebookText,
  Phone,
  MessageCircle,
  Compass,
  Music,
  SquarePlus,
  Copy,
  X,
  Check,
  Moon,
  Mountain,
  Mail,
} from "lucide-react";
// Word onsets measured on the supplied 44.1 kHz narration, rounded to 30 fps.
const captions: [number, string][][] = [
  [],
  [
    [1, "Ich habe *Claude* gesagt,"],
    [35, "was ich *2027* erreichen will."],
    [101, "Und *das hier* hat es mir gebaut."],
    [169, "Meinen eigenen *interaktiven* Jahresplaner"],
    [242, "mit Punkten von *0 bis 100*."],
  ],
  [
    [302, "Und das *Beste*?"],
    [337, "Den kannst du dir in *2 Minuten*"],
    [379, "komplett *kostenlos* selber bauen,"],
    [444, "mit einem einzigen *Prompt*."],
    [499, "Du öffnest *Claude* oder *ChatGPT*,"],
    [571, "fügst den *Befehl* ein und"],
  ],
  [
    [609, "die *KI* stellt dir vorher"],
    [643, "*5 kurze Fragen*."],
    [691, "Was soll Ende *2027* anders sein?"],
    [778, "Was hat dich bisher *aufgehalten*?"],
    [817, "Und wie viel *Zeit* hast du am Tag?"],
  ],
  [
    [890, "Danach baut sie dir deinen *fertigen Planer*"],
    [955, "mit *Wassertracker*,"],
    [995, "*Schlafanzeige*"],
    [1019, "und maximal *3 Aufgaben* pro Tag"],
    [1081, "statt *20 To-dos*."],
  ],
  [
    [1131, "Hast du mal einen Tag *verpasst*,"],
    [1174, "machst du einfach *weiter*,"],
    [1201, "ohne bei *null* anzufangen,"],
  ],
  [
    [1244, "und legst ihn dir wie eine *echte App*"],
    [1307, "auf deinen *Startbildschirm*."],
    [1352, "Kommentiere *2027*"],
  ],
];
export const fps = 30;
export const durationInFrames = Math.ceil((2241792 * fps) / 44100);
export const outroStart = 1400;
const timeline = [
  0,
  ...captions.slice(1).map((scene) => scene[0][0]),
  outroStart,
];
// Reuse the planner as a preview before the five walkthrough scenes.
const shots = [2, 0, 1, 2, 3, 4];
const animationLengths = [260, 280, 280, 300, 280, 260];
const at = (shot: number, local: number) =>
  timeline[shot + 1] +
  Math.ceil(
    (local * (timeline[shot + 2] - timeline[shot + 1])) /
      animationLengths[shot],
  );
export const sounds: [number, string, number][] = [];
for (const tick of [
  36, 43, 51, 61, 73, 81, 90, 104, 111, 118, 131, 145, 153, 161, 174, 181, 194,
]) {
  sounds.push([at(1, tick), "pop", 0.18]);
}
sounds.push([at(1, 235), "click", 0.21]);
for (const shot of [0, 3])
  for (const tick of [51, 89, 127]) sounds.push([at(shot, tick), "pop", 0.22]);
sounds.push(
  [at(4, 94), "pop", 0.19],
  [at(5, 6), "click", 0.19],
  [at(5, 109), "click", 0.22],
  [at(5, 164), "pop", 0.2],
);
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
                  <CardIcon
                    brand={brand}
                    icon={icon === "rakete-3d" ? "senden" : icon}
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
      ) : s === shots.length + 1 ? (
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
const logos = (
  <>
    {["claude", "openai"].map((b) => (
      <Img
        key={b}
        src={staticFile("brands/" + b + ".svg")}
        style={{ width: 145 }}
      />
    ))}
  </>
);
function Hero() {
  return (
    <>
      {layer(540, 303, mark(data.headline.replace(" *", "\n*")), "", {
        whiteSpace: "pre",
        fontSize: 88,
        textAlign: "center",
        lineHeight: 1.06,
      })}
      {layer(540, 453, data.subHeadline, "", { fontSize: 42 })}
      {layer(540, 630, <>{logos}</>, "", { ...row, gap: 48 })}
      {layer(540, 827, pill("0 € · *Ohne eine Zeile Code*", "white"))}
    </>
  );
}
const orange = "#d97757",
  blue = "#087cff";
const flex: CSSProperties = { display: "flex", alignItems: "center", gap: 12 };
const slab: CSSProperties = {
  borderRadius: 28,
  padding: 22,
  background: "#292929",
  border: "1px solid #ffffff20",
};
const claude = (size: number) => (
  <Img
    src={staticFile("brands/claude.svg")}
    style={{ width: size, height: size }}
  />
);
const send = (
  <div
    style={{
      background: blue,
      borderRadius: 50,
      padding: 6,
      display: "grid",
      color: "white",
    }}
  >
    <ArrowUp size={36} strokeWidth={3} />
  </div>
);
const prompt =
  "Bau mir meinen persönlichen Jahresplaner für 2027. Stell mir vorher 5 Fragen...";
function Chat({ s, t }: { s: number; t: number }) {
  const typed = prompt.slice(0, Math.floor(p(t - 32, 164) * prompt.length));
  const sent = t >= 238;
  return (
    <>
      <div style={{ ...row, padding: "14px 26px", fontSize: 29 }}>
        <Menu size={32} />{" "}
        <div style={flex}>
          Neuer Chat <ChevronDown />
        </div>
        <SquarePen size={31} />
      </div>
      {!s ? (
        <>
          <div style={{ textAlign: "center", marginTop: 53 }}>
            {claude(88)}
            <div
              style={{
                font: "bold 39px Georgia,serif",
                margin: "15px auto",
                width: 370,
              }}
            >
              Was möchtest du bauen?
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              bottom: 0,
              width: "100%",
              transform: "translateY(" + (1 - enter(t)) * 380 + "px)",
            }}
          >
            <div
              style={{
                ...slab,
                margin: 15,
                fontSize: 27,
                lineHeight: 1.28,
                background: sent ? "#434343" : "#303030",
              }}
            >
              {typed}
              {!sent && <span style={{ color: "#59aaff" }}>|</span>}
              {!sent && (
                <div style={{ ...row, marginTop: 14 }}>
                  <Plus size={32} />
                  <span style={{ fontSize: 21, color: "#ccc" }}>
                    Sonnet <ChevronDown size={17} />
                  </span>
                  {send}
                </div>
              )}
            </div>
            <IOSKeyboard
              activeKey={sent ? undefined : typed.at(-1)?.toUpperCase()}
            />
          </div>
          {t > 202 &&
            !sent &&
            layer(
              464,
              611,
              <Hand size={82} fill="#ffcc9b" stroke="#925335" />,
              "rotate(-26deg) scale(" + (1 - 0.2 * p(t - 225)) + ")",
              { opacity: enter(t - 202) },
            )}
        </>
      ) : (
        <>
          <div style={{ padding: "30px 24px", fontSize: 29, lineHeight: 1.35 }}>
            <div style={{ ...flex, marginBottom: 26 }}>{claude(48)} Claude</div>
            {[
              "Was soll Ende 2027 anders sein?",
              "Was hat dich bisher aufgehalten?",
              "Wie viel Zeit hast du am Tag?",
            ].map((q, i) => (
              <div
                key={q}
                style={{
                  ...slab,
                  marginBottom: 18,
                  width: 428,
                  transformOrigin: "bottom left",
                  transform: "scale(" + enter(t - [73, 157, 205][i]) + ")",
                }}
              >
                {i + 1}. {q}
              </div>
            ))}
            <div
              style={{
                ...slab,
                marginLeft: 48,
                background: "#eeeae4",
                color: "#222",
                transformOrigin: "bottom right",
                transform: "scale(" + enter(t - 239) + ")",
              }}
            >
              Ich will fitter sein, 12 Bücher lesen und 30 Min. am Tag nutzen.
            </div>
          </div>
          <div style={{ ...slab, ...row, margin: 18, color: "#bbb" }}>
            <Plus />
            Antworten …<Mic />
          </div>
        </>
      )}
    </>
  );
}
function Artifact({ s, t }: { s: number; t: number }) {
  const a = s === 2 ? p(t - 18, 128) : 1,
    n = Math.round(100 * a),
    edit = s === 3 ? enter(t - 91) : 0;
  return (
    <div
      style={{
        padding: "0 20px",
        transform: "translateX(" + (s === 2 ? 100 * (1 - enter(t)) : 0) + "%)",
      }}
    >
      <div style={{ ...row, fontSize: 31, padding: "14px 0 26px" }}>
        <ChevronLeft size={35} />
        Mein 2027 Planer
        <Share size={31} />
      </div>
      <div style={{ ...flex, color: orange, fontSize: 21 }}>
        {claude(32)} Claude · Artifact
      </div>
      {s !== 3 ? (
        <div
          style={{
            position: "relative",
            height: 277,
            margin: "15px 0",
            textAlign: "center",
          }}
        >
          <svg width="276" height="276">
            <defs>
              <linearGradient id="sun">
                <stop stopColor="#ff8d31" />
                <stop offset="1" stopColor={gold} />
              </linearGradient>
            </defs>
            {["#39332c", "url(#sun)"].map((c, i) => (
              <circle
                key={c}
                cx={138}
                cy={138}
                r={124}
                stroke={c}
                fill="none"
                strokeWidth={17}
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray={i ? n + " 100" : undefined}
                transform="rotate(-90 138 138)"
              />
            ))}
            <g
              textAnchor="middle"
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              <text
                x={138}
                y={122}
                dominantBaseline="central"
                fill={gold}
                fontSize={88}
                fontWeight={750}
              >
                {n}
              </text>
              <text
                x={138}
                y={181}
                dominantBaseline="central"
                fill="white"
                fontSize={22}
              >
                von 100 Punkten
              </text>
            </g>
          </svg>
        </div>
      ) : (
        <div
          style={{
            ...slab,
            margin: "20px 0",
            background: "linear-gradient(140deg,#493822,#201b13)",
          }}
        >
          <div style={{ ...row, fontSize: 31, color: gold }}>
            Dein Berg 2027
            <Mountain size={58} />
          </div>
          <div style={{ marginTop: 18 }}>
            Kein Neustart bei Verpassen · Einfach weiter
          </div>
        </div>
      )}
      <div style={{ ...slab, ...row }}>
        <div
          style={{
            width: 61,
            height: 80,
            border: "4px solid #acd9ff",
            borderTop: 0,
            borderRadius: 12,
            background:
              "linear-gradient(to top,#339bff " + a * 95 + "%,transparent 0)",
          }}
        />
        <div>
          Wasser
          <br />
          <small style={{ color: "#91ccff" }}>
            {Math.round(a * 8)} / 8 Gläser
          </small>
        </div>
        <div
          style={{
            background: "#174e80",
            borderRadius: 23,
            padding: 14,
            fontSize: 25,
            transform: "scale(" + pulse(t % 32) + ")",
          }}
        >
          + 1 Glas
        </div>
      </div>
      <div style={{ ...slab, margin: "14px 0", fontSize: 27 + edit * 5 }}>
        <div style={row}>
          <Moon color={gold} />
          Schlaf <span>{Math.round(4 + a * 4)} Std.</span>
        </div>
        <div
          style={{
            height: 9,
            borderRadius: 9,
            margin: "24px 0 10px",
            background: "#595653",
          }}
        >
          <div
            style={{
              height: 9,
              borderRadius: 9,
              background: gold,
              width: a * (68 + edit * 18) + "%",
            }}
          >
            <div
              style={{
                float: "right",
                width: 30,
                height: 30,
                borderRadius: 30,
                background: "white",
                marginTop: -10,
              }}
            />
          </div>
        </div>
      </div>
      <div style={{ ...slab, fontSize: 26 + edit * 4 }}>
        <strong style={{ color: gold }}>Nur diese 3 heute</strong>
        {[
          "30 Min. gehen",
          "10 Seiten lesen",
          edit > 0.4 ? "15 Min. Yoga" : "Frisch kochen",
        ].map((x, i) => (
          <div key={x} style={{ ...flex, marginTop: 12 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 10,
                background: a > i * 0.3 + 0.25 ? gold : "#444",
                display: "grid",
                placeItems: "center",
              }}
            >
              {a > i * 0.3 + 0.25 && <Check color="black" />}
            </div>
            {x}
          </div>
        ))}
      </div>
      {s === 3 && (
        <div
          style={{
            ...slab,
            ...row,
            marginTop: 18,
            transform: "scale(" + enter(t - 12) + ")",
            fontSize: 25,
          }}
        >
          Mach die Schrift größer &amp; bau noch Yoga ein {send}
        </div>
      )}
    </div>
  );
}
const plannerIcon = (
  <div
    style={{
      background: "#151310",
      color: gold,
      borderRadius: 22,
      padding: 10,
    }}
  >
    <div
      style={{
        border: "5px solid",
        borderRadius: 70,
        width: 62,
        height: 62,
        display: "grid",
        placeItems: "center",
        fontSize: 21,
      }}
    >
      2027
    </div>
  </div>
);
function ShareView({ t }: { t: number }) {
  const home = enter(t - 132);
  return (
    <>
      <Artifact s={4} t={t} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#0006",
          opacity: enter(t),
        }}
      >
        <div
          style={{
            ...slab,
            position: "absolute",
            bottom: 0,
            width: "100%",
            boxSizing: "border-box",
            paddingBottom: 90,
            background: "#29292dea",
            backdropFilter: "blur(26px)",
            transform: "translateY(" + 100 * (1 - enter(t - 6)) + "%)",
          }}
        >
          <div
            style={{
              width: 70,
              height: 7,
              borderRadius: 9,
              background: "#666",
              margin: "0 auto 32px",
            }}
          />
          <div style={flex}>
            {plannerIcon}
            <div>
              2027 Planer
              <br />
              <small style={{ color: "#ccc" }}>App-Link teilen</small>
            </div>
            <X style={{ marginLeft: "auto" }} />
          </div>
          <div style={{ ...row, margin: "40px 12px" }}>
            {[
              ["Nachrichten", MessageCircle, "#29bf52"],
              ["Mail", Mail, blue],
              ["Notizen", NotebookText, "#d39920"],
            ].map(([label, Icon, color]) => (
              <div
                key={String(label)}
                style={{ textAlign: "center", fontSize: 20 }}
              >
                <Icon
                  size={48}
                  style={{
                    display: "block",
                    boxSizing: "content-box",
                    padding: 16,
                    borderRadius: 20,
                    background: String(color),
                    margin: "0 auto 10px",
                  }}
                />
                {String(label)}
              </div>
            ))}
          </div>
          <div style={{ ...slab, ...row, background: "#444" }}>
            Kopieren
            <Copy />
          </div>
          <div
            style={{
              ...slab,
              ...row,
              borderColor: gold,
              boxShadow: "0 0 18px #f5d06140",
              background: t > 108 ? "#275990" : "#444",
              marginTop: 16,
              fontSize: 28,
            }}
          >
            <span>Zum Home-Bildschirm</span>
            <div style={{ ...flex, gap: 5, color: gold }}>
              <ArrowRight size={34} strokeWidth={3} />
              <SquarePlus size={34} />
            </div>
          </div>
        </div>
      </div>
      {home > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 92% 38%,#ffa178,#b04469 29%,transparent 30%),radial-gradient(ellipse at 0% 50%,#8889ee,#30386a 51%,#111936 52%)",
            opacity: home,
            padding: "115px 20px 0",
          }}
        >
          <div style={row}>
            {[
              <CloudSun
                size={56}
                style={{
                  background: blue,
                  boxSizing: "content-box",
                  padding: 14,
                  borderRadius: 22,
                }}
              />,
              <div
                style={{
                  background: "white",
                  borderRadius: 22,
                  textAlign: "center",
                  width: 84,
                  height: 84,
                  color: "black",
                  fontSize: 48,
                }}
              >
                <div style={{ color: "red", fontSize: 18, paddingTop: 5 }}>
                  FR
                </div>
                1
              </div>,
              <NotebookText
                size={56}
                style={{
                  background: "linear-gradient(#ffce39 28%,white 28%)",
                  boxSizing: "content-box",
                  padding: 14,
                  borderRadius: 22,
                  color: "#888",
                }}
              />,
              <div
                style={{
                  width: 84,
                  height: 84,
                  display: "grid",
                  placeItems: "center",
                  background: gold,
                  color: "black",
                  fontSize: 30,
                  fontWeight: 900,
                  borderRadius: 22,
                  boxShadow: "0 0 30px #f5d061bc,inset 0 2px 3px #fff9",
                  position: "relative",
                }}
              >
                2027
                <div
                  style={{
                    position: "absolute",
                    right: -7,
                    bottom: -7,
                    background: "#0baf50",
                    border: "3px solid white",
                    borderRadius: 30,
                    display: "grid",
                    padding: 2,
                  }}
                >
                  <Check size={24} strokeWidth={4} color="white" />
                </div>
              </div>,
            ].map((icon, i) => (
              <div
                key={i}
                style={{
                  display: "grid",
                  justifyItems: "center",
                  gap: 10,
                  fontSize: 19,
                  transform:
                    i === 3
                      ? "scale(" + enter(t - 150) * pulse(t - 174) + ")"
                      : "",
                }}
              >
                {icon}
                {["Wetter", "Kalender", "Notizen", "2027 Planer"][i]}
              </div>
            ))}
          </div>
          <div
            style={{
              ...row,
              position: "absolute",
              bottom: 46,
              left: 20,
              right: 20,
              padding: 22,
              background: "#ffffff35",
              borderRadius: 44,
            }}
          >
            {[Phone, Compass, MessageCircle, Music].map((Icon, i) => (
              <Icon
                key={i}
                size={47}
                style={{
                  boxSizing: "content-box",
                  padding: 16,
                  background: ["#21ca54", blue, "#21ca54", "#ff3858"][i],
                  borderRadius: 21,
                }}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
function Scene({ s: shot }: { s: number }) {
  const s = shots[shot];
  const t =
    (useCurrentFrame() * animationLengths[shot]) /
    (timeline[shot + 2] - timeline[shot + 1]);
  return layer(
    540,
    540,
    <StudioPhone>
      {" "}
      {s < 2 ? (
        <Chat s={s} t={t} />
      ) : s === 4 ? (
        <ShareView t={t} />
      ) : (
        <Artifact s={s} t={t} />
      )}
    </StudioPhone>,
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
        overflow: "visible",
      }}
    >
      {frame > 0 &&
        frame < outroStart &&
        layer(540, 1107, "Fiktives Beispiel", "", {
          fontSize: 23,
          fontWeight: 700,
          color: "#d6cdb9",
          border: "1px solid #f5d06145",
          borderRadius: 30,
          background: "#19160f",
          padding: "6px 21px",
        })}
      {!frame ? (
        <Hero />
      ) : frame >= outroStart ? (
        <>
          {layer(540, 72, mark(data.outroTitle), "", { fontSize: 49 })}
          <Cards hero={false} CardIcon={CardIcon} />
        </>
      ) : (
        <Sequence from={1}>
          <TransitionSeries>
            {timeline.slice(1, -1).flatMap((start, s) => [
              s > 0 ? (
                <TransitionSeries.Transition
                  key={"cut" + s}
                  presentation={fade()}
                  timing={linearTiming({ durationInFrames: 10 })}
                />
              ) : null,
              <TransitionSeries.Sequence
                key={s}
                durationInFrames={
                  timeline[s + 2] - start + (s === shots.length - 1 ? 0 : 10)
                }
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
