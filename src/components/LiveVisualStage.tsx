import "@fontsource/playfair-display/800.css";
import type { CSSProperties, ReactNode } from "react";
import { Img, spring, staticFile, useCurrentFrame } from "remotion";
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
import { BrandIcon } from "./BrandIcons";
const maskImage = "linear-gradient(to bottom, black 78%, transparent 100%)";
const panel = {
  ...box,
  background: "linear-gradient(145deg,#322919,#100e0b 66%)",
  textAlign: "center",
} as const;
function valuePill(gain: boolean): CSSProperties {
  return {
    color: gain ? "#4ADE80" : "#FF5A5A",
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
                  <CardIcon brand={brand} icon={icon} />
                  <div style={{ fontSize: hero ? 36 : 36, margin: "14px 0" }}>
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

export const durationInFrames = 1482;
export const starts = [0, 1, 290, 558, 814, 1049, 1249];
export const sceneLength = (s: number) =>
  (starts[s + 1] ?? durationInFrames) - starts[s];
const sceneTime = (f: number, s: number) => f - starts[s];

const captions = [
  [],
  [
    "80 Prozent aller",
    "*Neujahrsvorsätze*",
    "scheitern schon",
    "am *19. Januar*,",
    "weil 12 Stunden Zeit",
    "und 250 Euro",
    "jeden Monat",
    "unbemerkt versickern!",
  ],
  [
    "Statt dir wieder neue",
    "Wunschlisten aufzuschreiben,",
    "öffnest du kostenlos",
    "*ChatGPT*,",
    "*Claude* oder *Gemini*",
    "und fügst einen einzigen",
    "*Baubefehl* ein.",
  ],
  [
    "Sprich per *Mikrofon*",
    "einfach deine drei größten",
    "Zeit- und Geldfresser ein.",
    "Vom späten Handy-Scrollen",
    "bis zu teuren Lieferdiensten",
    "und vergessenen Abos.",
  ],
  [
    "Sofort verwandeln sich",
    "diese *Blockaden*",
    "auf deinem Zeitstrahl",
    "in feste 30-Minuten-*Sport-Slots*",
    "und ein klares Limit",
    "gegen Impulskäufe.",
  ],
  [
    "5 Stunden echte",
    "*Freizeit* pro Woche",
    "und *250 Euro*",
    "mehr im Monat.",
    "Ganz ohne teure",
    "*Abo-Apps*.",
  ],
];
// Caption onsets in the supplied voiceover, measured at 30 fps.
const cuts = [
  [],
  [1, 32, 63, 88, 127, 166, 210, 239],
  [290, 321, 365, 402, 432, 479, 516],
  [558, 595, 632, 680, 720, 770],
  [814, 851, 879, 908, 972, 1007],
  [1049, 1084, 1117, 1150, 1195, 1225],
].map((frames, s) => frames.map((frame) => frame - starts[s]));
function cueIndex(f: number, s: number) {
  return cuts[s].filter((n) => n <= sceneTime(f, s)).length - 1;
}
function captionAt(f: number, s: number) {
  return captions[s][cueIndex(f, s)];
}
export function Overlay({ frame: f }: { frame: number }) {
  const s = starts.filter((a) => a <= f).length - 1,
    t = sceneTime(f, s);
  const line = <div style={{ background: gold, width: 213, height: 2 }} />;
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
            style={{ width: 710, maskImage }}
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
  const value = "PLAN2027".slice(0, Math.floor(p(t - 8, 30) * 8));
  return layer(
    335,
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
            73,
            <>
              {data.headline.replaceAll("*", "")}
              <div style={{ color: gold, fontSize: 61 }}>
                {data.subHeadline.replaceAll("*", "")}
              </div>
            </>,
            "",
            {
              textAlign: "center",
              fontSize: 56,
              letterSpacing: -2,
              lineHeight: 1.16,
            },
          )}

          <IntroTimeline />
        </>
      )}
      {f > 0 && f < starts[6] && <Journey frame={f} />}
      {s === 6 && (
        <>
          {layer(540, 72, mark(data.outroTitle), "", { fontSize: 55 })}
          <Cards hero={false} CardIcon={CardIcon} t={t} />
        </>
      )}
    </div>
  );
}

const bounce = (frame: number) =>
  spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
const lit = (color: string): CSSProperties => ({
  color,
  textShadow: "0 3px 8px #000,0 0 32px " + color + "66",
});
const centre: CSSProperties = { textAlign: "center", whiteSpace: "nowrap" };
const amber = "#ffcf62";
function axis(day: number) {
  const z = day / 364;
  const depth = (1 - z) / (1 + 6 * z);
  return {
    x: 540 + 125 * Math.sin(depth * 2 * Math.PI),
    y: 575 + 445 * depth,
    width: 44 + 303 * depth,
  };
}
function Road({ view }: { view?: ReturnType<typeof camera> }) {
  const f = useCurrentFrame();
  const project = view?.point ?? axis;
  const horizon = project(364);
  const scan = view?.scan ?? axis((364 * 0.39) / (7 - 6 * 0.39));
  const rail = (offset: number) =>
    Array.from({ length: 365 }, (_, i) => {
      const { x, y, width } = project(i);
      return (i ? "L" : "M") + (x + offset * width) + " " + y;
    }).join(" ");
  const track =
    rail(-1) +
    " " +
    rail(1)
      .split(/[ML]/)
      .filter(Boolean)
      .reverse()
      .map((v) => "L" + v)
      .join(" ") +
    "Z";
  const paths = [-1.06, -1, -0.92, -0.55, 0, 0.55, 0.92, 1, 1.06].map(
    (k, i) => (
      <path
        key={i}
        d={rail(k)}
        fill="none"
        stroke={Math.abs(k) === 1 ? "#ffedab" : "#ffba30"}
        strokeWidth={Math.abs(k) === 1 ? 5 : 1.6}
        opacity={Math.abs(k) < 0.9 ? 0.48 : 1}
      />
    ),
  );
  return (
    <>
      <svg
        width={1080}
        height={1080}
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="track" x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#ffcd5b" />
            <stop offset=".18" stopColor="#805013" />
            <stop offset="1" stopColor="#140e08" />
          </linearGradient>
          <radialGradient id="sun">
            <stop stopColor="#fffed7" />
            <stop offset=".12" stopColor="#ffc552" stopOpacity=".84" />
            <stop offset="1" stopColor="#f59107" stopOpacity="0" />
          </radialGradient>
          <filter id="light" x="-60%" y="-100%" width="220%" height="300%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>
        <ellipse
          cx={horizon.x}
          cy={horizon.y}
          rx="530"
          ry="155"
          fill="url(#sun)"
          opacity=".55"
        />
        {Array.from({ length: 33 }, (_, i) => (
          <path
            key={i}
            d={
              "M" +
              horizon.x +
              " " +
              horizon.y +
              " L" +
              (540 + (i - 16) * 196) +
              " 1120"
            }
            stroke="#ffb747"
            strokeOpacity=".19"
            strokeWidth="1.5"
          />
        ))}
        {Array.from({ length: 22 }, (_, i) => (
          <path
            key={i}
            d={
              "M0 " +
              (horizon.y + ((i + f * 0.025) % 22) ** 2 * (view ? 2.2 : 1)) +
              " h1080"
            }
            stroke="#f6bd42"
            strokeOpacity=".15"
          />
        ))}
        <path
          d={track}
          fill="url(#track)"
          opacity={f >= starts[4] ? 1 : 0.76}
        />
        <g filter="url(#light)" strokeWidth="9">
          {paths}
        </g>
        {paths}
        {Array.from({ length: 365 }, (_, i) => {
          const { x, y, width: w } = project(i),
            major = i % 7 === 0;
          return (
            <path
              key={i}
              d={"M" + (x - w * 0.88) + " " + y + " h" + w * 1.76}
              stroke={major ? "#fff0ae" : "#ffcb51"}
              strokeOpacity={major ? 0.92 : 0.43}
              strokeWidth={major ? 3 : 1.5}
            />
          );
        })}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={rail((i - 2.5) * 0.33)}
            fill="none"
            stroke="#FFFFFF"
            style={{ filter: "drop-shadow(0 0 5px #38BDF8)" }}
            strokeWidth={3}
            strokeDasharray="9 170"
            strokeDashoffset={f * 4 + i * 37}
          />
        ))}
      </svg>
      {!view &&
        [
          [0, "TAG 1"],
          [18, "19. JAN"],
          [89, "90 TAGE"],
          [364, "ZIEL 2027"],
        ].map(([d, title], i) => {
          const { x, y, width } = axis(Number(d));
          const side = i === 1 ? 1 : -1;
          const nx = i === 3 ? 540 : x + side * width;
          const ny = y;
          return (
            <div key={title}>
              {layer(nx, ny, <Beacon color={amber} size={i === 3 ? 29 : 44} />)}
              {layer(
                i === 3 ? 540 : nx + side * (i === 0 ? 102 : 135),
                i === 3 ? 521 : ny,
                title,
                "",
                {
                  ...lit("#ffe5a0"),
                  fontSize: i === 3 ? 47 : 34,
                  letterSpacing: 3,
                },
              )}
            </div>
          );
        })}
      {layer(
        scan.x,
        scan.y,
        <div
          style={{
            ...neon,
            width: Math.max(136, scan.width * 1.84),
            height: 9 + 1.5 * Math.sin(f * 0.14),
            borderRadius: 8,
            filter: "drop-shadow(0 0 6px #38BDF8)",
          }}
        >
          <div
            style={{
              ...neon,
              position: "absolute",
              top: "50%",
              left: "50%",
              width: 30,
              height: 30,
              borderRadius: "50%",
              transform:
                "translate(-50%,-50%) scale(" +
                (1 + 0.18 * Math.sin(f * 0.14)) +
                ")",
            }}
          />
        </div>,
      )}
    </>
  );
}
function Beacon({ color, size }: { color: string; size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background:
          "radial-gradient(circle at 35% 29%,white," +
          color +
          " 34%,#160c04 90%)",
        boxShadow:
          "0 0 0 3px " +
          color +
          ",0 0 20px " +
          color +
          ",0 0 60px " +
          color +
          "aa",
      }}
    />
  );
}
const plannerBrands = [
  { icon: "openai", label: "ChatGPT", color: "#65E4C0" },
  { icon: "claude", label: "Claude", color: "#EF8961" },
  { icon: "gemini", label: "Gemini", color: "#8EADFF" },
];
function Brands({ hero = false }: { hero?: boolean }) {
  return (
    <div style={{ ...row, gap: hero ? 10 : 48 }}>
      {plannerBrands.map((brand) => (
        <div
          key={brand.icon}
          style={{
            display: "grid",
            justifyItems: "center",
            width: hero ? 99 : 128,
            gap: 12,
            fontSize: hero ? 23 : 28,
          }}
        >
          <BrandIcon {...brand} cover={hero ? 0.4 : 0.62} />
          {brand.label}
        </div>
      ))}
    </div>
  );
}
function objectAt(
  name: string,
  x: number,
  y: number,
  width: number,
  angle = 0,
) {
  return layer(
    x,
    y,
    <Img
      src={staticFile("scenes/" + name + ".png")}
      style={{
        width,
        display: "block",
        filter: "drop-shadow(0 14px 12px #000b)",
      }}
    />,
    "rotate(" + angle + "deg)",
  );
}
const smooth = (v: number) => v * v * (3 - 2 * v);
const travel = (frame: number, start: number, end: number) =>
  smooth(p(frame - start, end - start));

// Project the track, scanner and object anchors through one moving camera.
// Each interval is one stretch of the road, with an explicit day at either end.
function camera(f: number) {
  const approach = travel(f, 1, 285),
    climb = travel(f, 286, 624),
    summit = travel(f, 816, 1245);
  const zoom = 0.93 + 0.13 * approach + 0.27 * climb + 0.48 * summit;
  const shift = 40 * approach + 442 * climb + 244 * summit;
  const pan = 54 * (1 - approach) - 42 * approach + 170 * climb - 128 * summit;
  const project = (u: number) => {
    const n = Math.max(0, Math.min(2, Math.floor(u)));
    const k = u - n;
    const xs = [-249, 204, -98, 0];
    const x = xs[n] + (xs[n + 1] - xs[n]) * smooth(k);
    const depth = (3 - u) / 3;
    const y = 95 + shift + zoom * (425 * depth + 350 * depth * depth);
    return { x: 540 + pan + x * zoom, y, width: zoom * (46 + 192 * depth) };
  };
  const point = (day: number) =>
    project(
      day <= 18
        ? day / 18
        : day <= 89
          ? 1 + (day - 18) / 71
          : 2 + (day - 89) / 275,
    );
  const progress =
    f <= 285
      ? travel(f, 1, 285)
      : f <= 815
        ? 1 + travel(f, 286, 558) + 0.055 * travel(f, 558, 815)
        : 2.055 + 0.945 * travel(f, 816, 1245);
  return { point, project, scan: project(progress), zoom };
}
type Point = ReturnType<typeof axis>;
function marker(point: Point, title: string) {
  return layer(point.x, point.y + 60, title, "", {
    ...centre,
    ...lit(gold),
    fontSize: 42,
    letterSpacing: 3,
    background: "#100b06d9",
    padding: "7px 21px",
    borderRadius: 18,
  });
}
function milestoneItem(
  point: Point,
  offset: number,
  age: number,
  art: ReactNode,
  label: ReactNode,
  gain: boolean,
  size: number,
  collapse = 0,
) {
  const scale = bounce(age) * size * (1 - collapse);
  if (scale <= 0) return null;
  const dx = offset * scale,
    dy = 12 + Math.sin(age * 0.08) * 5;
  return layer(
    point.x + dx,
    point.y - dy,
    <div
      style={{
        position: "relative",
        transformOrigin: "bottom center",
        transform: "scale(" + scale + ")",
      }}
    >
      {art}
      {layer(0, -38, label, "", {
        ...centre,
        ...valuePill(gain),
        padding: "11px 20px",
        fontSize: 35,
        letterSpacing: -0.8,
      })}
    </div>,
    "",
    { height: 0, width: 0 },
  );
}
function Journey({ frame: f }: { frame: number }) {
  const view = camera(f);
  const [first, jan, ninety, goal] = [0, 1, 2, 3].map(view.project);
  const ai = f >= 286 && f < 816;
  const collect = travel(f, 393, 558);
  const gather = (a: Point) => ({
    ...a,
    x: a.x + (ninety.x - a.x) * collect,
    y: a.y + (ninety.y - a.y) * collect,
  });
  const shrink = 0.28 * collect + 0.72 * travel(f, 539, 559);
  const flash = Math.max(0, 1 - Math.abs(f - 558) / 15);
  const finish = travel(f, 816, 902);
  const money = travel(f, 922, 1068);
  return (
    <>
      <Road view={view} />
      {f < 560 && (
        <>
          {f < 406 && marker(first, "TAG 1")}
          {f < 417 && marker(jan, "19. JAN")}
          {milestoneItem(
            gather(first),
            -158 * collect,
            f,
            objectAt("nacht-feed", 0, -285, 430, -9),
            <>01:42 Uhr · 12 Std.</>,
            false,
            view.zoom * (1 - 0.32 * collect),
            shrink,
          )}
          {milestoneItem(
            gather(jan),
            -129 + 129 * collect,
            f - 45,
            objectAt("lieferbox", 0, -208, 298, -8),
            "-160 €",
            false,
            Math.min(1, view.zoom),
            shrink,
          )}
          {milestoneItem(
            gather(jan),
            129 + 45 * collect,
            f - 77,
            objectAt("abo-karten", 0, -191, 254, 9),
            "-90 €",
            false,
            Math.min(1, view.zoom),
            shrink,
          )}
        </>
      )}
      {ai && (
        <>
          {layer(540, 93, <Brands />, "scale(" + bounce(f - 285) + ")")}
          {f > 395 && f < 558 && (
            <svg
              width={1080}
              height={1080}
              style={{ position: "absolute", inset: 0 }}
            >
              {[-1, 0, 1].map((i) => (
                <path
                  key={i}
                  d={
                    "M" +
                    (540 + i * 176) +
                    " 174 Q" +
                    (540 + i * 370) +
                    " 303 " +
                    ninety.x +
                    " " +
                    ninety.y
                  }
                  fill="none"
                  stroke="#fff"
                  strokeWidth={5}
                  strokeDasharray="26 111"
                  strokeDashoffset={-f * 6}
                  style={{ filter: "drop-shadow(0 0 8px #38BDF8)" }}
                />
              ))}
            </svg>
          )}
        </>
      )}
      {f >= 554 && f < 902 && (
        <>
          {marker(ninety, "90 TAGE")}
          {milestoneItem(
            ninety,
            -207,
            f - 558,
            <>
              {objectAt("hantel", 0, -352, 384, -14)}
              {objectAt("laufschuh", 2, -176, 356, 6)}
            </>,
            "3× 30 Min. Sport ✓",
            true,
            1.02 + 0.1 * travel(f, 580, 815),
            finish,
          )}
          {milestoneItem(
            ninety,
            206,
            f - 564,
            objectAt("stoppuhr", 0, -259, 375, 7),
            "+5 Std. Freizeit ✓",
            true,
            1 + 0.1 * travel(f, 593, 815),
            finish,
          )}
        </>
      )}
      {flash > 0 &&
        layer(ninety.x, ninety.y - 160, "", "", {
          width: 1400,
          height: 1350,
          background:
            "radial-gradient(white 10%,#fff5cd 22%,#ffc44088 36%,transparent 62%)",
          opacity: flash,
        })}
      {f >= 816 && (
        <>
          {layer(
            goal.x,
            Math.max(goal.y + 97, view.scan.y + 82),
            "ZIEL 2027",
            "scale(" + bounce(f - 901) + ")",
            {
              ...centre,
              ...lit(gold),
              fontSize: 68,
              letterSpacing: 1,
              background: "#140f07ea",
              borderRadius: 20,
              padding: "5px 25px",
            },
          )}
          {milestoneItem(
            goal,
            0,
            f - 920,
            objectAt("euro-scheine", 0, -244, 413, 3),
            "+250 € gespart ✓",
            true,
            0.78 + 0.34 * travel(f, 920, 1245),
          )}
          {[0, 1].map((i) => (
            <div key={i}>
              {layer(
                278 + i * 524,
                114,
                <>
                  <div
                    style={{
                      fontSize: i ? 74 : 78,
                      lineHeight: 1.2,
                      letterSpacing: -4,
                    }}
                  >
                    {i
                      ? "+" + Math.round(250 * money) + ",00 €"
                      : "+" + Math.round(5 * travel(f, 834, 984)) + " Std."}
                  </div>
                  <div style={{ fontSize: 35, marginTop: 8 }}>
                    {i ? "/ Monat" : "Freizeit / Woche"}
                  </div>
                </>,
                "scale(" + bounce(f - 818 - i * 12) + ")",
                {
                  ...centre,
                  ...valuePill(true),
                  width: 480,
                  padding: "12px 0 15px",
                },
              )}
            </div>
          ))}
        </>
      )}
    </>
  );
}

function IntroTimeline() {
  return (
    <>
      <Road />
      <svg width="1080" height="420" style={{ position: "absolute", top: 0 }}>
        {[0, 1, 2].map((i) => {
          const dest = 192 + 348 * i;
          const d = "M" + dest + " 285 Q" + dest + " 390 540 415";
          return (
            <g
              key={i}
              fill="none"
              style={{ filter: "drop-shadow(0 0 8px #ffaf16)" }}
            >
              <path d={d} stroke="#e9b64d" strokeWidth={3} />
              <path
                d={d}
                stroke="#FFFFFF"
                style={{ filter: "drop-shadow(0 0 10px #38BDF8)" }}
                strokeWidth={6}
                strokeDasharray="28 93"
                strokeDashoffset={0}
              />
            </g>
          );
        })}
      </svg>

      {objectAt("nacht-feed", 126, 238, 176, -14)}
      {objectAt("lieferbox", 251, 254, 192, 6)}
      {objectAt("hantel", 875, 199, 240, -16)}
      {objectAt("euro-scheine", 890, 269, 219, 8)}
      {layer(540, 245, <Brands hero />)}
      {[-1, 1].map((side) => (
        <div key={side}>
          {layer(
            540 + side * 329,
            383,
            side < 0 ? "-250 € & 12 Std." : "+250 € & +5 Std.",
            "",
            {
              ...centre,
              ...valuePill(side > 0),
              padding: "11px 22px",
              fontSize: 40,
              letterSpacing: -1.6,
            },
          )}
        </div>
      ))}
    </>
  );
}
