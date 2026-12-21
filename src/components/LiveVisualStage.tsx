import { AbsoluteFill, Img, staticFile, interpolate } from "remotion";
import {
  Copy,
  Megaphone,
  Search,
  FileText,
  Star,
  MousePointer2,
  Bookmark,
  ArrowUp,
  Quote,
} from "lucide-react";
import "@fontsource/plus-jakarta-sans/latin-800.css";
import "@fontsource/plus-jakarta-sans/latin-600.css";
import data from "../data/episode.json";
const starts = [0, 36, 151, 303, 532, 645, 794, 1051, 1158, 1229];
const [, , copy, repeat, ad, details, original, rating, end, outro] = starts;
export const effects: [number, string][] = [
  [48, "pop"],
  [copy + 21, "click"],
  [copy + 93, "pop"],
  [repeat + 97, "coin"],
  [ad + 47, "pop"],
  [details + 38, "whoosh"],
  [original + 82, "click"],
  [original + 182, "pop"],
  [rating + 27, "click"],
  [outro + 9, "chime"],
  ...[repeat, details, rating, outro].map((f): [number, string] => [
    f - 6,
    "whoosh",
  ]),
];
const captions = [
  data.headline,
  "*Fünf* Sterne, komisches Gefühl?",
  "*Kopier* ein paar Bewertungen.",
  "Taucht derselbe *Satz* mehrfach auf?",
  "Klingt das Lob wie *Werbung*?",
  "Welche *Details* stehen im Text?",
  "*Hinweise* im Original prüfen.",
  "Lies auch *Drei-Sterne-Bewertungen.*",
  "Welcher *Haken* zählt für dich?",
  data.outroTitle,
];
const gold = "#ffcb59",
  ink = "#21190d",
  paper = "#fff6e3";
const icons = [Star, Copy, Megaphone, Search, FileText, Star];
const line = "Genau das, was ich brauchte.";
const leak = "Der Deckel tropft, wenn die Flasche im Rucksack liegt.";
const reviews = [
  "Die Größe passt. " + line,
  "Absolut perfekt! " + line,
  "Super Produkt. " + leak,
];
const ramp = (t: number, a: number, d = 15) =>
  interpolate(t, [a, a + d], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
const logo = (
  <Img src={staticFile("brands/openai.svg")} style={{ width: 84 }} />
);
const label = {
  fontSize: 29,
  letterSpacing: 4,
  textTransform: "uppercase" as const,
};
const panel = {
  background: "linear-gradient(135deg,#362b16,#17130c)",
  border: "2px solid #806436",
  borderRadius: 38,
  boxShadow: "0 20px 50px #0005",
};
const sheet = {
  background: paper,
  color: ink,
  padding: 55,
  borderRadius: 36,
  fontSize: 56,
  lineHeight: 1.32,
  boxShadow: "0 30px 60px #0006",
};
const row = { display: "flex", alignItems: "center", gap: 22 };
const example = (
  <div style={{ ...row, ...label, color: "#88601b", marginBottom: 34 }}>
    <Quote fill="currentColor" size={38} />
    Beispiel
  </div>
);
const marked = (s: string) =>
  s.split("*").map((w, i) => (
    <span key={i} style={{ color: i === 1 ? gold : undefined }}>
      {w}
    </span>
  ));
const cursor = (x: number, y: number) => (
  <MousePointer2
    size={100}
    fill="white"
    stroke={ink}
    style={{
      position: "absolute",
      top: y,
      left: x,
      filter: "drop-shadow(0 8px 8px #0006)",
    }}
  />
);
const stamp = (s: string, p: number) => (
  <div
    style={{
      position: "absolute",
      right: 30,
      bottom: -65,
      border: "10px double",
      borderRadius: 20,
      color: "#99341c",
      background: paper,
      padding: "10px 30px",
      fontSize: 66,
      opacity: p,
      transform: "rotate(-9deg) scale(" + (2 - p) + ")",
    }}
  >
    {s}
  </div>
);
export const LiveVisualStage = ({ frame: f }: { frame: number }) => {
  const n = starts.filter((a) => a <= f).length - 1,
    t = f - starts[n];
  const p = (a: number, d?: number) => ramp(t, a, d);
  const grid = n === 0 || n === 9;
  const stars = (size: number, count = 5) => (
    <div style={{ ...row, justifyContent: "center", gap: size * 0.13 }}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fly = n === 1 ? p(4 + i * 3, 40) : 0;
        return (
          <Star
            key={i}
            size={size}
            strokeWidth={1.4}
            color={i < count ? gold : "#827353"}
            fill={i < count ? gold : "none"}
            style={{
              filter: "drop-shadow(0 0 25px #ffae0055)",
              transform:
                "translate(" +
                (i - 2) * fly * 30 +
                "px," +
                -fly * (225 - Math.abs(i - 2) * 85) +
                "px) rotate(" +
                (i - 2) * fly * 19 +
                "deg) scale(" +
                (n === 7 && i < 3
                  ? 1 + 0.22 * Math.sin(Math.PI * p(24 + 4 * i, 12))
                  : 1) +
                ")",
            }}
          />
        );
      })}
    </div>
  );
  const reveal = p(77, 23);
  const transition = Math.max(
    ...[repeat, details, rating, outro].map((a) =>
      Math.max(0, 1 - Math.abs(f - a) / 10),
    ),
  );
  const pop = 1 + 0.09 * Math.sin(Math.PI * p(2, 12));
  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at 50% 40%,#1F1909,#090805 78%)",
        color: "white",
        fontFamily: "Plus Jakarta Sans",
        fontWeight: 800,
      }}
    >
      <div
        style={{
          ...row,
          ...label,
          position: "absolute",
          top: 98,
          left: 65,
          right: 65,
          color: gold,
        }}
      >
        {data.tag}
        <div style={{ flex: 1, height: 2, background: "#786134" }} />
        <span style={{ color: paper, letterSpacing: 1, textTransform: "none" }}>
          @updaite.ki
        </span>
      </div>
      {!grid && (
        <div style={{ position: "absolute", top: 235, left: 65, right: 65 }}>
          <div style={{ ...label, color: gold }}>0{n} / 08</div>
          <div style={{ fontSize: 83, letterSpacing: -4, marginTop: 16 }}>
            {
              [
                "",
                "Alles echt?",
                "Texte kopieren",
                "Gleiche Sätze",
                "Werbesprache",
                "Im Vergleich",
                "Original prüfen",
                "Drei Sterne",
                "Dein Haken",
              ][n]
            }
          </div>
        </div>
      )}
      <div
        style={{
          position: "absolute",
          top: 450,
          height: 942,
          left: 65,
          right: 65,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 42,
        }}
      >
        {n === 1 && (
          <div
            style={{
              ...panel,
              padding: "85px 0",
              textAlign: "center",
              position: "relative",
            }}
          >
            <div style={{ marginTop: 90 }}>{stars(132)}</div>
            <div
              style={{
                fontSize: 355,
                lineHeight: 1.15,
                transform:
                  "perspective(900px) rotateX(" + 90 * (1 - p(28, 26)) + "deg)",
                color: paper,
              }}
            >
              ?
            </div>
            <div style={{ ...label, color: gold }}>Beispiel</div>
          </div>
        )}
        {n === 2 && (
          <>
            {reviews.map((s, i) => (
              <div key={s} style={{ ...sheet, fontSize: 36, padding: 28 }}>
                <span style={{ color: "#865a11" }}>Beispiel · </span>
                <span
                  style={{
                    background:
                      "linear-gradient(90deg,#ffda79 " +
                      100 * p(20 + i * 17, 17) +
                      "%,transparent 0)",
                  }}
                >
                  {s}
                </span>
              </div>
            ))}
            <div style={{ ...panel, ...row, padding: 35, fontSize: 36 }}>
              {logo}
              <div style={{ flex: 1 }}>
                {t < 93
                  ? "Nachricht an ChatGPT"
                  : reviews.map((s, i) => (
                      <div
                        key={i}
                        style={{ fontSize: 24, opacity: p(93 + i * 5, 6) }}
                      >
                        {s}
                      </div>
                    ))}
              </div>
              <ArrowUp size={60} />
            </div>
            {cursor(
              190 + 500 * p(18, 55),
              105 + 434 * p(20, 54) + 205 * p(74, 19),
            )}
          </>
        )}
        {n === 3 && (
          <>
            {["Die Größe passt.", "Absolut perfekt!"].map((s, i) => (
              <div
                key={s}
                style={{
                  ...sheet,
                  fontSize: 49,
                  transform:
                    "translateX(" + (1 - p(0, 44)) * (i ? 340 : -340) + "px)",
                }}
              >
                {example}
                {s}
                <br />
                <span
                  style={{
                    background:
                      "linear-gradient(90deg," +
                      gold +
                      " " +
                      100 * p(43 + i * 27, 28) +
                      "%,transparent 0)",
                  }}
                >
                  {line}
                </span>
              </div>
            ))}
            <div
              style={{
                ...row,
                color: gold,
                fontSize: 58,
                justifyContent: "center",
                transform:
                  "scale(" + (1 + 0.12 * Math.sin(Math.PI * p(97))) + ")",
              }}
            >
              <Copy size={60} />
              {t < 70
                ? "0 Fundstellen"
                : t < 97
                  ? "1 Fundstelle"
                  : "2 Fundstellen"}
            </div>
          </>
        )}
        {n === 4 && (
          <div style={{ ...sheet, position: "relative", paddingBottom: 145 }}>
            {example}
            <div
              style={{
                fontSize: 150,
                letterSpacing: -8,
                lineHeight: 1.08,
                transform: "scale(" + (0.75 + 0.25 * p(0, 30)) + ")",
              }}
            >
              Absolut
              <br />
              perfekt!
            </div>
            {stamp("Werbesprache?", p(42, 6))}
          </div>
        )}
        {n === 5 && (
          <div style={{ ...row, alignItems: "stretch" }}>
            {["Super Produkt", leak].map((s, i) => (
              <div
                key={s}
                style={{
                  ...sheet,
                  width: 464,
                  boxSizing: "border-box",
                  padding: 38,
                  height: 750,
                  fontSize: 51,
                  letterSpacing: -1.6,
                  transform:
                    "perspective(1400px) rotateY(" +
                    (1 - p(i * 30, 29)) * 90 +
                    "deg)",
                }}
              >
                {example}
                <div style={{ height: 490 }}>
                  {i ? (
                    <>
                      <span style={{ background: gold }}>
                        Der Deckel tropft,
                      </span>{" "}
                      wenn die Flasche im Rucksack liegt.
                    </>
                  ) : (
                    s
                  )}
                </div>
                <div
                  style={{
                    ...label,
                    borderTop: "2px solid #b09968",
                    paddingTop: 28,
                  }}
                >
                  {i ? "Konkret" : "Pauschal"}
                </div>
              </div>
            ))}
          </div>
        )}
        {n === 6 && (
          <>
            <div
              style={{
                ...row,
                ...panel,
                position: "relative",
                fontSize: 43,
                padding: 14,
                gap: 0,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  background: gold,
                  width: 459,
                  height: 90,
                  borderRadius: 25,
                  left: 14 + 459 * reveal,
                }}
              />
              {["Fundstelle", "Original"].map((s, i) => (
                <div
                  key={s}
                  style={{
                    position: "relative",
                    width: "50%",
                    lineHeight: "90px",
                    textAlign: "center",
                    color: i === Math.round(reveal) ? ink : "white",
                  }}
                >
                  {s}
                </div>
              ))}
            </div>
            <div style={{ ...sheet, position: "relative", paddingBottom: 110 }}>
              {example}
              <div style={{ opacity: reveal }}>Die Größe passt.</div>
              <span style={{ background: gold }}>{line}</span>
              <div style={{ opacity: reveal }}>
                Auf dem Rad kann ich die Flasche mit einer Hand öffnen.
              </div>
              {stamp("Hinweis", p(177, 6))}
            </div>
          </>
        )}
        {(n === 7 || n === 8) && (
          <div style={{ opacity: n === 8 ? 1 - p(54, 18) : 1 }}>
            {stars(140, n === 8 || t >= 27 ? 3 : 0)}
            <div
              style={{
                ...sheet,
                marginTop: 80,
                transform:
                  "translateX(" +
                  (n === 7 ? 1050 * (1 - p(31, 23)) : 0) +
                  "px)",
              }}
            >
              {example}
              <div style={{ fontWeight: 600, marginBottom: 18 }}>
                Die Flasche ist leicht.
              </div>
              <span style={{ background: n === 8 ? gold : "transparent" }}>
                {leak}
              </span>
            </div>
            {n === 7 && cursor(700 - 240 * p(0, 27), 245 + 60 * p(27, 30))}
          </div>
        )}
      </div>
      {(grid || n === 8) && (
        <div
          style={{
            position: "absolute",
            top: 206,
            left: 65,
            right: 65,
            textAlign: "center",
          }}
        >
          <div style={{ opacity: grid ? 1 : p(66) }}>
            {n === 0 ? (
              stars(88)
            ) : (
              <div style={{ fontSize: 67, color: gold }}>Deine Checkliste</div>
            )}
            <div
              style={{
                fontSize: 48,
                lineHeight: 1.2,
                margin: "26px 0 44px",
                letterSpacing: -1,
              }}
            >
              {marked(data.subHeadline)}
            </div>
          </div>
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}
          >
            {data.cards.map((c, i) => {
              const Icon = icons[i],
                a = grid ? 1 : p(54 + i * 2, 21);
              return (
                <div
                  key={c.title}
                  style={{
                    ...panel,
                    height: 265,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: a,
                    transform:
                      "translateX(" + (1 - a) * (i % 2 ? 600 : -600) + "px)",
                  }}
                >
                  {i ? <Icon size={81} color={gold} strokeWidth={1.8} /> : logo}
                  <div
                    style={{
                      fontSize: 43,
                      letterSpacing: -1.8,
                      margin: "15px 0 8px",
                    }}
                  >
                    {c.title}
                  </div>
                  <div
                    style={{ fontSize: 27, fontWeight: 600, color: "#ebdeca" }}
                  >
                    {marked(c.description)}
                  </div>
                </div>
              );
            })}
          </div>
          {n === 9 && (
            <div
              style={{
                ...row,
                justifyContent: "center",
                background: gold,
                color: ink,
                fontSize: 56,
                borderRadius: 75,
                height: 132,
                marginTop: 40,
                transform:
                  "scale(" + (1 + 0.05 * Math.sin(Math.PI * p(0, 18))) + ")",
              }}
            >
              <Bookmark fill={ink} size={58} />
              Speichern & folgen
            </div>
          )}
        </div>
      )}
      <Img
        src={staticFile("avatar.png")}
        style={{ position: "absolute", bottom: 0, right: -60, width: 510 }}
      />
      <div
        style={{
          position: "absolute",
          left: 58,
          bottom: 175,
          width: 670,
          fontSize: 56,
          letterSpacing: -1.8,
          lineHeight: 1.55,
          textShadow: "0 3px 12px black",
        }}
      >
        {captions[n].split("*").map((s, i) =>
          i === 1 ? (
            <span
              key={i}
              style={{
                display: "inline-block",
                textWrap: "balance",
                boxSizing: "border-box",
                maxWidth: "100%",
                width: "fit-content",
                border: "4px solid " + gold,
                borderRadius: 19,
                padding: "0 12px",
                lineHeight: 1.32,
                transformOrigin: "left",
                transform: "scale(" + pop + ")",
                background: "#1F1909",
              }}
            >
              {s}
            </span>
          ) : (
            s
          ),
        )}
      </div>
      {transition > 0 && (
        <AbsoluteFill
          style={{
            backgroundImage:
              "radial-gradient(circle,#197aff " +
              transition * 34 +
              "px,transparent " +
              (transition * 34 + 1) +
              "px)",
            backgroundSize: "46px 46px",
            opacity: Math.min(1, transition * 3),
          }}
        />
      )}
    </AbsoluteFill>
  );
};
