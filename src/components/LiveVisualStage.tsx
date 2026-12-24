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
import {
  Eye,
  ListChecks,
  Sparkles,
  Camera,
  Mic,
  X,
  Crosshair,
  AudioLines,
  BatteryFull,
  Wifi,
} from "lucide-react";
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
            CircleAlert,
            Sparkles,
            Eye,
            ListChecks,
            CircleAlert,
            CircleCheck,
          ][i];
          return (
            <div key={title}>
              {layer(
                hero ? 540 + (i - 1) * 339 : 300 + (i % 2) * 480,
                hero
                  ? 830 + Math.abs(i - 1) * 42
                  : 500 + Math.floor(i / 2) * 310,
                <>
                  {brand ? (
                    logo(brand, hero ? 115 : 78)
                  ) : (
                    <Icon color={gold} size={hero ? 108 : 74} />
                  )}
                  <div style={{ fontSize: hero ? 36 : 38, margin: "14px 0" }}>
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
import { starts, captions } from "../timing";
function Washer({ w, t, ok = false }: { w: number; t: number; ok?: boolean }) {
  return (
    <svg
      width={w}
      height={w * 1.14}
      viewBox="0 0 500 570"
      style={{ display: "block", filter: "drop-shadow(0 16px 16px #0009)" }}
    >
      <defs>
        {[
          ["steel", "#939fa8", "#fff", "#d6dbe0", "#f8fbff", "#8d969e"],
          ["rim", "#424957", "#f9fbff", "#68727e", "#242731", "#d9e3ed"],
          ["glass", "#456177", "#152333", "#040910", "#365773"],
        ].map(([id, ...colors]) => (
          <linearGradient
            key={id}
            id={id}
            x2={id === "steel" ? 1 : 0.6}
            y2={id === "steel" ? 0 : 1}
          >
            {colors.map((c, i) => (
              <stop key={i} offset={i / (colors.length - 1)} stopColor={c} />
            ))}
          </linearGradient>
        ))}
      </defs>
      <rect x="28" y="530" width="444" height="38" rx="9" fill="#303036" />
      <rect
        x="4"
        y="4"
        width="492"
        height="550"
        rx="15"
        fill="url(#steel)"
        stroke="white"
        strokeWidth="3"
      />
      <path
        d="M5 108H495M5 466H495M8 18H492"
        stroke="#525861"
        strokeWidth="3"
      />
      <rect
        x="22"
        y="31"
        width="148"
        height="60"
        rx="5"
        fill="#ffffff55"
        stroke="#636971"
      />
      <rect x="41" y="62" width="110" height="13" rx="6" fill="url(#rim)" />
      <circle
        cx="238"
        cy="61"
        r="44"
        fill="none"
        stroke="#343942"
        strokeWidth="5"
        strokeDasharray="2 9"
      />
      <circle cx="238" cy="61" r="35" fill="url(#rim)" />
      <circle cx="238" cy="61" r="29" fill="url(#steel)" />
      <path d="M238 33v14" stroke="#222" strokeWidth="5" />
      <rect x="304" y="23" width="174" height="75" rx="8" fill="#11151b" />
      <text
        x="390"
        y="81"
        fontSize="57"
        fontFamily="monospace"
        textAnchor="middle"
        fill={ok ? green : "#ff3939"}
        style={{
          filter: "drop-shadow(0 0 7px currentColor)",
          color: ok ? green : "red",
          opacity: ok || !t ? 1 : 0.8 + 0.2 * Math.cos(t * 0.35),
        }}
      >
        {ok ? "✓ OK" : "E18"}
      </text>
      {[172, 163, 148, 136, 124].map((r, i) => (
        <circle
          key={r}
          cx="250"
          cy="287"
          r={r}
          fill={
            ["#414752", "url(#rim)", "#10151c", "url(#rim)", "url(#glass)"][i]
          }
        />
      ))}
      <path
        d="M140 315Q222 258 285 329T360 307Q330 417 224 394Q162 383 140 315"
        fill="#91b2cb"
        opacity=".32"
      />
      <path
        d="M151 283A100 100 0 0 1 270 189"
        stroke="#fff"
        opacity=".36"
        strokeWidth="17"
        strokeLinecap="round"
        fill="none"
      />
      <rect
        x="375"
        y="478"
        width="98"
        height="64"
        rx="15"
        fill="url(#steel)"
        stroke="#626770"
        strokeWidth="3"
      />
      <path
        d="M405 487h38M32 521h155M32 511h155M32 501h155"
        stroke="#606772"
        strokeWidth="5"
      />
    </svg>
  );
}
function Hook({ f }: { f: number }) {
  const intro = !f;
  return (
    <>
      {[-1, 1].map((n) => (
        <div
          key={n}
          style={{
            position: "absolute",
            top: intro ? 445 : 250,
            left: 540 + n * 290 - 240,
            width: 480,
            height: 800,
            transformOrigin: "top",
            transform: "rotate(" + n * 22 + "deg)",
            background: "linear-gradient(#fff6c9aa,#ffb52400)",
            clipPath: "polygon(46% 0,54% 0,100% 100%,0 100%)",
            filter: "blur(15px)",
          }}
        />
      ))}
      {intro &&
        layer(
          540,
          335,
          <>
            {data.headline.replaceAll("*", "")}
            <div style={{ color: gold }}>
              {data.subHeadline.replaceAll("*", "")}
            </div>
          </>,
          "",
          {
            fontSize: 54,
            textAlign: "center",
            letterSpacing: -2,
            lineHeight: 1.28,
          },
        )}
      {layer(540, intro ? 1190 : 1220, "", "", {
        width: 1020,
        height: 155,
        background: "radial-gradient(ellipse,#ffc44499,transparent 70%)",
      })}
      {layer(
        540 + (f && f < 46 ? Math.sin(f * 2) * 13 : 0),
        intro ? 841 : 804,
        <Washer w={intro ? 568 : 680} t={f} />,
      )}
      {intro ? (
        layer(
          540,
          840,
          <svg
            width="696"
            height="754"
            fill="none"
            stroke={gold}
            strokeWidth="12"
            strokeLinecap="round"
            style={{ filter: "drop-shadow(0 0 10px #fa0)" }}
          >
            <path d="M134 10H46Q10 10 10 46V134M562 10H650Q686 10 686 46V134M10 620V708Q10 744 46 744H134M562 744H650Q686 744 686 708V620" />
            <path d="M318 377h60M348 347v60" strokeWidth="5" />
          </svg>,
        )
      ) : (
        <>
          {layer(
            333,
            391,
            "120 € Einsatz",
            "rotate(-9deg) scale(" + enter(f * 2) * pulse(f) + ")",
            {
              fontSize: 66,
              background: "#d42126",
              padding: "18px 38px",
              borderRadius: 24,
              border: "5px solid #ff9486",
              boxShadow: "0 10px 24px #0008",
            },
          )}
          {f >= 46 &&
            layer(
              540,
              836,
              "STOPP!",
              "rotate(-14deg) scale(" + (1 + 0.55 * (1 - p(f - 46, 8))) + ")",
              {
                fontSize: 155,
                color: "#ff3939",
                border: "15px double",
                padding: "0 36px 14px",
                borderRadius: 22,
                background: "#180607e6",
                letterSpacing: 4,
              },
            )}
        </>
      )}
    </>
  );
}
function Phone({ s, t }: { s: number; t: number }) {
  const scan = s === 4,
    chat = s === 2 && t < 165;
  const round: CSSProperties = {
    width: 98,
    height: 98,
    display: "grid",
    placeItems: "center",
    borderRadius: 60,
    background: "#33343a",
  };
  return layer(
    540,
    780,
    <>
      {layer(
        280,
        43,
        <>
          <span>9:41</span>
          <div
            style={{
              width: 155,
              height: 40,
              background: "black",
              borderRadius: 36,
              marginLeft: 25,
            }}
          />
          <span>
            <Wifi /> <BatteryFull />
          </span>
        </>,
        "",
        {
          display: "flex",
          width: 462,
          justifyContent: "space-between",
          fontSize: 24,
        },
      )}
      {layer(
        280,
        126,
        scan ? "Live-Kamera" : chat ? "Neuer Chat" : "Sprachchat",
        "",
        { fontSize: 43 },
      )}
      {layer(280, 189, "Fiktives Beispiel", "", {
        fontSize: 26,
        color: "#cfbfa3",
      })}
      {chat ? (
        <>
          {layer(280, 436, "Was bedeutet dieser Fehlercode?", "", {
            width: 455,
            fontSize: 43,
          })}
          {layer(
            280,
            650,
            "E18  70043  00986  41273".slice(0, Math.floor(t / 4)) + "|",
            "",
            { fontSize: 34, ...panel, width: 500, padding: "30px 0" },
          )}
          {t > 92 &&
            layer(
              280,
              650,
              <X size={370} strokeWidth={4} color={red} />,
              "scale(" + enter((t - 92) * 2) + ")",
            )}
        </>
      ) : scan ? (
        <>
          {layer(280, 486, <Washer w={420} t={t} />)}
          {layer(280, 246 + 470 * p(t, 114), "", "", {
            width: 470,
            height: 5,
            background: gold,
            boxShadow: "0 0 18px 5px orange",
          })}
          {layer(
            280 + 146 * p(t, 105),
            480 + 194 * p(t, 105),
            <Crosshair
              size={122}
              color={gold}
              style={{ filter: "drop-shadow(0 2px 3px black)" }}
            />,
          )}
          {layer(280, 777, "Ziel erfasst: Flusensieb", "", {
            fontSize: 32,
            color: gold,
            opacity: p(t - 100),
          })}
          {layer(
            280,
            864,
            <>
              <AudioLines color={gold} size={38} /> Wasserpumpe blockiert
            </>,
            "scale(" + enter((t - 112) * 1.6) + ")",
            { ...panel, fontSize: 31, display: "flex", gap: 12, padding: 19 },
          )}
        </>
      ) : (
        <>
          {layer(
            280,
            467,
            repeat(35, (i) => (
              <div
                style={{
                  width: 9,
                  borderRadius: 8,
                  height:
                    16 +
                    Math.sin((i * Math.PI) / 34) *
                      (120 + 102 * Math.sin(i * 0.68 + t * 0.17)),
                  background: "linear-gradient(#fff4cc,#efa224)",
                }}
              />
            )),
            "",
            {
              display: "flex",
              gap: 4,
              alignItems: "center",
              filter: "drop-shadow(0 0 13px #fa06)",
            },
          )}
          {layer(
            280,
            661,
            t >= 155 && s === 3 ? "Kamera aktiv" : "Ich höre zu …",
            "",
            { fontSize: 36 },
          )}
        </>
      )}
      {!scan &&
        [Camera, Mic, X].map((Icon, i) => (
          <div key={i}>
            {layer(
              126 + i * 154,
              838,
              <Icon size={49} color={i ? "white" : "#181208"} />,
              "",
              {
                ...round,
                ...(!i
                  ? {
                      background: gold,
                      boxShadow:
                        "0 0 44px #ffb600,0 0 0 " +
                        (9 + 6 * Math.sin(t * 0.15)) +
                        "px #ffcb5c55",
                    }
                  : {}),
              },
            )}
          </div>
        ))}
      {s === 3 &&
        layer(
          169 + 250 * (1 - enter((t - 100) * 0.7)),
          888 + 40 * (1 - enter(t - 100)),
          <MousePointer2 size={100} fill="white" stroke="black" />,
          "scale(" + (1 - 0.2 * Math.sin(Math.PI * p(t - 132))) + ")",
          { opacity: 1 - p(t - 170) },
        )}
      {s === 2 && t > 145 && t < 190 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle,#ffc448 48%,transparent 50%)",
            backgroundSize: "28px 28px",
            transform: "translateX(" + (165 - t) * 6 + "%)",
          }}
        />
      )}
      {layer(280, 969, "", "", {
        width: 176,
        height: 7,
        borderRadius: 9,
        background: "white",
      })}
    </>,
    "",
    {
      width: 560,
      height: 996,
      background: "radial-gradient(ellipse at center,#383126,#141417 67%)",
      borderRadius: 72,
      overflow: "hidden",
      boxShadow:
        "0 0 0 9px black,0 0 0 14px #b5ab99,0 0 0 17px #564731,0 0 70px #ffab0022",
    },
  );
}
function Finish({ t }: { t: number }) {
  const ok = t >= 104;
  return (
    <>
      {layer(540, 347, "Sicher in 3 Schritten", "", {
        fontSize: 67,
        color: gold,
      })}
      {["Stecker ziehen", "Restwasser ablassen", "Sieb reinigen"].map(
        (v, i) => (
          <div key={v}>
            {layer(
              267,
              575 + i * 204,
              <>
                <CircleCheck
                  size={58}
                  color={green}
                  style={{
                    flexShrink: 0,
                    transform: "scale(" + enter((t - 8 - i * 32) * 2) + ")",
                  }}
                />
                {i + 1}. {v}
              </>,
              "",
              {
                width: 433,
                display: "flex",
                gap: 20,
                alignItems: "center",
                fontSize: 43,
              },
            )}
          </div>
        ),
      )}
      {layer(784, 767, <Washer w={465} t={t} ok={ok} />)}
      {layer(
        540,
        1170,
        ok ? "0 € Kosten" : "120 € Einsatz",
        "scale(" + pulse(t - 104) + ")",
        {
          ...panel,
          color: ok ? green : red,
          borderColor: ok ? green : red,
          fontSize: 68,
          padding: "15px 65px",
        },
      )}
    </>
  );
}
function Outro({ t }: { t: number }) {
  return (
    <>
      {layer(540, 283, mark(data.outroTitle), "", { fontSize: 55 })}
      <Cards hero={false} t={t} />
      {layer(
        328,
        1450,
        <>
          <div style={{ fontSize: 26, color: gold }}>Kommentar hinzufügen</div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 10,
            }}
          >
            {"KAMERA".slice(0, Math.max(0, Math.floor((t - 22) / 6)))}|
            <Send color={gold} size={46} />
          </div>
        </>,
        "",
        { ...panel, textAlign: "left", width: 557, padding: 28, fontSize: 46 },
      )}
      {layer(
        328,
        1670,
        <>
          <div style={{ fontSize: 25, color: gold, marginBottom: 10 }}>
            DM　@updaite_ki
          </div>
          Hier ist deine kostenlose PDF-Anleitung!
        </>,
        "scale(" + enter(t - 63) + ")",
        { ...panel, width: 557, textAlign: "left", fontSize: 36, padding: 28 },
      )}
    </>
  );
}
export function LiveVisualStage({ frame: f }: { frame: number }) {
  const s = starts.filter((a) => a <= f).length - 1,
    t = f - (starts[s] ?? 0);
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
      <div
        style={{
          position: "absolute",
          inset: "240px 0 600px",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", top: -240 }}>
          {s <= 1 ? (
            <Hook f={f} />
          ) : s <= 4 ? (
            <Phone s={s} t={s === 2 ? t * 1.65 : t} />
          ) : s === 5 ? (
            <Finish t={t} />
          ) : null}
        </div>
      </div>
      {!f ? (
        layer(
          540,
          1574,
          <Img
            src={staticFile("avatar.png")}
            style={{ width: 775, maskImage }}
          />,
        )
      ) : s === 6 ? (
        <Outro t={t} />
      ) : (
        <>
          {layer(
            341,
            1600,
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
                        "scale(" + pulse(t - [0, 83, 24, 59, 65, 17][s]) + ")",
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
