import "@fontsource/playfair-display/800.css";
import type { CSSProperties, ReactNode } from "react";
import { Img, staticFile } from "remotion";
import cues from "../data/cues.json";
export const starts = cues.map(([start]) => Number(start));
// Map each animation's original local frames to its own voiceover interval.
export const outroStart = starts[8];
const sceneScale = (scene: number) =>
  ((starts[scene + 1] ?? 1230) - starts[scene]) /
  [150, 150, 150, 150, 150, 150, 150, 180, 120][scene];
export const atScene = (scene: number, offset: number) =>
  starts[scene] + Math.round(offset * sceneScale(scene));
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
import {
  NotebookPen,
  Smartphone,
  Calendar,
  Bookmark,
  Coffee,
  Check,
  Send,
  PenLine,
  MousePointer2,
} from "lucide-react";
import data from "../data/episode.json";
const serif: CSSProperties = {
  fontFamily: "Playfair Display",
  fontSize: 84,
  lineHeight: 1.16,
};
const label: CSSProperties = {
  fontSize: 32,
  color: gold,
  letterSpacing: 4,
  textTransform: "uppercase",
};
const logo = (i: number, size = 100) => (
  <Img
    width={size}
    height={size}
    src={staticFile("brands/" + ["gemini", "claude", "openai"][i] + ".svg")}
  />
);
const photo = (w: number) => (
  <Img
    style={{ display: "block", width: w, borderRadius: 10 }}
    src={staticFile("bahnhof.png")}
  />
);
const marked = (s: string) =>
  s.split("*").map((part, i) => (
    <span key={i} style={{ color: i % 2 ? gold : undefined }}>
      {part}
    </span>
  ));
export function Wipe({ f }: { f: number }) {
  const d = starts
    .slice(1)
    .map((x) => f - x + 5)
    .find((x) => Math.abs(x) < 5);
  if (d === undefined) return null;
  return (
    <>
      {repeat(12, (i) =>
        layer(45 + i * 90, 960, "", scale(1 - p(Math.abs(d), 5)), {
          width: 93,
          height: 1920,
          background:
            i % 2
              ? "radial-gradient(#ffce61 8px,#33220b 9px) 0 0/24px 24px"
              : "repeating-linear-gradient(#ffce61 0 90px,#c48326 90px 180px)",
        }),
      )}
    </>
  );
}
function ranking(i: number, t: number) {
  return (
    <>
      {layer(
        540,
        265,
        ["Text Arena", "Vision Arena", "WebDev Arena"][i],
        "",
        label,
      )}
      {layer(540, 370, i === 2 ? "Web-Apps" : "Kreatives Schreiben", "", serif)}
      {layer(
        540,
        590,
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {logo(i, 116)}
          <div style={{ textAlign: "left" }}>
            <div style={{ ...label, letterSpacing: 2 }}>Platz 1</div>
            {
              [
                "Gemini 4 Carbon (High)",
                "Claude Fable 5.2 (Max)",
                "GPT-6.3 Astra (Max)",
              ][i]
            }
          </div>
        </div>,
        scale(0.92 + 0.08 * enter(t) + pulse(t - 24) - 1),
        { ...panel, fontSize: 53 },
      )}
      {i !== 2 && (
        <>
          {layer(
            540,
            i ? 930 : 900,
            i ? (
              photo(610)
            ) : (
              <>
                <PenLine size={60} color={gold} />
                <div>
                  „Am Gleis stand nur noch
                  <br />
                  der Wind.“
                </div>
              </>
            ),
            "rotate(-3deg)",
            i
              ? { ...paper, padding: 14 }
              : { ...paper, ...serif, fontSize: 53, padding: 55 },
          )}
          {layer(
            540,
            1260,
            <>
              {[0, 1].map((n) => (
                <div
                  key={n}
                  style={{
                    height: 83,
                    position: "relative",
                    textAlign: "left",
                    color: n ? "#e1dac9" : gold,
                  }}
                >
                  Platz {n + 1}
                  <div
                    style={{
                      position: "absolute",
                      top: 30,
                      left: 255 + n * 84,
                      width: 370 * enter(t - 12),
                      height: 15,
                      background: "currentColor",
                      borderRadius: 18,
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      left: 410 + n * 84,
                      top: 15,
                      width: 44,
                      height: 44,
                      borderRadius: 40,
                      background: "currentColor",
                      transform: scale(enter(t - 22)),
                      boxShadow: "0 0 28px currentColor",
                    }}
                  />
                </div>
              ))}
              <div style={{ fontSize: 31 }}>
                Geschätzte Rangbereiche überlappen sich
              </div>
            </>,
            "",
            { ...panel, width: 770, fontSize: 43 },
          )}
          {layer(540, 1450, "Arena · 21.12.2026", "", {
            fontSize: 30,
            color: gold,
          })}
        </>
      )}
    </>
  );
}
function cafe(t: number, mobile: boolean) {
  const narrow = mobile ? enter(t) : 0;
  const tap = mobile && t >= 48;
  const scroll = mobile ? enter(t - 75) : 0;
  return (
    <>
      {mobile
        ? layer(540, 310, "Handyansicht", "", serif)
        : layer(
            540,
            788,
            "Café, Speisekarte, Öffnungszeiten",
            scale(enter(t - 9)),
            { ...button, fontSize: 38 },
          )}
      {layer(
        540,
        mobile ? 942 : 1170,
        <>
          <div
            style={{
              background: "#302d27",
              height: 65,
              color: "white",
              fontSize: 29,
              lineHeight: "65px",
            }}
          >
            ● ● ●　　 café-gleis.de　　{" "}
          </div>
          <div
            style={{
              transform: "translateY(" + -scroll * 210 + "px)",
              background: "#fff1d2",
              paddingBottom: 140,
            }}
          >
            <div
              style={{
                background:
                  "repeating-linear-gradient(90deg,#bd5435 0 55px,#ffdfa4 55px 110px)",
                height: 47,
              }}
            />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 28,
                height: mobile ? 288 : 214,
                flexDirection: narrow > 0.5 ? "column" : "row",
              }}
            >
              <Coffee color="#a34524" size={121} strokeWidth={1.6} />
              <div style={{ ...serif, fontSize: 69 }}>Café Gleis</div>
            </div>
            <div
              style={{
                margin: "0 auto 30px",
                width: 370,
                padding: 19,
                borderRadius: 50,
                background: "#265344",
                color: "white",
                fontSize: 38,
                transform: scale(tap ? pulse(t - 48) : 1),
              }}
            >
              Speisekarte {tap && <Check />}
            </div>
            {(!mobile || tap) && (
              <div style={{ fontSize: 35, lineHeight: 1.7 }}>
                Cappuccino　 3,80 €<br />
                Apfelkuchen　 4,50 €
              </div>
            )}
            <div
              style={{
                marginTop: 70,
                padding: 42,
                background: "#f7cf92",
                fontSize: 39,
              }}
            >
              Öffnungszeiten{" "}
              {mobile && t >= 108 && <Check color="green" size={45} />}
              <br />
              Mo – Sa　8 – 18 Uhr
            </div>
          </div>
        </>,
        scale(mobile ? 1 : enter(t - 31)),
        {
          ...paper,
          width: 885 - 295 * narrow,
          height: mobile ? 880 : 625,
          padding: 0,
          overflow: "hidden",
          border: "14px solid #554736",
          borderRadius: 38 + narrow * 35,
        },
      )}
      {mobile &&
        t > 30 &&
        t < 68 &&
        layer(
          700,
          970,
          <MousePointer2 size={100} fill={gold} />,
          scale(enter(t - 30) * pulse(t - 45)),
        )}
    </>
  );
}
function draft(t: number, image: boolean) {
  const story = image
    ? "Die Bahnhofsuhr zeigte zehn vor acht. Auf dem leeren Bahnsteig rollte ein Koffer auf mich zu."
    : "Der letzte Zug war fort. Im leeren Bahnhof knackte der Lautsprecher. Dann fiel mein Name.";
  return (
    <>
      {layer(
        540,
        303,
        <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
          {logo(image ? 1 : 0)}
          {image ? "Claude" : "Gemini"}
        </div>,
        "",
        { fontSize: 72 },
      )}
      {layer(
        540,
        960,
        <>
          <div style={{ ...label, color: "#895113" }}>
            {image ? "Bildszene" : "Erster Entwurf"}
          </div>
          <div style={{ marginTop: 32 }}>
            {story.slice(0, Math.floor(story.length * p(t - 60, 72)))}▏
          </div>
        </>,
        "rotate(-2deg)",
        {
          ...paper,
          ...serif,
          textAlign: "left",
          width: 720,
          height: 475,
          padding: 62,
          paddingTop: 595,
          boxSizing: "content-box",
          fontSize: 50,
          lineHeight: 1.36,
          background: "linear-gradient(#fff6e3,#ead6af)",
        },
      )}
      {image
        ? layer(
            540,
            695,
            <>
              {photo(744)}
              {repeat(2, (i) =>
                layer(
                  i ? 429 : 298,
                  i ? 425 : 164,
                  "",
                  scale(enter(t - 20 - i * 29)),
                  {
                    border: "7px solid " + gold,
                    width: i ? 288 : 170,
                    height: i ? 92 : 170,
                    borderRadius: i ? 26 : 120,
                  },
                ),
              )}
            </>,
            "",
            { ...paper, padding: 15 },
          )
        : repeat(2, (i) =>
            layer(
              540 + (i ? 80 : -80),
              585 + i * 158,
              ["Leerer Bahnhof", "Letzter Zug"][i],
              scale(enter(t - 10 - i * 26)),
              button,
            ),
          )}
    </>
  );
}
function cover(t: number) {
  return (
    <>
      {layer(540, 521, marked(data.outroTitle), "", { fontSize: 58 })}
      {data.cards.map((card, i) => {
        const Icon = [NotebookPen, Smartphone, Calendar][i - 3];
        return (
          <div key={card.title}>
            {layer(
              307 + (i % 2) * 466,
              727 + Math.floor(i / 2) * 253,
              <>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    marginBottom: 15,
                    fontSize: card.title.length > 16 ? 32 : 37,
                  }}
                >
                  {card.brand ? logo(i, 55) : <Icon size={55} color={gold} />}
                  {card.title}
                </div>
                {marked(card.description)}
              </>,
              scale(enter(t - i * 4)),
              {
                ...panel,
                width: 441,
                height: 235,
                boxSizing: "border-box",
                padding: "25px 20px",
                fontSize: 31,
                textAlign: "left",
                lineHeight: 1.28,
                fontWeight: 800,
              },
            )}
          </div>
        );
      })}
      {layer(
        540,
        1432,
        <>
          <Bookmark size={40} /> Speichern &amp; folgen
        </>,
        scale(pulse(t - 30)),
        { ...button, padding: "19px 50px" },
      )}
    </>
  );
}
export function LiveVisualStage({ frame }: { frame: number }) {
  const s = starts.filter((x) => x <= frame).length - 1;
  const t = (frame - starts[s]) / sceneScale(s);
  if (s === 8) return cover(t);
  if (s === 1 || s === 3) return ranking(s === 1 ? 0 : 1, t);
  if (s === 2 || s === 4) return draft(t, s === 4);
  if (s === 5 || s === 6)
    return (
      <>
        {s === 5 && ranking(2, t)}
        {cafe(t, s === 6)}
      </>
    );
  if (s === 7)
    return (
      <>
        {layer(
          540,
          388,
          <>
            Was testest
            <br />
            du zuerst?
          </>,
          "",
          { ...serif, fontSize: 112 },
        )}
        {repeat(3, (i) =>
          layer(
            540 + 305 * (i - 1) + 1100 * (1 - enter(t - 9 - i * 16)),
            865 + Math.abs(i - 1) * 32,
            <>
              <div
                style={{ height: 215, display: "grid", placeItems: "center" }}
              >
                {
                  [
                    <NotebookPen size={154} />,
                    photo(254),
                    <Smartphone size={156} />,
                  ][i]
                }
              </div>
              {["Geschichte", "Bildszene", "Seitenbau"][i]}
            </>,
            "rotate(" + (i - 1) * 7 + "deg)",
            { ...paper, width: 285, padding: "14px 12px 35px", fontSize: 38 },
          ),
        )}
        {layer(
          540,
          1280,
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            Dein Kommentar{t % 30 < 17 ? "▏" : ""}
            <Send color={gold} size={56} />
          </div>,
          scale(enter(t - 67)),
          { ...panel, width: 750, padding: 48 },
        )}
      </>
    );
  const swap = p(t - 39, 55);
  return (
    <>
      {layer(540, 273, "KI-News · Arena", "", label)}
      {layer(
        540,
        427,
        <>
          Wer liegt <span style={{ color: gold }}>vorn?</span>
        </>,
        "",
        { ...serif, fontSize: 111 },
      )}
      {repeat(2, (i) =>
        layer(
          540 + (i ? 1 : -1) * 222 * Math.cos(swap * Math.PI),
          1320 + (i ? 1 : -1) * 93 * Math.sin(swap * Math.PI),
          i + 1,
          "",
          {
            ...panel,
            width: 303,
            padding: 0,
            display: "grid",
            placeItems: "center",
            height: 230,
            fontSize: 121,
            background: i ? "linear-gradient(145deg,#fff9e9,#91908b)" : metal,
            color: ink,
          },
        ),
      )}
      {layer(540, 902, "", "rotate(8deg)", {
        ...paper,
        width: 689,
        height: 502,
      })}
      {layer(
        540,
        886 - 437 * (1 - enter(t)),
        photo(707),
        "rotate(" + (-9 + 4 * enter(t)) + "deg) " + scale(pulse(t - 21)),
        { ...paper, padding: "20px 20px 56px", borderRadius: 13 },
      )}
    </>
  );
}

export function ProfileCover() {
  return (
    <>
      {layer(540, 300, "KI-NEWS · ARENA", "", {
        ...label,
        letterSpacing: 7,
        borderBlock: "2px solid #aa8038",
        padding: "16px 36px",
      })}
      {layer(540, 456, "Wer liegt", "", { fontSize: 136, letterSpacing: -6 })}
      {layer(540, 647, "VORN?", "", {
        fontSize: 232,
        letterSpacing: -10,
        color: gold,
        textShadow: "0 6px #9d5a12, 0 0 66px #ffbd252e",
      })}
      {layer(540, 832, "Gemini, Claude oder GPT", "", {
        fontSize: 68,
        letterSpacing: -2,
      })}
      {layer(540, 1550, "", "", {
        width: 1080,
        height: 1280,
        background: "radial-gradient(ellipse, #cb86257a, transparent 68%)",
      })}
      {repeat(3, (i) =>
        layer(
          540 + (i - 1) * 294,
          i === 1 ? 1030 : 1075,
          logo(i, 155),
          "rotate(" + (i - 1) * 10 + "deg)",
          {
            width: 236,
            height: 236,
            display: "grid",
            placeItems: "center",
            borderRadius: 52,
            border: "5px solid #ffdb88",
            background: "linear-gradient(145deg, #fff, #ffedc8)",
            boxShadow: "0 9px #99651d, 0 24px 40px #0009, 0 0 48px #ffc14c26",
          },
        ),
      )}
      <Img
        src={staticFile("avatar.png")}
        style={{
          position: "absolute",
          width: 850,
          left: 115,
          bottom: -12,
          filter: "drop-shadow(0 0 28px #ffc45555)",
        }}
      />
    </>
  );
}
