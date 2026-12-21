import "@fontsource/playfair-display/800.css";
import type { CSSProperties, ReactNode } from "react";
import { Img, staticFile } from "remotion";
import {
  Lamp,
  Camera,
  Gift,
  PenLine,
  PiggyBank,
  Image,
  Palette,
  Check,
  Wallet,
  MousePointer2,
  Sparkles,
  Tag,
  Cake,
  Flower2,
  ArrowLeftRight,
  Heart,
  ReceiptText,
} from "lucide-react";
import cues from "../data/cues.json";
export const starts = cues.map((c) => Number(c[0]));
export const outroStart = starts[8];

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
function icon(symbol: string, size: number) {
  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: "Noto Color Emoji",
        fontSize: size,
        lineHeight: 1,
        filter: "drop-shadow(0 10px 9px #0004)",
      }}
    >
      {symbol}
    </span>
  );
}
export function Logo({ i, size }: { i: number; size: number }) {
  const Mark = [Image, Camera, Palette, Gift, PenLine, PiggyBank][i];
  return i === 0 || i === 2 ? (
    <Img
      width={size}
      height={size}
      src={staticFile("brands/" + (i ? "canva" : "pixlr") + ".svg")}
    />
  ) : (
    <Mark size={size} color={gold} strokeWidth={1.7} />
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
const names = ["Bildbearbeitung", "Gestaltung", "Schreibhilfe"];
const marks = [Image, Palette, PenLine];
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
function deposit(t: number, y: number) {
  return repeat(5, (i) => {
    const a = p(t - i * 10, 32);
    return a > 0 && a < 1
      ? coin(
          540 + (i % 2 ? 1 : -1) * 330 * (1 - a),
          y - 290 + 290 * a * a,
          t + i,
        )
      : null;
  });
}
function stamp(t: number, x: number, y: number) {
  return t < 0
    ? null
    : layer(x, y, "0 €", "rotate(-10deg) " + scale(1 + 0.85 * (1 - p(t, 9))), {
        fontSize: 108,
        color: gold,
        background: "#291c09",
        border: "12px double " + gold,
        borderRadius: 30,
        padding: "0 44px 12px",
        boxShadow: "0 12px 34px #0007",
      });
}
function strike(t: number) {
  return (
    <div
      style={{
        position: "absolute",
        top: "48%",
        left: "-4%",
        width: "108%",
        height: 12,
        borderRadius: 10,
        background: "#ff5149",
        boxShadow: "0 2px 4px #400",
        transform: "rotate(-9deg) scaleX(" + p(t, 10) + ")",
      }}
    />
  );
}
export function IntroFX({ f }: { f: number }) {
  return (
    <div style={{ opacity: Math.min(p(f, 18), p(150 - f, 20)) }}>
      {rain(f)}
      {repeat(3, (i) =>
        layer(
          i === 1 ? 955 : 125,
          645 + i * 260,
          <>
            <Tag size={88} fill="#b12824" color="#ff8676" />
            {strike(f - 32 - i * 26)}
          </>,
          "rotate(-12deg)",
        ),
      )}
    </div>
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
          "radial-gradient(#5fbdff 22%,transparent 24%) 0 0/40px 40px,#0852b8",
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
function phone(t: number) {
  return (
    <>
      {layer(
        540,
        824,
        <>
          <div
            style={{
              margin: "26px auto 58px",
              width: 164,
              height: 34,
              borderRadius: 30,
              background: "#080808",
            }}
          />
          {names.map((name, i) => {
            const Mark = marks[i];
            return (
              <div
                key={name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  margin: "26px auto",
                  ...paper,
                  width: 502,
                  fontSize: 37,
                  transform: scale(enter(t + 10 - i * 9)),
                }}
              >
                <Mark size={52} />
                {name}
                <ReceiptText size={42} style={{ marginLeft: "auto" }} />
              </div>
            );
          })}
        </>,
        "",
        {
          ...box,
          width: 644,
          height: 959,
          border: "12px solid #c8b188",
          borderRadius: 90,
          background: "linear-gradient(150deg,#382f23,#16120d 70%)",
        },
      )}
      {stamp(t - 42, 355, 1055)}
      {deposit(t - 42, 1190)}
      {layer(
        588,
        1214,
        <Wallet color={gold} fill="#753719" size={234} strokeWidth={1.4} />,
      )}
    </>
  );
}
function pixlr(t: number) {
  const split =
    1 - p(t - 54, 60) + 0.52 * p(t - 130, 24) - 0.52 * p(t - 166, 28);
  return (
    <>
      {layer(
        540,
        811,
        <>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(#8b9189 60%,#ad7653 60%)",
              clipPath: "inset(0 " + (100 - split * 100) + "% 0 0)",
            }}
          >
            {repeat(9, (i) =>
              layer(
                142 + (i % 3) * 285,
                132 + Math.floor(i / 3) * 204,
                icon(
                  ["📚", "🪴", "🧺", "📦", "🧸", "🪑", "🧦", "📰", "📦"][i],
                  210,
                ),
                "rotate(" + (((i * 61) % 46) - 23) + "deg)",
              ),
            )}
          </div>
          {layer(440, 355, icon("👟", 470))}
          {split > 0 &&
            split < 1 &&
            layer(
              880 * split,
              350,
              <ArrowLeftRight
                size={70}
                style={{
                  position: "absolute",
                  top: 310,
                  left: -38,
                  background: gold,
                  borderRadius: 50,
                  padding: 8,
                }}
              />,
              "",
              {
                width: 8,
                height: 700,
                background: gold,
                boxShadow: "0 0 30px orange",
              },
            )}
        </>,
        "",
        { ...paper, padding: 0, overflow: "hidden", width: 880, height: 700 },
      )}
      {layer(
        540,
        1290,
        t < 54
          ? "Hintergrund entfernen"
          : split === 0
            ? "Freigestellt ✓"
            : t < 130
              ? "KI arbeitet …"
              : "Vorher     ↔     Nachher",
        scale(pulse(t - 50)),
        button,
      )}
      {cursor(t - 54, 825, 1320)}
    </>
  );
}
function listings(t: number) {
  return (
    <>
      {repeat(3, (i) => {
        const a = enter(t - 15 - i * 31);
        return layer(
          220 + 320 * i,
          736 + Math.sin(t / 18 + i) * 18,
          <>
            <div
              style={{
                height: 272,
                display: "grid",
                placeItems: "center",
                transform: "translateY(" + -220 * (1 - a) + "px)",
              }}
            >
              {i === 2 ? (
                <Lamp size={200} fill="#e79436" strokeWidth={1.1} />
              ) : (
                icon(["👟", "👜"][i], 201)
              )}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderTop: "2px solid #dbcdb8",
                paddingTop: 22,
              }}
            >
              {["Sneaker", "Tasche", "Lampe"][i]}
              <Heart size={32} />
            </div>
          </>,
          scale(a),
          { ...paper, width: 244, padding: 22, fontSize: 36 },
        );
      })}
      {layer(540, 1110, <>Bildbearbeitungs-Abo{strike(t - 102)}</>, "", panel)}
      {layer(
        540,
        1328,
        <Check size={128} color={gold} strokeWidth={4} />,
        scale(enter(t - 119)),
      )}
      <div style={{ opacity: p(t - 125) * p(215 - t) }}>{rain(t)}</div>
    </>
  );
}
function invitation(t: number, second = false) {
  const Art = second ? Flower2 : Cake;
  const color = second ? "#ffd9a8" : "#551536";
  return (
    <div
      style={{
        ...paper,
        position: "relative",
        width: 410,
        height: 580,
        padding: 18,
        borderRadius: 18,
        background: t < 33 ? "white" : second ? "#154e49" : "#ffba94",
        color,
      }}
    >
      <div
        style={{
          height: "100%",
          border: "2px solid",
          borderRadius: "200px 200px 6px 6px",
          opacity: enter(t - 33),
        }}
      >
        <Art
          size={156}
          strokeWidth={1.3}
          style={{ marginTop: 74, transform: scale(enter(t - 94)) }}
        />
        <div
          style={{
            opacity: enter(t - 57),
            fontFamily: "Playfair Display",
            fontSize: 70,
            lineHeight: 1.04,
            marginTop: 24,
          }}
        >
          {second ? (
            <>
              Alles
              <br />
              Liebe!
            </>
          ) : (
            <>
              Feier
              <br />
              mit mir!
            </>
          )}
        </div>
        <div
          style={{
            fontSize: 24,
            letterSpacing: 3,
            marginTop: 46,
            opacity: enter(t - 84),
          }}
        >
          {second ? "VON HERZEN" : "SAMSTAG · 18 UHR"}
        </div>
        {repeat(8, (i) =>
          layer(
            i % 2 ? 374 : 71,
            70 + Math.floor(i / 2) * 126,
            "✦",
            scale(enter(t - 100 - i * 3)),
            { fontSize: 32 },
          ),
        )}
      </div>
    </div>
  );
}
function design(t: number) {
  const a = p(t - 146, 98);
  return (
    <>
      {layer(
        540,
        862,
        <>
          <div
            style={{
              display: "flex",
              gap: 25,
              alignItems: "center",
              fontSize: 33,
            }}
          >
            <Palette size={48} />{" "}
            {["#ffba94", "#551536", "#154e49"].map((c, i) => (
              <div
                key={c}
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 26,
                  background: c,
                  border: "3px solid white",
                  transform: scale(pulse(t - 24 - i * 9)),
                }}
              />
            ))}{" "}
            Aa{" "}
            <Sparkles
              color={gold}
              size={52}
              style={{
                marginLeft: "auto",
                transform: scale(1 + 0.2 * Math.sin(t / 6)),
              }}
            />
          </div>
        </>,
        "",
        { ...panel, width: 770, height: 890, opacity: 1 - a },
      )}
      {layer(
        540,
        912,
        invitation(t),
        `perspective(1600px) rotateY(${360 * a}deg) rotateZ(${-6 * a}deg) scale(${1.12 + 0.32 * a})`,
      )}
      {cursor(t - 33, 331, 493)}
    </>
  );
}
function free(t: number) {
  const a = p(t - 33, 14);
  return (
    <>
      {repeat(2, (i) =>
        layer(
          i ? 757 : 323,
          755 + 16 * Math.sin(t / 13 + i * 3),
          invitation(200, !!i),
          `rotate(${i ? 9 : -9}deg) scale(${0.92 * enter(t + 17 - i * 15)})`,
        ),
      )}
      {stamp(t - 50, 540, 1010)}
      {layer(
        540,
        1250,
        <>
          <div
            style={{
              position: "absolute",
              left: 9 + a * 325,
              top: 9,
              width: 325,
              height: 96,
              background: metal,
              borderRadius: 60,
            }}
          />
          {["Bezahlen", "Kostenlos"].map((v, i) => (
            <div
              key={v}
              style={{
                position: "relative",
                width: 325,
                color: Math.round(a) === i ? ink : "white",
              }}
            >
              {v}
            </div>
          ))}
        </>,
        "",
        {
          ...panel,
          padding: 9,
          height: 96,
          display: "flex",
          alignItems: "center",
          borderRadius: 90,
        },
      )}
      {layer(540, 1380, "KI-Nutzung begrenzt", "", {
        fontSize: 36,
        color: "#ffdf9a",
      })}
    </>
  );
}
function write(t: number) {
  const slide = enter(t - 195),
    selected = enter(t - 280);
  return (
    <>
      {layer(
        540,
        460,
        <>
          <Sparkles /> Canva Magic Write
        </>,
        scale(enter(t - 65)),
        panel,
      )}
      {repeat(2, (i) => {
        const words = (
          i
            ? "Liebe Mia, auf viele weitere Sonntage mit Kaffee und dir. Alles Liebe!"
            : "Alles Gute, Mia! Ich freue mich schon auf unsere nächste gemeinsame Bergtour."
        ).split(" ");
        return layer(
          i
            ? 1340 - slide * 560 - selected * 240
            : 540 - slide * 240 - selected * 600,
          885,
          <>
            <Heart fill="#d56059" color="#d56059" size={60} />
            <div style={{ marginTop: 25 }}>
              {words
                .slice(
                  0,
                  Math.floor(
                    words.length * p(t - (i ? 205 : 85), i ? 51 : 104),
                  ),
                )
                .join(" ")}
              {t % 28 < 14 && t < 265 ? "|" : ""}
            </div>
          </>,
          scale(1 + i * selected * 0.16),
          {
            ...paper,
            width: 374,
            height: 540,
            textAlign: "left",
            fontFamily: "Playfair Display",
            lineHeight: 1.3,
            opacity: i ? slide : 1 - selected,
          },
        );
      })}
      {layer(
        540,
        1320,
        selected ? "✓ Übernommen" : "Text übernehmen",
        scale(enter(t - 246)),
        button,
      )}
      {cursor(t - 280, 735, 1352)}
    </>
  );
}
function limits(t: number) {
  return (
    <>
      {repeat(3, (i) => {
        const Mark = marks[i];
        return layer(
          227 + 313 * i,
          588,
          <>
            <Mark size={121} strokeWidth={1.5} />
            <div
              style={{
                marginTop: 24,
                transform: scale(enter(t - 30 - i * 10)),
              }}
            >
              <Check size={74} color={gold} strokeWidth={4} />
            </div>
          </>,
          scale(enter(t + 12 - i * 11)),
          { ...panel, width: 167 },
        );
      })}
      {layer(540, 878, "Gratis-Kontingent", "", { fontSize: 44 })}
      {layer(
        540,
        966,
        <div
          style={{
            height: 40,
            borderRadius: 50,
            background: metal,
            width: 100 - 63 * p(t - 49, 65) + "%",
          }}
        />,
        "",
        { ...panel, width: 806, padding: 10 },
      )}
      {deposit(t - 94, 1224)}
      {layer(
        540,
        1320,
        <PiggyBank
          size={274}
          color="#ffaf99"
          fill="#ad514a"
          strokeWidth={1.4}
        />,
        scale(enter(t - 61) * pulse((t - 120) % 20)),
      )}
    </>
  );
}
function vote(t: number) {
  return (
    <>
      {repeat(3, (i) => {
        const Mark = marks[i];
        return layer(
          540,
          567 + i * 245,
          <>
            <span style={{ color: gold }}>0{i + 1}</span>
            <Mark size={74} color={gold} />
            {names[i]}
          </>,
          scale(enter(t + 17 - i * 6) * pulse(t - 16 - i * 20)),
          {
            ...panel,
            width: 760,
            height: 124,
            display: "flex",
            gap: 38,
            alignItems: "center",
            fontSize: 58,
          },
        );
      })}
      {layer(540, 1332, "?", scale(enter(t - 20) * pulse(t % 26)), {
        ...button,
        fontSize: 120,
        width: 175,
        height: 175,
        padding: 0,
      })}
    </>
  );
}
const scenes = [phone, pixlr, listings, design, free, write, limits, vote];
const titles = [
  "Drei Ausgaben",
  "Pixlr",
  "Kleinanzeigen",
  "Canva Free",
  "Einfach gestalten",
  "Grußtexte",
  "Gratis mit Limits",
  "Deine Wahl",
];
export function LiveVisualStage({ frame }: { frame: number }) {
  const index = starts.findIndex((start) => start > frame) - 1;
  const t = frame - starts[index];
  return (
    <>
      {layer(
        540,
        274,
        <>
          {(index === 1 || index === 3) && <Logo i={index - 1} size={115} />}
          {titles[index]}
        </>,
        "",
        {
          display: "flex",
          gap: 28,
          alignItems: "center",
          fontFamily: "Playfair Display",
          color: "#ffe1a1",
          fontSize: 89,
        },
      )}
      {scenes[index](t)}
    </>
  );
}
