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
import { OffthreadVideo, Sequence, Loop } from "remotion";
import {
  ReceiptText,
  ShieldCheck,
  CircleAlert,
  CircleCheck,
  FileText,
  Search,
  MousePointer2,
  Send,
  ArrowUp,
  Paperclip,
  Check,
} from "lucide-react";
import data from "../data/episode.json";
import { captions, starts } from "../timing";

const maskImage = "linear-gradient(to bottom, black 78%, transparent 100%)";
function Presenter({ outro }: { outro: boolean }) {
  const style: CSSProperties = {
    position: "absolute",
    top: 1395,
    right: -15,
    width: 490,
    maskImage,
    mixBlendMode: "screen",
  };
  return (
    <Sequence from={outro ? starts[7] : 1}>
      {/* Repeat the active gesture in the outro, skipping the baked-in fades. */}
      <Loop durationInFrames={outro ? 98 : 139}>
        <OffthreadVideo
          src={staticFile("avatar-talk.mp4")}
          muted
          startFrom={outro ? 6 : 0}
          style={style}
        />
      </Loop>
    </Sequence>
  );
}
function words(text: string, t = 30, frame = true) {
  return text.split("*").map((s, i) =>
    i % 2 ? (
      <span
        key={i}
        style={{
          display: "inline-block",
          color: gold,
          transform: "scale(" + pulse(t) + ")",
          ...(frame
            ? {
                lineHeight: 1.26,
                border: "0.055em solid " + gold,
                borderRadius: ".25em",
                padding: "0 .12em",
              }
            : {}),
        }}
      >
        {s}
      </span>
    ) : (
      s
    ),
  );
}
function cards(intro: boolean, t: number) {
  return repeat(intro ? 3 : 6, (i) => {
    const card = data.cards[i],
      Icon = [
        ReceiptText,
        ReceiptText,
        ShieldCheck,
        CircleAlert,
        CircleCheck,
        FileText,
      ][i];
    const size = intro ? 120 : 84;
    return layer(
      intro ? 540 + (i - 1) * 327 : 302 + (i % 2) * 476,
      intro ? 890 + (i === 1 ? 0 : 55) : 406 + Math.floor(i / 2) * 310,
      <>
        {card.brand ? (
          <Img
            src={staticFile("brands/" + card.brand + ".svg")}
            style={{
              width: size,
              filter:
                intro && card.brand === "openai"
                  ? "brightness(0) invert(1)"
                  : "brightness(0) invert(87%) sepia(65%) saturate(830%) hue-rotate(326deg)",
            }}
          />
        ) : (
          <Icon size={size} color={gold} strokeWidth={1.6} />
        )}
        <div style={{ fontSize: intro ? 32 : 38, marginTop: 18 }}>
          {card.title}
        </div>
        <div style={{ fontSize: intro ? 22 : 27, marginTop: 10 }}>
          {words(card.description, 30, false)}
        </div>
      </>,
      intro
        ? "rotate(" + (i - 1) * 9 + "deg)"
        : "scale(" + (0.85 + 0.15 * enter(t - i * 2)) + ")",
      {
        ...box,
        width: intro ? 324 : 450,
        height: intro ? 355 : 285,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(145deg,#493415,#100e0a 48%,#231a0e)",
        borderColor: gold,
      },
    );
  });
}
function cursor(x: number, y: number, t: number) {
  return layer(
    x,
    y,
    <MousePointer2 size={76} fill="#111" stroke="white" strokeWidth={1.5} />,
    "scale(" + (1 - 0.2 * Math.sin(Math.PI * p(t, 10))) + ")",
    { filter: "drop-shadow(2px 6px 6px #0005)" },
  );
}
const paper: CSSProperties = {
  background: "#fffdf6",
  color: "#222",
  fontFamily: "monospace",
  fontSize: 32,
  padding: 42,
  boxShadow: "0 20px 55px #0006",
};
function receipt(i: number) {
  return (
    <div
      style={{
        ...paper,
        width: 505,
        clipPath:
          "polygon(" +
          Array.from(
            { length: 51 },
            (_, j) => j * 2 + "% " + (j % 2 ? 2 : 0) + "%",
          ).join() +
          "," +
          Array.from(
            { length: 51 },
            (_, j) => 100 - j * 2 + "% " + (j % 2 ? 98 : 100) + "%",
          ).join() +
          ")",
      }}
    >
      <center style={{ fontSize: 40 }}>KASSENBON</center>
      <center style={{ fontSize: 23 }}>Fiktives Beispiel</center>
      <br />
      12.09.26 · BON 00{i + 1}
      <div
        style={{
          borderBlock: "3px dashed",
          padding: "24px 0",
          margin: "24px 0",
        }}
      >
        {["Monitor", "Fachbuch", "Toner"][i]}
        <span style={{ float: "right" }}>
          {["249,00", "39,90", "54,00"][i]} €
        </span>
      </div>
      KARTENZAHLUNG
      <br />
      inkl. 19 % MwSt.
      <div
        style={{
          height: 74,
          marginTop: 40,
          background:
            "repeating-linear-gradient(90deg,#222 0 3px,transparent 3px 8px,#222 8px 15px,transparent 15px 18px,#222 18px 20px,transparent 20px 24px)",
        }}
      />
    </div>
  );
}
const windowStyle: CSSProperties = {
  width: 908,
  overflow: "hidden",
  borderRadius: 36,
  fontSize: 36,
  fontWeight: 700,
  fontFamily: "Arial",
  boxShadow: "0 20px 60px #0008",
  textAlign: "left",
};
function chat(s: number, t: number) {
  const first = s === 0,
    list = s === 3;
  return (
    <div
      style={{
        ...windowStyle,
        background: "#222",
        border: "2px solid #575757",
      }}
    >
      <div style={{ padding: 34, borderBottom: "2px solid #444" }}>
        ☰　 ChatGPT ﹀ <span style={{ float: "right" }}>•••</span>
      </div>
      <div style={{ padding: 42 }}>
        {first ? (
          <>
            <div
              style={{
                background: "#393939",
                borderRadius: 38,
                padding: 30,
                marginLeft: 80,
              }}
            >
              Kannst du die Erklärung abgeben?
            </div>
            <div
              style={{
                margin: "56px 0",
                lineHeight: 1.55,
                opacity: 1 - p(t - 64, 5),
              }}
            >
              Ich kann deine Belege sortieren.
              <br />
              Die Abgabe übernimmst du selbst.
            </div>
            <div
              style={{
                background: "#383838",
                color: "#bbb",
                padding: 32,
                textAlign: "center",
                borderRadius: 24,
              }}
            >
              Erklärung absenden (deaktiviert)
            </div>
          </>
        ) : (
          <>
            <div
              style={{
                borderRadius: 48,
                border: "2px solid #666",
                background: "#303030",
                padding: 30,
              }}
            >
              <div style={{ color: "#ddd", marginBottom: 30 }}>
                <Paperclip />　
                {t >= 48 || list ? "Kassenbon.jpg　 ×" : "Datei hinzufügen"}
              </div>
              ＋　Welche Pauschalen passen?{" "}
              <ArrowUp
                style={{
                  float: "right",
                  background: "white",
                  color: "#222",
                  borderRadius: 50,
                  padding: 8,
                }}
                size={50}
              />
            </div>
            <div style={{ margin: "52px 0 25px", fontSize: 43 }}>
              {list
                ? "Checkliste zum Übertragen"
                : "Vorschläge für deine Steuer"}
            </div>
            {(list
              ? [
                  "Arbeitsmittel|249,00 €",
                  "Homeoffice|Tage prüfen",
                  "Fachliteratur|39,90 €",
                ]
              : ["Arbeitsmittel|249,00 €", "Homeoffice-Pauschale|Tage prüfen"]
            ).map((row, i) => (
              <div
                key={row}
                style={{
                  opacity: list ? 1 : enter(t - 48 - 18 * i),
                  padding: "32px 0",
                  borderTop: "2px solid #555",
                  fontSize: 34,
                }}
              >
                {list && (
                  <span
                    style={{
                      display: "inline-block",
                      width: 44,
                      height: 44,
                      border: "2px solid #aaa",
                      marginRight: 22,
                      verticalAlign: "middle",
                      color: gold,
                    }}
                  >
                    {t > 15 + i * 19 && <Check size={42} />}
                  </span>
                )}
                {row.split("|")[0]}
                <span style={{ float: "right", color: gold }}>
                  {row.split("|")[1]}
                </span>
              </div>
            ))}
          </>
        )}
        <div style={{ color: "#bbb", marginTop: 46, fontSize: 30 }}>
          {list
            ? "↓　Als CSV exportieren"
            : first
              ? "＋　Nachricht an ChatGPT"
              : "Prüfe die Angaben vor der Übernahme."}
        </div>
      </div>
    </div>
  );
}
function form(t: number) {
  return (
    <div style={{ ...windowStyle, color: "#143949", background: "#eff5f7" }}>
      <div style={{ padding: 38, background: "#075472", color: "white" }}>
        Einkommensteuer　 /　 Anlage N
      </div>
      <div style={{ padding: 46 }}>
        <div style={{ fontSize: 49 }}>Werbungskosten</div>
        <p>Anlage N · Zeile 42</p>
        {["Arbeitsmittel", "Fachliteratur", "Weitere Ausgaben"].map(
          (item, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 25,
                borderTop: "2px solid #b1c9d1",
                padding: "34px 0",
              }}
            >
              <span style={{ color: "#527787" }}>{42 + i}</span>
              {item}
              <div
                style={{
                  marginLeft: "auto",
                  width: 315,
                  background: "white",
                  padding: 22,
                  textAlign: "right",
                  border: "3px solid " + (!i && t >= 70 ? "green" : "#98b7c8"),
                }}
              >
                {!i && t >= 70 && (
                  <CircleCheck
                    size={39}
                    color="green"
                    style={{ float: "left" }}
                  />
                )}
                {["249,00 €", "39,90 €", "— €"][i]}
              </div>
            </div>
          ),
        )}
        <div
          style={{
            background: t >= 70 ? "#136944" : "#075472",
            color: "white",
            padding: 24,
            textAlign: "center",
          }}
        >
          {t >= 70 ? "✓　Betrag geprüft" : "Eingabe prüfen"}
        </div>
      </div>
    </div>
  );
}
function visual(s: number, t: number) {
  switch (s) {
    case 0:
      return (
        <>
          {layer(
            540,
            370,
            <>
              <div style={{ fontSize: 32, color: gold }}>
                Mögliche Erstattung
              </div>
              {Math.round(1063 * enter(t)).toLocaleString("de-DE")} €
            </>,
            "scale(" + pulse(t - 22) + ")",
            { fontSize: 144, textAlign: "center" },
          )}
          {layer(
            540,
            870,
            chat(s, t),
            "translateY(" + (1 - enter(t - 26)) * 480 + "px)",
            { opacity: enter(t - 26) },
          )}
          {t >= 69 &&
            layer(
              545,
              873,
              "KEIN VERSAND",
              "rotate(-10deg) scale(" + (1 + 0.8 * (1 - p(t - 69, 5))) + ")",
              {
                background: "#fff1de",
                color: "#b61711",
                fontSize: 76,
                border: "12px double",
                padding: "4px 24px",
                boxShadow: "0 12px 26px #0008",
              },
            )}
        </>
      );
    case 1:
      return (
        <>
          {repeat(3, (i) => {
            const k = enter(t - 85 - i * 7);
            return layer(
              540 + (i - 1) * (223 + 100 * k),
              690 + (i === 1 ? -130 : 140) * (1 - k),
              receipt(i),
              "rotate(" +
                (i - 1) * 15 * (1 - k) +
                "deg) scale(" +
                (1 - k * 0.38) +
                ")",
            );
          })}
          {t < 85
            ? layer(
                300 + 6 * t,
                660 + 130 * Math.sin(t / 13),
                <Search
                  size={280}
                  color={gold}
                  fill="#ffc75820"
                  strokeWidth={2.8}
                />,
                "",
                { filter: "drop-shadow(3px 8px 4px #0007)" },
              )
            : cursor(540, 740, t - 85)}
        </>
      );
    case 2:
    case 3: {
      const k = p(t, 48) ** 2;
      return (
        <>
          {layer(540, 728, chat(s, t))}
          {s === 2 &&
            t < 48 &&
            layer(
              750 - 485 * k,
              840 - 320 * k,
              receipt(0),
              "rotate(" +
                (-12 + 12 * k) +
                "deg) scale(" +
                (1 - 0.94 * k ** 3) +
                ")",
            )}
          {s === 2 && t < 65 && cursor(800 - 525 * k, 960 - 420 * k, t - 48)}
          {s === 3 && t < 25 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage:
                  "radial-gradient(circle," +
                  gold +
                  " " +
                  16 * (1 - p(t, 25)) +
                  "px, transparent 17px)",
                backgroundSize: "32px 32px",
                opacity: 1 - p(t, 25),
              }}
            />
          )}
        </>
      );
    }
    case 4:
      return (
        <>
          {layer(770, 541, receipt(0), "rotate(11deg)")}
          {layer(
            496,
            799,
            <>
              <div style={{ fontSize: 30 }}>2026　 /　 PERSONALABRECHNUNG</div>
              <h3>Lohnsteuerbescheinigung</h3>
              {[
                "Max Beispiel",
                "Musterstraße 12",
                "Steuer-ID: 12 345 678 901",
              ].map((v, i) => (
                <div
                  key={i}
                  style={{
                    position: "relative",
                    padding: 12,
                    borderBottom: "2px solid #aaa",
                  }}
                >
                  {v}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "black",
                      width: 100 * p(t - 7 - i * 13, 12) + "%",
                    }}
                  />
                </div>
              ))}
              <div style={{ marginTop: 34, fontSize: 28 }}>
                01　Bescheinigungszeitraum　 01.01. – 31.12.
              </div>
            </>,
            "rotate(-3deg)",
            { ...paper, width: 844, fontSize: 42 },
          )}
          {cursor(
            145 +
              745 *
                p(
                  t -
                    7 -
                    13 * Math.min(2, Math.max(0, Math.floor((t - 7) / 13))),
                  12,
                ),
            755 + 78 * Math.min(2, Math.max(0, Math.floor((t - 7) / 13))),
            t - 45,
          )}
        </>
      );
    case 5:
      return (
        <>
          {layer(540, 720, form(t))}
          {cursor(782 - 125 * p(t - 36, 34), 652 + 380 * p(t - 36, 34), t - 70)}
        </>
      );
    default:
      return (
        <>
          {repeat(2, (i) =>
            layer(
              i ? 792 : 288,
              730,
              i ? form(90) : chat(2, 125),
              "scale(" + 0.5 * enter(t + 13 - i * 5) + ")",
            ),
          )}
          {layer(
            540,
            488,
            <ShieldCheck size={148} />,
            "scale(" + enter(t - 10) * pulse(t - 27) + ")",
            {
              background: metal,
              color: ink,
              padding: 24,
              borderRadius: 110,
              boxShadow: "0 12px 40px #0008",
            },
          )}
          {repeat(2, (i) =>
            layer(
              i ? 792 : 288,
              1000,
              i ? "Selbst geprüft" : "KI-Vorschlag",
              "",
              { fontSize: 45, color: gold },
            ),
          )}
        </>
      );
  }
}
export function LiveVisualStage({ frame: f }: { frame: number }) {
  const s = starts.filter((x) => f >= x).length - 1,
    t = f - starts[s];
  if (!f)
    return (
      <>
        {layer(540, 168, data.tag.toUpperCase(), "", {
          fontSize: 35,
          letterSpacing: 6,
          color: gold,
        })}
        {layer(540, 440, words(data.headline), "", {
          width: 960,
          fontFamily: "Playfair Display",
          textAlign: "center",
          fontSize: 115,
          lineHeight: 1.2,
        })}
        {cards(true, 0)}
        {layer(
          540,
          1515,
          <Img
            src={staticFile("avatar.png")}
            style={{ width: 935, maskImage }}
          />,
        )}
      </>
    );
  return (
    <>
      <Presenter key={s === 7 ? "outro" : "main"} outro={s === 7} />
      {s === 7 ? (
        <>
          {layer(540, 165, words(data.outroTitle, 30, false), "", {
            fontSize: 62,
            fontFamily: "Playfair Display",
          })}
          {cards(false, t)}
          <div
            style={{
              position: "absolute",
              left: 56,
              top: 1270,
              width: 575,
              display: "flex",
              flexDirection: "column",
              gap: 52,
              color: "#171717",
            }}
          >
            <div
              style={{
                background: "white",
                padding: 30,
                borderRadius: 40,
                fontSize: 46,
              }}
            >
              <div style={{ fontSize: 28, marginBottom: 22 }}>
                Kommentar hinzufügen
              </div>
              <div
                style={{
                  borderRadius: 70,
                  border: "2px solid #bbb",
                  padding: "12px 26px",
                  height: 92,
                }}
              >
                <Send
                  style={{ float: "right", color: "#2579ec", marginTop: 8 }}
                  size={44}
                />
                {"STEUER".slice(0, Math.floor(Math.max(0, t - 10) / 7))}
                {t < 55 ? "│" : ""}
              </div>
            </div>
            {t >= 65 && (
              <div
                style={{
                  background: "white",
                  borderRadius: 40,
                  padding: 30,
                  fontSize: 37,
                  transformOrigin: "top center",
                  transform: "scale(" + enter(t - 65) * pulse(t - 78) + ")",
                }}
              >
                <div
                  style={{ color: "#80550c", fontSize: 26, marginBottom: 16 }}
                >
                  Direktnachricht · @updaite_ki
                </div>
                Hier ist deine kostenlose PDF-Anleitung!
              </div>
            )}
          </div>
        </>
      ) : (
        <>
          {layer(
            540,
            187,
            [
              "Keine Abgabe per KI",
              "Belege sortieren",
              "Beleg hochladen",
              "Checkliste exportieren",
              "Daten schwärzen",
              "Beträge prüfen",
              "Wer prüft was?",
            ][s],
            "",
            { fontFamily: "Playfair Display", fontSize: 72, color: gold },
          )}
          <div style={{ opacity: p(starts[s + 1] - f, 9) }}>{visual(s, t)}</div>
          {layer(540, 1290, "Fiktives Beispiel", "", {
            fontSize: 29,
            color: "#eddbb6",
          })}
          {layer(
            540,
            1360,
            <div
              style={{
                height: 5,
                width: 846,
                background:
                  "linear-gradient(90deg," +
                  gold +
                  " " +
                  (s / 6) * 100 +
                  "%,#725725 0)",
              }}
            />,
          )}
          {repeat(7, (i) =>
            layer(117 + 141 * i, 1360, i + 1, "", {
              background: i <= s ? gold : "#261d0d",
              color: i <= s ? ink : gold,
              width: 52,
              lineHeight: "52px",
              textAlign: "center",
              borderRadius: 50,
              fontSize: 26,
              border: "2px solid " + gold,
            }),
          )}
          {layer(
            363,
            1632,
            words(captions[s], t - [8, 20, 14, 25, 22, 22, 14][s]),
            "",
            { width: 622, fontSize: 56, lineHeight: 1.34 },
          )}
        </>
      )}
    </>
  );
}
