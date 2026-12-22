import "@fontsource/playfair-display/800.css";
import type { CSSProperties, ReactNode } from "react";
import { Img, staticFile } from "remotion";
import episode from "../data/episode.json";
import { CUSTOM_BRAND_ICONS } from "./customBrandIcons";
import {
  Bookmark,
  Camera,
  Upload,
  Play,
  Mic,
  ArrowUpRight,
  MousePointer2,
} from "lucide-react";
export const starts = [36, 121, 331, 571, 811, 1021, 1231, 1321, 1351];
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
export function Logo({ i, size }: { i: number; size: number }) {
  if (i === 5) return <Bookmark size={size} color={gold} />;
  if (i < 3)
    return (
      <Img
        width={size}
        height={size}
        src={staticFile("brands/" + episode.cards[i].brand + ".svg")}
      />
    );
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="white">
      <path
        d={
          i === 3
            ? "M5 2h5v20H5zM14 2h5v20h-5z"
            : CUSTOM_BRAND_ICONS.get("runway")!.path
        }
      />
    </svg>
  );
}
const panel = { ...box, background: "linear-gradient(145deg,#362912,#110f0b)" };
export function Cover() {
  const [first, key, last] = episode.headline.split("*");
  return (
    <>
      {layer(
        540,
        436,
        <>
          {first}
          <br />
          <span style={{ color: gold, fontSize: 108 }}>{key}</span>
          <br />
          {last}
        </>,
        "",
        { fontSize: 94, lineHeight: 1.13, letterSpacing: -4 },
      )}
      {[0, 1, 4].map((i, j) => (
        <div key={i}>
          {layer(
            218 + j * 322,
            j === 1 ? 850 : 944,
            <>
              <Logo i={i} size={142} />
              <div>{episode.cards[i].title}</div>
            </>,
            "rotate(" + (j - 1) * 11 + "deg)",
            { ...panel, width: 278, padding: "44px 0", fontSize: 41 },
          )}
        </div>
      ))}
    </>
  );
}
const fill: CSSProperties = { position: "absolute", inset: 0 };
const chip: CSSProperties = {
  background: metal,
  color: ink,
  borderRadius: 60,
  padding: "20px 46px",
  fontSize: 43,
  display: "flex",
  alignItems: "center",
  gap: 18,
};
function photo(name: string, scale = 1) {
  return (
    <Img
      src={staticFile(name + ".png")}
      style={{
        ...fill,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        transform: "scale(" + scale + ")",
      }}
    />
  );
}
function fridge(f: number) {
  return (
    <div
      style={{
        ...fill,
        transform:
          "translateY(" + -26 * Math.sin(Math.PI * p(f - 121, 36)) + "px)",
      }}
    >
      {photo("fridge", 1 + 0.045 * p(48 - f))}
      {f >= 48 && f < 52 && (
        <div
          style={{ ...fill, background: "white", opacity: 1 - p(f - 48, 6) }}
        />
      )}
      {f >= 71 &&
        [62, 465].map((x, i) => (
          <div
            key={x}
            style={{
              position: "absolute",
              left: x,
              top: i ? 360 : 305,
              width: 390,
              height: i ? 164 : 218,
              border: "9px solid #ffc23b",
              borderRadius: 38,
              boxShadow: "0 0 25px #ffae00",
              transform: "scale(" + pulse(f - 71 - i * 6) + ")",
            }}
          />
        ))}
    </div>
  );
}
function recipe(f: number) {
  if (f < 218) return fridge(f);
  if (f >= 303) return photo("pan");
  return (
    <div
      style={{
        ...fill,
        background: "#fff6da",
        color: ink,
        padding: 60,
        textAlign: "left",
        fontSize: 46,
      }}
    >
      <div style={{ fontSize: 33, letterSpacing: 6 }}>REZEPT　/　1 PORTION</div>
      <div
        style={{
          fontFamily: "Playfair Display",
          fontSize: 78,
          margin: "26px 0",
        }}
      >
        Tomatenpfanne
      </div>
      <div style={{ display: "flex", gap: 22, marginBottom: 64 }}>
        {["3 Tomaten", "3 Eier"].map((item, i) => (
          <div
            key={item}
            style={{
              ...chip,
              transform:
                "translateY(" +
                ((1 - enter(f - 218)) * 140 -
                  120 * Math.sin(Math.PI * enter(f - 218))) +
                "px)",
            }}
          >
            {item}
          </div>
        ))}
      </div>
      {[
        "Tomaten würfeln.",
        "In der Pfanne schmoren.",
        "Eier dazugeben und stocken lassen.",
      ].map((step, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            gap: 32,
            borderTop: "2px solid #bcaa83",
            padding: "35px 0",
          }}
        >
          <span style={{ color: "#a16612" }}>0{i + 1}</span>
          {step}
        </div>
      ))}
    </div>
  );
}
function documentView(f: number) {
  const marked = f >= 434,
    zoom = 1 + 0.38 * enter(f - 534);
  const pages = f < 331 ? 1 : Math.ceil(7 * (1 - p(f - 360, 50)));
  return (
    <div
      style={{
        ...fill,
        background: "#534731",
        transform: "scale(" + zoom + ")",
        transformOrigin: "50% 49%",
      }}
    >
      {repeat(pages, (i) => (
        <div
          style={{
            ...fill,
            inset: 36,
            background: "#f9efd6",
            transform: "rotate(" + (i % 2 ? 1 : -1) * (i + 1) * 1.45 + "deg)",
            boxShadow: "0 2px 12px #0007",
          }}
        />
      ))}
      <div
        style={{
          ...fill,
          inset: pages ? 44 : 0,
          background: "#fffaf0",
          color: "#30281e",
          padding: "58px 64px",
          textAlign: "left",
          fontSize: 32,
          boxShadow: "0 4px 24px #0005",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 27,
            letterSpacing: 3,
            color: "#876333",
          }}
        >
          MUSTERVERTRAG <span>23 / 30</span>
        </div>
        <h2
          style={{
            fontFamily: "Playfair Display",
            fontSize: 58,
            margin: "46px 0 32px",
          }}
        >
          § 4　Konditionen
        </h2>
        <div style={{ fontWeight: 600, lineHeight: 1.6 }}>
          In den ersten drei Monaten gilt der vereinbarte Einführungspreis.
        </div>
        <div
          style={{
            margin: "62px 0 26px",
            fontSize: 43,
            whiteSpace: "nowrap",
            background:
              "linear-gradient(90deg,#ffcb5c " +
              100 * p(f - 434, 20) +
              "%,transparent 0)",
          }}
        >
          Zusatzgebühr ab Monat 4
        </div>
        <div style={{ fontWeight: 600, lineHeight: 1.6 }}>
          Danach fallen monatlich 5 Euro zusätzlich zum Grundpreis an.
        </div>
        <div
          style={{
            marginTop: 50,
            textDecoration: marked ? "underline 7px #eeb435" : "none",
          }}
        >
          Kündigungsfrist: vier Wochen
        </div>
        <div
          style={{
            marginTop: 59,
            borderTop: "2px solid #bbb09d",
            paddingTop: 20,
            fontSize: 24,
          }}
        >
          Fiktives Beispiel　 •　 Seite 23
        </div>
      </div>
    </div>
  );
}
function search(f: number) {
  return (
    <>
      {photo("street")}
      {layer(460, 160, "Warum bleibt es in Städten nachts wärmer?", "", {
        ...panel,
        width: 810,
        padding: 35,
        fontSize: 51,
      })}
      {f >= 678 &&
        layer(
          460,
          690,
          <>
            {f < 772 ? (
              <>
                <div style={{ fontSize: 35, color: gold }}>Kurzantwort</div>
                {[650, 570, 430].map((w) => (
                  <div
                    key={w}
                    style={{
                      width: w,
                      height: 18,
                      background: "#e5ded2",
                      borderRadius: 10,
                      margin: "25px auto",
                    }}
                  />
                ))}
                <div style={{ ...chip, margin: "auto", width: "fit-content" }}>
                  Quelle [1] <ArrowUpRight size={46} />
                </div>
              </>
            ) : (
              <>
                <div style={{ color: gold, fontSize: 30 }}>QUELLE [1]　↗</div>
                <h3>Städtische Wärmeinseln</h3>
                <div style={{ fontSize: 30 }}>
                  Beispielansicht der verlinkten Seite
                </div>
              </>
            )}
          </>,
          "scaleY(" + enter(f - 677) + ")",
          { ...panel, width: 800, padding: 38, fontSize: 45 },
        )}
      {f > 726 &&
        f < 776 &&
        layer(
          547,
          823 + 100 * (1 - enter(f - 726)),
          <MousePointer2 size={80} fill="white" color="black" />,
        )}
    </>
  );
}
function speech(f: number) {
  const words = "Nächster Halt: Feierabend.",
    morph = p(f - 928, 12);
  return (
    <>
      {layer(
        460,
        125,
        <>
          <Mic size={42} /> {f < 885 ? "Stimme wählen" : "Stimme   ·   Clara"}
        </>,
        "scale(" + pulse(f - 885) + ")",
        { ...chip, background: "#47391e", color: gold },
      )}
      {layer(
        460,
        430,
        words.slice(0, Math.floor((f - 811) * 0.55)),
        "scaleY(" + (1 - morph) + ")",
        { width: 810, fontSize: 94, lineHeight: 1.26, letterSpacing: -3 },
      )}
      {layer(
        460,
        430,
        repeat(56, (i) => (
          <div
            style={{
              height:
                16 +
                Math.abs(Math.sin(i * 12.23 + f * 0.13)) *
                  300 *
                  Math.sin((i * Math.PI) / 56),
              width: 9,
              borderRadius: 8,
              background: i < 56 * p(f - 928, 75) ? gold : "white",
            }}
          />
        )),
        "scaleY(" + morph + ")",
        { display: "flex", gap: 5, alignItems: "center" },
      )}
      {layer(
        460,
        762,
        <>
          <Play size={44} fill={ink} />
          {f < 928 ? "Abspielen" : "Wiedergabe"}
        </>,
        "scale(" + pulse(f - 920) + ")",
        chip,
      )}
      {f >= 908 &&
        f < 943 &&
        layer(
          602,
          804 + 90 * (1 - p(f - 908)),
          <MousePointer2 size={86} fill="white" color="black" />,
        )}
    </>
  );
}
// Four perspective planes share a vanishing point. Inverse depth increases
// linearly from the horizon towards the near edge of each plane.
function street(t: number) {
  const k = (0.31 * p(t, 48)) / 460;
  if (!k) return photo("street");
  const planes: [number, number, string][] = [
    [0, k, "0 0,100% 0"],
    [-k, 0, "100% 0,100% 100%"],
    [0, -k, "100% 100%,0 100%"],
    [k, 0, "0 100%,0 0"],
  ];
  return (
    <>
      {photo("street")}
      {planes.map(([x, y, edge]) => (
        <div
          key={edge}
          style={{
            ...fill,
            clipPath: "polygon(50% 50%," + edge + ")",
            transform:
              "matrix3d(1,0,0," + x + ",0,1,0," + y + ",0,0,1,0,0,0,0,1)",
          }}
        >
          {photo("street")}
        </div>
      ))}
    </>
  );
}
export function LiveVisualStage({ frame: f }: { frame: number }) {
  const s = starts.filter((x) => f >= x).length;
  const recap = s === 7 || s === 8;
  const item = recap
    ? Math.floor((f - starts[s - 1]) / (s === 7 ? 30 : 10))
    : 0;
  const brand = recap ? [0, 1, 4][item] : [-1, -1, 0, 1, 2, 3, 4][s];
  const title = [
    "",
    "Kühlschrankfoto",
    f < 218
      ? "Was kann ich kochen?"
      : f < 303
        ? "Dein Rezept"
        : "Tomatenpfanne",
    f < 434
      ? "30 Seiten hochladen"
      : f < 534
        ? "Kosten & Fristen"
        : "Im Original prüfen",
    "Frage & Quellen",
    "Text zu Sprache",
    f < 1187 ? "Foto hochladen" : "Kamerafahrt",
    "Der erste Schritt",
    "Dein Ergebnis",
  ][s];
  const action = recap
    ? s === 7
      ? ["Foto aufnehmen", "PDF hochladen", "Foto hochladen"][item]
      : ["Tomatenpfanne", "Seite 23", "Kamerafahrt"][item]
    : [
        "",
        "Foto aufnehmen",
        f < 218
          ? "Rezept anfragen"
          : f < 303
            ? "3 Kochschritte"
            : "Fertig serviert",
        f < 434 ? "Vertrag.pdf" : "Seite 23",
        "Quelle öffnen",
        "",
        f < 1101 ? "Straße.png" : "Kamera langsam vorwärts",
      ][s];
  const content = recap
    ? item === 0
      ? s === 7
        ? photo("fridge")
        : photo("pan")
      : item === 1
        ? documentView(s === 7 ? 0 : 566)
        : street(s === 7 ? 0 : (f - 1341) * 4)
    : s === 1
      ? fridge(f)
      : s === 2
        ? recipe(f)
        : s === 3
          ? documentView(f)
          : s === 4
            ? search(f)
            : s === 5
              ? speech(f)
              : street((f - 1187) * 48 / 44);
  return (
    <>
      {layer(
        540,
        277,
        brand < 0 ? (
          <Camera size={78} color={gold} />
        ) : (
          <>
            <Logo i={brand} size={78} />
            {episode.cards[brand].title}
          </>
        ),
        "",
        { display: "flex", alignItems: "center", gap: 24, fontSize: 48 },
      )}
      {layer(540, 401, title, "", { fontSize: 72, letterSpacing: -2 })}
      {layer(540, 963, content, "", {
        ...panel,
        width: 924,
        height: 924,
        overflow: "hidden",
      })}
      {action &&
        layer(
          540,
          1500,
          <>
            {s === 7 && item !== 0 ? (
              <Upload size={40} />
            ) : s === 1 || s === 7 ? (
              <Camera size={42} />
            ) : null}
            {action}
          </>,
          "",
          { ...chip, fontSize: 37 },
        )}
    </>
  );
}
