import { StudioPhone, IOSKeyboard } from "./StudioPhone";
import "@fontsource/playfair-display/800.css";
import type { CSSProperties, ReactNode } from "react";
import { Img, staticFile } from "remotion";
export const gold = "#E8C872";
export const box: CSSProperties = {
  border: "2px solid #E8C872",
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
      {repeat(42, (i) =>
        layer(
          (i * 379 + 15) % 1080,
          (i * 631 + f * (0.43 + (i % 4) * 0.27)) % 1920,
          i % 7 ? "•" : "✦",
          "",
          {
            fontSize: 10 + (i % 6) * 5,
            color: gold,
            opacity: 0.19 + 0.13 * Math.sin(i + f / 14),
            textShadow: "0 0 14px orange",
          },
        ),
      )}
    </>
  );
}
import data from "../data/episode.json";
import { ArrowUp, FileText } from "lucide-react";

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
  Menu,
  ChevronDown,
  SquarePen,
  Plus,
  Mic,
  Hand,
  ArrowRight,
  Share,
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
  Mail,
} from "lucide-react";
// Word onsets measured on the supplied 44.1 kHz narration, rounded to 30 fps.

import speech from "../../public/captions.json";
export const fps = 30;
export const durationInFrames = Math.ceil(
  (speech.samples * fps) / speech.sampleRate,
);
const { words } = speech;
const frameOf = (ms: number) => Math.round((ms * fps) / 1000);
const cue = (id: number) => frameOf(words.find((w) => w.id === id)!.startMs);
const promptStart = cue(27),
  chatStart = cue(53),
  plannerStart = cue(99),
  yogaStart = cue(113),
  shareStart = cue(127);
export const outroStart = cue(138);
const questions = [
  [cue(61), "1. Was soll Ende 2027 anders sein?"],
  [cue(67), "2. Was hat dich bisher aufgehalten?"],
  [cue(72), "3. Wie viel Zeit hast du am Tag?"],
  [cue(79), "4. Welche Gewohnheiten sind dir wichtig?"],
  [cue(84), "5. Wie viel Wasser & Schlaf peilst du an?"],
] as const;
const answer =
  "Fitter werden, 12 Bücher lesen, 30 Min. Zeit, 8 Gläser Wasser & 8 Std. Schlaf.";
const submitted = cue(94);
const firstFull = cue(26),
  secondFull = cue(108);
const fractions = [0.64, 0.82, 1];
export const sounds: [number, string, number][] = [];
for (const start of [0, plannerStart]) {
  const end = start ? secondFull : firstFull;
  for (const fraction of fractions)
    sounds.push([start + Math.ceil((end - start) * fraction), "pop", 0.21]);
}
for (let at = promptStart + 34; at < cue(48); at += 11)
  sounds.push([at, "pop", 0.18]);
sounds.push(
  [cue(51), "click", 0.2],
  [submitted, "pop", 0.19],
  [cue(122), "pop", 0.2],
  [shareStart + 4, "click", 0.18],
  [cue(134), "click", 0.21],
);
const pages = new Map<number, typeof words>();
for (const w of words) {
  if (!pages.has(w.page)) pages.set(w.page, []);
  pages.get(w.page)!.push(w);
}
const wordsByFrame = Array.from({ length: durationInFrames }, (_, frame) =>
  words.filter((w) => frameOf(w.startMs) <= frame).at(-1),
);
function Captions({ frame }: { frame: number }) {
  const current = wordsByFrame[frame];
  if (!current || frame > frameOf(words[words.length - 1].endMs) + 3)
    return null;
  const outro = frame >= outroStart;
  return layer(
    340,
    outro ? 1310 : 1610,
    pages.get(current.page)!.map((w) => (
      <span
        key={w.id}
        style={{
          display: "inline-block",
          margin: "3px 4px",
          padding: "1px 8px 5px",
          borderRadius: 16,
          border: "4px solid " + (w.id === current.id ? gold : "transparent"),
          background: w.id === current.id ? "#e8c87214" : "transparent",
        }}
      >
        {w.text}
      </span>
    )),
    "",
    {
      fontSize: outro ? 46 : 56,
      letterSpacing: -2,
      lineHeight: 1.2,
      width: 640,
    },
  );
}
function Cards({ t, CardIcon }: { t: number; CardIcon: IconRenderer }) {
  return (
    <>
      {data.cards.map(({ title, description, brand, icon }, i) => {
        const progress = enter(t - i * 4);
        return (
          <div key={title}>
            {layer(
              300 + (i % 2) * 480,
              250 + Math.floor(i / 2) * 253 + 35 * (1 - progress),
              <>
                <CardIcon brand={brand} icon={icon} />
                <div style={{ fontSize: 33, margin: "10px 0" }}>{title}</div>
                <div
                  style={{ fontSize: 26, fontWeight: 700, color: "#ded7c9" }}
                >
                  {mark(description)}
                </div>
              </>,
              "",
              {
                ...panel,
                opacity: progress,
                width: 453,
                height: 229,
                boxSizing: "border-box",
                padding: "23px 10px",
              },
            )}
          </div>
        );
      })}
    </>
  );
}
export function Overlay({ frame: f }: { frame: number }) {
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
      {layer(887, 163, data.handle, "", {
        fontSize: 31,

        color: "#cecdca",
      })}
      <Captions frame={f} />
      {f >= outroStart && <Comment t={f - outroStart} />}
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
    Math.floor(p(t - 15, 29) * data.keyword.length),
  );
  return layer(
    320,
    1650,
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
          <div style={{ fontSize: 26, color: gold }}>Kommentiere jetzt:</div>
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
function Chat({ t }: { t: number }) {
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
    </>
  );
}
function Questions({ f }: { f: number }) {
  const scroll =
    54 * enter(f - cue(79)) +
    80 * enter(f - cue(84)) +
    118 * enter(f - submitted);
  const sent = f >= submitted;
  const typing = answer.slice(
    0,
    Math.floor(answer.length * p(f - cue(90), cue(93) - cue(90))),
  );
  return (
    <div style={{ padding: "12px 19px", fontSize: 26, lineHeight: 1.24 }}>
      <div style={{ ...flex, marginBottom: 15 }}>{claude(43)} Claude</div>
      <div
        style={{
          height: 655,
          overflow: "hidden",
          maskImage: "linear-gradient(transparent,black 3%)",
        }}
      >
        <div
          style={{ transform: "translateY(" + -scroll + "px)", paddingTop: 20 }}
        >
          <div
            style={{
              ...slab,
              marginLeft: 52,
              height: 126,
              boxSizing: "border-box",
              background: "#e8e4de",
              color: "#191919",
              fontSize: 23,
              padding: 15,
            }}
          >
            {prompt}
          </div>
          {questions.map(([at, q]) => (
            <div
              key={at}
              style={{
                ...slab,
                marginTop: 13,
                width: 425,
                padding: "16px 21px",
                height: 105,
                boxSizing: "border-box",
                opacity: enter(f - at),
                transform: "translateY(" + 22 * (1 - enter(f - at)) + "px)",
                borderColor: f >= at && f < at + 43 ? gold : "#ffffff1e",
              }}
            >
              {q}
            </div>
          ))}
          {sent && (
            <div
              style={{
                ...slab,
                marginTop: 14,
                background: "#f3efe9",
                color: "#181818",
                padding: 18,
                marginLeft: 40,
                opacity: enter(f - submitted),
              }}
            >
              {answer}
            </div>
          )}
        </div>
      </div>
      <div
        style={{ ...slab, ...row, padding: 16, marginTop: 14, fontSize: 23 }}
      >
        {sent || !typing ? "Antworten …" : typing}
        {send}
      </div>
    </div>
  );
}
function Artifact({ s, t }: { s: number; t: number }) {
  const a = s === 2 ? p(t, 100) : 1,
    n = Math.floor(100 * a),
    edit = s === 3 ? enter(t - 60) : 0;
  return (
    <div style={{ padding: "0 20px" }}>
      <div style={{ ...row, fontSize: 31, padding: "14px 0 26px" }}>
        {claude(43)}
        Mein 2027 Planer
        <Share size={31} />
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
            fontSize: 29,
            lineHeight: 1.35,
            color: gold,
            marginBottom: 18,
          }}
        >
          Kein Neustart bei verpasstem Tag – einfach weitermachen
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
          +1 Glas
        </div>
      </div>
      <div style={{ ...slab, margin: "14px 0", fontSize: 27 }}>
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
              width: 7 + a * 61 + "%",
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
      <div style={{ ...slab, fontSize: 26 }}>
        <strong style={{ color: gold }}>Nur diese 3 heute</strong>
        {["30 Min. gehen", "10 Seiten lesen", "Frisch kochen"].map((x, i) => (
          <div key={x} style={{ ...flex, marginTop: 12 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 10,
                background: a >= fractions[i] ? gold : "#444",
                display: "grid",
                placeItems: "center",
              }}
            >
              {a >= fractions[i] && <Check color="black" />}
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
          {edit > 0 ? (
            <>
              <span style={{ color: gold }}>15 Min. Yoga</span>
              <Check color={gold} />
            </>
          ) : (
            <>
              <span>
                {"15 Min. Yoga".slice(0, Math.floor(12 * p(t - 15, 37)))}|
              </span>
              <Plus color={gold} />
            </>
          )}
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
              Mein 2027 Planer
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
                  fontSize: 18,
                  width: 108,
                  textAlign: "center",
                  transform:
                    i === 3
                      ? "scale(" + enter(t - 150) * pulse(t - 174) + ")"
                      : "",
                }}
              >
                {icon}
                {["Wetter", "Kalender", "Notizen", "Mein 2027 Planer"][i]}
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

function PhoneContent({ f }: { f: number }) {
  if (f < promptStart) return <Artifact s={2} t={(100 * f) / firstFull} />;
  if (f < chatStart)
    return <Chat t={(238 * (f - promptStart)) / (cue(51) - promptStart)} />;
  if (f < plannerStart) return <Questions f={f} />;
  if (f < yogaStart)
    return (
      <Artifact
        s={2}
        t={(100 * (f - plannerStart)) / (secondFull - plannerStart)}
      />
    );
  if (f < shareStart)
    return (
      <Artifact s={3} t={(60 * (f - yogaStart)) / (cue(122) - yogaStart)} />
    );
  return <ShareView t={(109 * (f - shareStart)) / (cue(134) - shareStart)} />;
}
export function LiveVisualStage({
  frame,
  CardIcon,
}: {
  frame: number;
  CardIcon: IconRenderer;
}) {
  const t = frame - outroStart;
  return (
    <div style={{ position: "absolute", inset: "240px 0 0" }}>
      {t < 0 ? (
        <div style={{ opacity: p(-t, 8) }}>
          {layer(
            540,
            540,
            <StudioPhone>
              <PhoneContent f={frame} />
            </StudioPhone>,
          )}
          {layer(540, 1107, "Fiktives Beispiel", "", {
            fontSize: 23,
            fontWeight: 700,
            color: "#d6cdb9",
            border: "1px solid #e8c87245",
            borderRadius: 30,
            background: "#19160f",
            padding: "6px 21px",
          })}
        </div>
      ) : (
        <>
          {layer(540, 50, data.outroTitle.replaceAll("*", ""), "", {
            color: gold,
            fontSize: 57,
          })}
          <Cards t={t} CardIcon={CardIcon} />
        </>
      )}
    </div>
  );
}
