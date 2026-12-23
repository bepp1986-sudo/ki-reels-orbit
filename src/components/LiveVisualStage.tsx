import "@fontsource/playfair-display/800.css";
import type { CSSProperties, ReactNode } from "react";
import { Img, staticFile } from "remotion";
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
import { Loop, Sequence, OffthreadVideo } from "remotion";
import {
  Zap,
  ShieldCheck,
  SlidersHorizontal,
  CircleAlert,
  CircleCheck,
  Copy,
  MousePointer2,
  Send,
  Check,
  ArrowUp,
} from "lucide-react";
import data from "../data/episode.json";
import { starts, captions, counterStart } from "../timing";
const maskImage = "linear-gradient(to bottom, black 78%, transparent 100%)";
const panel = {
  ...box,
  background: "linear-gradient(145deg,#322919,#100e0b 66%)",
  textAlign: "center",
} as const;
const red = "#ff6558",
  green = "#64e3af";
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
function logo(brand: string, size = 92) {
  return (
    <Img
      src={staticFile("brands/" + brand + ".svg")}
      style={{ width: size, height: size }}
    />
  );
}
function Cards({ hero, t }: { hero: boolean; t: number }) {
  return (
    <>
      {data.cards
        .slice(0, hero ? 3 : 6)
        .map(({ title, description, brand }, i) => {
          const Icon = [
            Zap,
            Check,
            ShieldCheck,
            SlidersHorizontal,
            CircleAlert,
            CircleCheck,
          ][i];
          return (
            <div key={title}>
              {layer(
                hero ? 540 + (i - 1) * 339 : 300 + (i % 2) * 480,
                hero
                  ? 830 + Math.abs(i - 1) * 42
                  : 421 + Math.floor(i / 2) * 310,
                <>
                  {brand ? (
                    logo(brand, hero ? 115 : 78)
                  ) : (
                    <Icon color={gold} size={hero ? 108 : 74} />
                  )}
                  <div style={{ fontSize: hero ? 36 : 40, margin: "14px 0" }}>
                    {title}
                  </div>
                  <div
                    style={{
                      fontSize: hero ? 29 : 31,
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
                  width: hero ? 319 : 453,
                  height: hero ? 375 : 285,
                  padding: "30px 14px",
                  borderColor: brand ? gold : "#b18b40",
                },
              )}
            </div>
          );
        })}
    </>
  );
}
function Intro() {
  return (
    <>
      {layer(540, 379, <>{mark(data.headline)}</>, "", {
        fontFamily: "Playfair Display",
        fontSize: 116,
        lineHeight: 1.04,
        width: 930,
        textAlign: "center",
        fontStyle: "italic",
      })}
      <Cards hero t={0} />
      <Img
        src={staticFile("avatar.png")}
        style={{
          position: "absolute",
          bottom: 0,
          width: 960,
          left: 60,
          maskImage,
        }}
      />
    </>
  );
}
function glove(right: boolean) {
  return (
    <svg
      width="142"
      height="148"
      viewBox="0 0 140 150"
      style={{ transform: right ? "scaleX(-1)" : "none" }}
    >
      <defs>
        <radialGradient id={right ? "ruby" : "jade"} cx=".65" cy=".2" r=".8">
          <stop stopColor={right ? "#ffb998" : "#adffe6"} />
          <stop offset=".37" stopColor={right ? "#ed4934" : "#0fa781"} />
          <stop offset="1" stopColor={right ? "#510907" : "#00352d"} />
        </radialGradient>
      </defs>
      <g
        transform="rotate(32 70 75)"
        stroke="#25170d"
        strokeWidth="4"
        fill={right ? "url(#ruby)" : "url(#jade)"}
      >
        <rect x="32" y="91" width="72" height="51" rx="9" stroke={gold} />
        <path d="M32 98 Q-4 18 55 9 Q128 -1 123 53 Q122 71 105 85 L103 101Z" />
        <path d="M48 91 Q42 47 76 60 Q88 66 77 77 L104 72 Q121 89 101 105 L41 105Z" />
        <path d="M43 121H93" stroke={gold} strokeWidth="8" />
      </g>
    </svg>
  );
}
function Arena({ s, t }: { s: number; t: number }) {
  const duel = s === 4,
    hit = s === 2 ? p(t - 26, 6) : 0;
  const clash = duel ? Math.pow(Math.cos((t * Math.PI) / 48), 12) : 0;
  const rope = (y: number) => (
    <g key={y} stroke="url(#wire)" strokeWidth="8" fill="none">
      <path d={`M60 ${y + 200} L233 ${y} H847 L1020 ${y + 200}`} />
    </g>
  );
  return (
    <>
      <svg width="1080" height="1240" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="wire">
            <stop stopColor="#985e13" />
            <stop offset=".35" stopColor="#fff4b1" />
            <stop offset=".7" stopColor="#f7bb40" />
            <stop offset="1" stopColor="#966016" />
          </linearGradient>
          <linearGradient id="beam" x2="0" y2="1">
            <stop stopColor="#fff6c1" stopOpacity=".56" />
            <stop offset="1" stopColor="#ffc249" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="mat">
            <stop stopColor="#57401a" />
            <stop offset="1" stopColor="#100e0d" />
          </radialGradient>
        </defs>
        {[0, 1].map((i) => (
          <g key={i} transform={i ? "translate(1080 0) scale(-1 1)" : ""}>
            <g transform={`rotate(${6 * Math.sin(t / 40)} 100 255)`}>
              <path
                fill="url(#beam)"
                d="M48 268 L145 226 L840 996 L230 1150Z"
              />
              <rect
                x="36"
                y="221"
                width="118"
                height="41"
                rx="15"
                transform="rotate(-23 95 242)"
                fill="#fff3ba"
                stroke="#dc9731"
                strokeWidth="9"
              />
            </g>
          </g>
        ))}
        <path
          d="M48 1090H1032V1180H48Z"
          fill="#100c08"
          stroke="url(#wire)"
          strokeWidth="6"
        />
        <path
          d="M233 864H847L1032 1100H48Z"
          fill="url(#mat)"
          stroke="url(#wire)"
          strokeWidth="9"
        />
        <g
          transform="translate(540 1007) scale(1 .42)"
          stroke={gold}
          fill="none"
        >
          <circle r="175" strokeWidth="7" />
          <path fill="url(#wire)" d="M30 -154L-93 14H-13L-38 148L98 -19H18Z" />
        </g>
        {[233, 847].map((x) => (
          <rect
            key={x}
            x={x - 19}
            y="588"
            width="38"
            height="284"
            rx="10"
            fill="url(#wire)"
          />
        ))}
        {[620, 696, 772].map(rope)}
        {[60, 1020].map((x) => (
          <rect
            key={x}
            x={x - 26}
            y="780"
            width="52"
            height="330"
            rx="13"
            fill="url(#wire)"
          />
        ))}
        {[870, 930, 990].map((y) => (
          <path
            key={y}
            d={`M60 ${y}H1020`}
            stroke="url(#wire)"
            strokeWidth="6"
          />
        ))}
      </svg>
      {layer(
        540,
        273,
        [
          "KI-DUELL",
          "RUNDE 1 · JA-SAGER-MODUS",
          "RUNDE 2 · KRITIKER-KONTER",
          "",
          "SCHLAGABTAUSCH",
          "RUNDE 3 · ENTSCHEIDUNG",
        ][s],
        "scale(" + (0.88 + 0.12 * enter(t)) + ")",
        { fontSize: 46, letterSpacing: 3, color: gold },
      )}
      {["ChatGPT", "Claude"].map((name, i) => {
        const dir = i ? -1 : 1,
          color = i ? red : green;
        const health =
          s === 5
            ? 75 - 20 * dir * (1 - p(t, 49))
            : duel
              ? 70 + dir * 14 * Math.sin(t / 15)
              : i
                ? 90
                : 90 - 45 * hit;
        return (
          <div key={name}>
            {layer(
              i ? 784 : 296,
              409,
              <>
                {name}
                <div
                  style={{
                    marginTop: 16,
                    height: 19,
                    borderRadius: 12,
                    background: "#514331",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: health + "%",
                      height: "100%",
                      background: color,
                      float: i ? "right" : "left",
                    }}
                  />
                </div>
              </>,
              "",
              { ...panel, width: 420, fontSize: 56, padding: "18px 30px 27px" },
            )}
            {layer(
              (i ? 815 : 265) - (i ? 0 : 115 * hit),
              683,
              logo(i ? "claude" : "openai", 125),
              "rotate(" + -dir * 6 + "deg)",
              { ...panel, padding: 34, lineHeight: 0 },
            )}
            {layer(
              (i ? 815 : 265) -
                (i ? 0 : 115 * hit) +
                dir *
                  (190 +
                    clash * 20 +
                    10 * Math.sin(t / 5) +
                    (i ? 100 * Math.sin(hit * Math.PI) : 0)),
              710,
              glove(!!i),
            )}
          </div>
        );
      })}
      {!s &&
        layer(
          540,
          904,
          <>
            <Zap size={244} fill={gold} color={gold} />
            {layer(122, 111, "VS", "", {
              fontSize: 136,
              fontStyle: "italic",
              color: "white",
              WebkitTextStroke: "5px #271604",
            })}
          </>,
          "scale(" + enter(t + 1) * pulse(t - 10) + ")",
          { filter: "drop-shadow(0 0 26px #e99222)" },
        )}
      {(s === 1 || s === 2) &&
        ["Super Idee!", "Alles top!"].map((v, i) => (
          <div key={v}>
            {layer(
              410 + 255 * i - 300 * (1 - enter(s === 2 ? 40 : t - 14 - 36 * i)),
              852 + i * 52,
              v,
              `rotate(${i ? 7 : -8}deg) scale(${enter(s === 2 ? 40 : t - 14 - 36 * i)})`,
              {
                ...box,
                background: green,
                color: "#063523",
                fontSize: 44,
                padding: "25px 42px",
              },
            )}
          </div>
        ))}
      {s === 2 &&
        hit > 0 &&
        layer(540, 890, "DENKFEHLER!", `rotate(-9deg) scale(${2 - hit})`, {
          background: "#220907ea",
          border: "10px double",
          color: red,
          padding: "4px 26px",
          fontSize: 78,
          opacity: hit,
        })}
      {duel &&
        ["PRO", "CONTRA"].map((label, i) => (
          <div key={label}>
            {layer(
              540 + (i ? 1 : -1) * (150 + 150 * (1 - clash)),
              877,
              label,
              "rotate(" + (i ? 5 : -5) + "deg)",
              {
                ...box,
                width: 300,
                textAlign: "center",
                color: ink,
                fontSize: 51,
                background: i ? red : green,
                padding: 19,
              },
            )}
          </div>
        ))}
      {duel &&
        layer(
          540,
          877,
          <Zap size={130} color={gold} fill={gold} />,
          "scale(" + clash + ")",
        )}
      {s === 5 &&
        layer(
          540,
          866,
          "✓ Klare Entscheidung",
          "scale(" + enter(t - 30) * pulse(t - 49) + ")",
          {
            ...box,
            padding: "34px 46px",
            background: metal,
            color: ink,
            fontSize: 56,
          },
        )}
    </>
  );
}
function Demo({ t, risk }: { t: number; risk: boolean }) {
  const answer =
    "Fordere 15 % mehr Gehalt. Nenne deinen Umsatzrekord und setze eine Frist.";
  const paste = t >= 158;
  const command = "Greif jeden Punkt gnadenlos an.";
  const windowStyle = {
    ...panel,
    textAlign: "left",
    width: 935,
    padding: 34,
    fontSize: 36,
    lineHeight: 1.35,
    background: "#232323",
    borderColor: "#57534c",
  } as const;
  const header = (brand: string, name: string) => (
    <div
      style={{
        display: "flex",
        gap: 20,
        alignItems: "center",
        fontSize: 43,
        marginBottom: 26,
      }}
    >
      {logo(brand, 55)}
      {name}
    </div>
  );
  return (
    <>
      {!risk && layer(540, 277, "Gehaltsverhandlung", "", { fontSize: 67 })}
      {layer(
        540,
        risk ? 818 : 370,
        "Fiktives Beispiel" + (risk ? " · Gehaltsverhandlung" : ""),
        "",
        { color: gold, fontSize: 34 },
      )}
      {!risk &&
        layer(
          540,
          652,
          <>
            {header("openai", "ChatGPT")}
            <div
              style={{
                background: "#393939",
                borderRadius: 32,
                padding: 18,
                margin: "0 0 22px auto",
                width: "fit-content",
              }}
            >
              Wie verhandle ich mein Gehalt?
            </div>
            <span style={{ background: t > 40 && t < 85 ? "#285687" : "" }}>
              {answer}
            </span>
            <div
              style={{
                fontSize: 28,
                color: t >= 84 ? green : "#ccc",
                marginTop: 18,
              }}
            >
              {t >= 84 ? <Check /> : <Copy />}{" "}
              {t >= 84 ? "Kopiert" : "Kopieren"}
            </div>
          </>,
          "",
          windowStyle,
        )}
      {layer(
        540,
        risk ? 1093 : 1110,
        <>
          {header("claude", "Claude")}
          {risk ? (
            <>
              <div>{command}</div>
              {[
                "15 % ohne Marktvergleich",
                "Umsatz ist eine Teamleistung",
                "Frist erzeugt unnötigen Druck",
              ].map((v, i) => (
                <div
                  key={v}
                  style={{
                    padding: 12,
                    marginTop: 10,
                    background: "#562723",
                    borderLeft: "7px solid " + red,
                    opacity: p(t - i * 13, 10),
                  }}
                >
                  ×　{v}
                </div>
              ))}
            </>
          ) : (
            <div
              style={{
                height: 228,
                background: "#34332f",
                borderRadius: 24,
                padding: 22,
                fontSize: 32,
                color: paste ? "white" : "#bbb",
              }}
            >
              {paste ? (
                <>
                  <b style={{ color: gold }}>
                    {command.slice(
                      0,
                      Math.floor(p(t - 160, 48) * command.length),
                    )}
                  </b>
                  <br />
                  {answer}
                </>
              ) : (
                "Antwort hier einfügen …"
              )}
              <div style={{ textAlign: "right" }}>
                <ArrowUp
                  size={40}
                  style={{ background: "#bb6741", borderRadius: 12 }}
                />
              </div>
            </div>
          )}
        </>,
        "",
        { ...windowStyle, background: "#262521" },
      )}
      {!risk &&
        layer(
          700 -
            430 * enter(t - 56) +
            50 * p(t - 104, 45) +
            630 * p(t - 209, 26),
          663 +
            144 * enter(t - 56) +
            300 * p(t - 104, 45) +
            90 * p(t - 209, 26),
          <MousePointer2 size={72} fill="white" color="#111" />,
          "scale(" + pulse(t - 80) * pulse(t - 154) + ")",
        )}
    </>
  );
}
function Outro({ t }: { t: number }) {
  return (
    <>
      <Cards hero={false} t={t} />
      {layer(
        327,
        1395,
        <>
          <div style={{ fontSize: 30, color: "#cbc6ba" }}>
            Kommentar hinzufügen …
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 20,
            }}
          >
            {"DUELL".slice(0, Math.floor(p(t - 18, 32) * 5))}
            <Send size={52} color={gold} />
          </div>
        </>,
        "",
        { ...panel, width: 568, textAlign: "left", padding: 30, fontSize: 52 },
      )}
      {layer(
        327,
        1625,
        <>
          <div style={{ color: gold, fontSize: 30, marginBottom: 10 }}>
            DM　@updaite_ki
          </div>
          Hier sind beide Arena-Prompts als PDF!
        </>,
        "scale(" + enter(t - 60) * pulse(t - 65) + ")",
        { ...panel, width: 568, textAlign: "left", padding: 30, fontSize: 38 },
      )}
    </>
  );
}
export function LiveVisualStage({ frame: f }: { frame: number }) {
  const s = starts.filter((a) => a <= f).length - 1,
    t = f - (starts[s] ?? 0);
  const line = <div style={{ background: gold, width: 265, height: 2 }} />;
  return (
    <>
      {layer(
        540,
        91,
        <>
          {line}
          {data.tag}
          {line}
        </>,
        "",
        {
          display: "flex",
          alignItems: "center",
          gap: 38,
          color: gold,
          letterSpacing: 12,
          fontSize: 39,
        },
      )}
      {layer(887, 163, "@updaite_ki", "", { fontSize: 31, color: gold })}
      {!f ? (
        <Intro />
      ) : s === 6 ? (
        <Outro t={t} />
      ) : (
        <>
          {s !== 3 && (
            <div
              style={{
                transform: s === 4 ? "translateY(60px) scale(.61)" : "none",
                transformOrigin: "540px 0",
              }}
            >
              <Arena
                s={s === 2 && f < counterStart ? 1 : s}
                t={
                  s === 2
                    ? f < counterStart
                      ? f - starts[1]
                      : f - counterStart
                    : t
                }
              />
            </div>
          )}
          {(s === 3 || s === 4) && (
            <Demo
              t={s === 3 ? Math.max(0, (t - 209) * 2.65) : t}
              risk={s === 4}
            />
          )}
          {layer(
            341,
            1540,
            captions[s]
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
                        "scale(" + pulse(t - [0, 30, 74, 124, 77, 34][s]) + ")",
                    }}
                  >
                    {v}
                  </span>
                ) : (
                  v
                ),
              ),
            "",
            { width: 592, fontSize: 56, lineHeight: 1.32, letterSpacing: -1 },
          )}
        </>
      )}
      <Sequence from={1}>
        <Loop durationInFrames={129}>
          <OffthreadVideo
            src={staticFile("avatar-talk.mp4")}
            trimBefore={5}
            muted
            style={{
              position: "absolute",
              right: -38,
              bottom: 40,
              width: 510,
              mixBlendMode: "screen",
              maskImage,
            }}
          />
        </Loop>
      </Sequence>
    </>
  );
}
