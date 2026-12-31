import "@fontsource/plus-jakarta-sans/latin-600.css";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import {
  Bookmark,
  Copy,
  Lightbulb,
  Check,
  CircleCheck,
  X,
  TriangleAlert,
  ArrowRight,
  CircleHelp,
  Sparkle,
} from "lucide-react";
import { Decor, gold } from "./LiveVisualStage";
import { resolveBrandLogo } from "./brandLogo";
import type { CSSProperties } from "react";

export const carousel = {
  tag: "CLAUDE PROMPTS",
  brand: "Claude",
  headline: ["4 Prompts", "für deinen", "Alltag"],
  outro: { title: "Alle 4 Prompts *im Überblick*" },
  slides: [
    {
      category: "E-Mails",
      title: "E-Mails in 5 Sekunden beantworten",
      short: "E-Mails beantworten",
      prompt:
        "Beantworte diese E-Mail professionell, freundlich und maximal kurz. Fasse das Anliegen in einem Satz zusammen und schlage [Termin / nächsten Schritt] vor:\n\n[E-MAIL HIER EINFÜGEN]",
      tip: "Ergänze „Maximal 4 Sätze“, wenn du ultraknappe Antworten willst.",
    },
    {
      category: "Dokumente",
      title: "Lange PDFs & Texte sofort verstehen",
      short: "PDFs verstehen",
      prompt:
        "Fasse diesen Text in 5 klaren Stichpunkten zusammen. Liste danach alle versteckten Kosten, Fristen oder Risiken auf, auf die ich achten muss:\n\n[TEXT ODER PDF EINFÜGEN]",
      tip: "Perfekt vor dem Unterschreiben von Verträgen oder Versicherungen.",
    },
    {
      category: "Struktur",
      title: "Chaos-Notizen in fertigen Plan verwandeln",
      short: "Notizen ordnen",
      prompt:
        "Sortiere diese unsortierten Gedanken nach Priorität, streiche Doppelungen und erstelle mir daraus einen konkreten Schritt-für-Schritt-Plan für heute:\n\n[STICHPUNKTE EINFÜGEN]",
      tip: "Ideal direkt nach einem langen Meeting oder einer Sprachmemo.",
    },
    {
      category: "Entscheidungen",
      title: "Schwierige Entscheidungen glasklar abwägen",
      short: "Entscheidungen abwägen",
      prompt:
        "Ich stehe vor folgender Entscheidung: [THEMA]. Nenne mir die 3 stärksten Vorteile, die 3 größten Risiken und eine Frage, die ich mir vorher stellen sollte.",
      tip: "Hilft bei teuren Käufen, Jobwechseln oder Projektideen.",
    },
  ],
};
type Data = typeof carousel;
const line = "2px solid rgba(245,208,97,.35)";
const row: CSSProperties = { display: "flex", alignItems: "center", gap: 24 };
const label: CSSProperties = {
  ...row,
  color: gold,
  fontSize: 26,
  letterSpacing: 3,
  textTransform: "uppercase",
};
const box: CSSProperties = {
  background: "#100e0cd9",
  border: line,
  borderRadius: 36,
  padding: 48,
};
const rule = <div style={{ flex: 1, borderTop: line }} />;
const number = (n: number) => String(n).padStart(2, "0");
function highlight(text: string) {
  return text.split(/(\[[^\]]+\]|\*+[^*]+\*+)/g).map((part, i) =>
    i % 2 ? (
      <span key={i} style={{ color: gold, fontWeight: 800 }}>
        {part.replaceAll("*", "")}
      </span>
    ) : (
      part
    ),
  );
}
function Brush({ color, id }: { color: string; id: string }) {
  return (
    <svg
      viewBox="0 0 800 160"
      preserveAspectRatio="none"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        overflow: "visible",
      }}
    >
      <defs>
        <filter id={id}>
          <feTurbulence
            baseFrequency=".025 .42"
            numOctaves="3"
            seed="15"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="25"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
      <g fill={color} filter={"url(#" + id + ")"}>
        <path d="M37 9 Q280 0 772 6 L793 14 769 24 790 44 771 60 785 95 772 122 793 146 Q430 151 15 156 L32 143 7 134 28 115 10 101 26 63 13 40 44 30 18 23Z" />
        {Array.from({ length: 65 }, (_, i) => (
          <path
            key={i}
            opacity=".65"
            d={
              "M" +
              ((i * 11) % 30) +
              " " +
              (i * 2.35 + 5) +
              "h" +
              (790 - ((i * 17) % 35)) +
              "l-180 2Z"
            }
          />
        ))}
      </g>
    </svg>
  );
}
function Motif({ data }: { data: Data }) {
  const logo = resolveBrandLogo(data.brand);
  const topic = data.headline.join(" ");
  const icon = /zeit/i.test(topic)
    ? "uhr"
    : /produktiv|plan/i.test(topic)
      ? "kalender-3d"
      : /finanz/i.test(topic)
        ? "geld"
        : /entscheid/i.test(topic)
          ? "waage"
          : "dokument";
  return (
    <div
      style={{
        width: 322,
        height: 360,
        position: "relative",
        display: "grid",
        placeItems: "center",
      }}
    >
      {[-16, 4, 18].map((angle) => (
        <div
          key={angle}
          style={{
            position: "absolute",
            width: 312,
            height: 138,
            border: line,
            borderRadius: "50%",
            transform: "rotate(" + angle + "deg)",
          }}
        />
      ))}
      <div
        style={{
          position: "relative",
          width: 222,
          height: 222,
          borderRadius: 54,
          display: "grid",
          placeItems: "center",
          border: "2px solid rgba(212,175,55,.45)",
          background: "linear-gradient(145deg,#19140f,#090807)",
          boxShadow: "inset 0 3px 6px #ffffff18,0 12px 30px #0008",
        }}
      >
        {logo ? (
          <svg width="155" viewBox="0 0 24 24">
            <path d={logo.path} fill={logo.color} />
          </svg>
        ) : (
          <Img
            src={staticFile("icons/" + icon + ".png")}
            style={{ width: 212, height: 212, objectFit: "contain" }}
          />
        )}
      </div>
    </div>
  );
}
function Cover({ data }: { data: Data }) {
  const topic = data.headline.join(" ");
  const SymbolIcon = /fehler|nicht funktioniert/i.test(topic)
    ? X
    : /warn|risik/i.test(topic)
      ? TriangleAlert
      : /myth|frage/i.test(topic)
        ? CircleHelp
        : /tipp/i.test(topic)
          ? ArrowRight
          : /news/i.test(topic)
            ? Sparkle
            : Check;
  const items = data.slides.map((s) => s.short || s.title);
  const size = Math.min(
    44,
    Math.floor(960 / Math.max(...items.map((t) => t.length))),
    320 / items.length,
  );
  return (
    <>
      <div
        style={{
          ...label,
          position: "absolute",
          top: 88,
          left: 86,
          right: 86,
          fontSize: 29,
        }}
      >
        {data.tag}
        {rule}
      </div>
      {data.headline.map((value, i) => {
        const t = value.replaceAll("*", "");
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: [154, 330, 424][i],
              left: "50%",
              transform:
                "translateX(-50%) " +
                (i === 1 ? "skewX(-9deg)" : "rotate(-2deg)"),
              fontSize: Math.min([110, 108, 132][i], 1480 / t.length),
              letterSpacing: "-.045em",
              wordSpacing: ".06em",
              lineHeight: 1,
              padding: i === 1 ? 0 : "20px 110px 31px",
              whiteSpace: "nowrap",
              color: ["#090805", "white", "#F6C85F"][i],
              WebkitTextStroke: "1.5px currentColor",
            }}
          >
            {i !== 1 && (
              <Brush id={"brush" + i} color={i ? "#25221B" : "#F6C85F"} />
            )}
            <span style={{ position: "relative" }}>{t}</span>
            {i === 2 && (
              <div
                style={{
                  position: "absolute",
                  bottom: -29,
                  left: "10%",
                  width: "80%",
                  height: 15,
                  transform: "rotate(-3deg)",
                }}
              >
                <Brush id="swash" color="#F6C85F" />
              </div>
            )}
          </div>
        );
      })}
      <div
        style={{
          ...row,
          ...box,
          position: "absolute",
          top: 683,
          left: 50,
          right: 50,
          height: 440,
          padding: "0 24px",
          gap: 10,
          borderRadius: 60,
          background: "linear-gradient(145deg,#f5d06112,#09080580,#f5d0610c)",
          boxShadow: "inset 0 2px 6px #ffefc325,0 15px 40px #0004",
        }}
      >
        <Motif data={data} />
        <div
          style={{
            display: "grid",
            alignContent: "space-evenly",
            height: 380,
            flex: 1,
            fontSize: size,
            letterSpacing: "-.045em",
          }}
        >
          {items.map((t, i) => (
            <div key={i} style={{ ...row, gap: 14 }}>
              {/schritt|anleitung/i.test(topic) ? (
                <span style={{ color: gold }}>{number(i + 1)}</span>
              ) : (
                <SymbolIcon
                  style={{ flexShrink: 0 }}
                  size={size}
                  strokeWidth={4}
                  color={SymbolIcon === X ? "#F26B55" : gold}
                />
              )}
              {t}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
function Content({
  slide: s,
  index,
}: {
  slide: Data["slides"][number];
  index: number;
}) {
  return (
    <>
      <div style={{ ...label, height: 118 }}>
        <span style={{ fontSize: 114, letterSpacing: -6 }}>
          {number(index)}
        </span>
        {s.category}
        {rule}
      </div>
      <div
        style={{
          fontSize: 77,
          textWrap: "balance",
          lineHeight: 1.09,
          letterSpacing: "-.05em",
          margin: "35px 0 42px",
        }}
      >
        {s.title}
      </div>
      <div style={box}>
        <div style={label}>
          <Copy size={34} />
          Prompt{rule}
        </div>
        <div
          style={{
            fontSize: 42,
            fontWeight: 600,
            lineHeight: 1.46,
            marginTop: 30,
            whiteSpace: "pre-line",
            letterSpacing: "-.025em",
          }}
        >
          {highlight(s.prompt)}
        </div>
      </div>
      <div
        style={{
          ...row,
          ...box,
          padding: "20px 40px",
          height: 139,
          borderRadius: 90,
          background: "linear-gradient(110deg,#49340bbb,#261b0977)",
          fontSize: 31,
          marginTop: 34,
          fontWeight: 600,
        }}
      >
        <Lightbulb size={48} style={{ flexShrink: 0 }} color={gold} />
        {s.tip}
      </div>
    </>
  );
}
function Outro({ data }: { data: Data }) {
  const count = data.slides.length;
  return (
    <>
      <div
        style={{
          fontSize: 99,
          lineHeight: 1.12,
          letterSpacing: "-.055em",
          marginBottom: 46,
        }}
      >
        {highlight(data.outro.title.replace(/\d+/, String(count)))}
      </div>
      {data.slides.map((s, i) => (
        <div
          key={i}
          style={{
            ...row,
            height: Math.min(120, 484 / count),
            fontSize: Math.min(36, 184 / count),
            borderBottom: line,
            lineHeight: 1.24,
          }}
        >
          <span style={{ color: gold, fontSize: "1.28em", width: 78 }}>
            {number(i + 1)}
          </span>
          <div style={{ flex: 1 }}>{s.title}</div>
          <CircleCheck size={38} color={gold} />
        </div>
      ))}
      <div
        style={{
          ...box,
          marginTop: 40,
          padding: 40,
          background: "linear-gradient(120deg,#422e0db0,#20180b99)",
        }}
      >
        <div style={{ ...row, fontSize: 61, letterSpacing: "-.04em" }}>
          <Bookmark fill={gold} color={gold} size={60} />
          <span>
            Beitrag <span style={{ color: gold }}>speichern</span>
          </span>
        </div>
        <div style={{ marginTop: 24, fontSize: 35, fontWeight: 600 }}>
          Tippe unten rechts auf das Lesezeichen, damit du diese Prompts im
          Alltag sofort griffbereit hast.
        </div>
      </div>
    </>
  );
}
export function OrbitCarousel(data: Data) {
  const f = useCurrentFrame(),
    n = data.slides.length + 2,
    last = f === n - 1;
  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at 50% 42%,#1F1909,#090805 77%)",
        fontFamily: "Plus Jakarta Sans",
        fontWeight: 800,
        color: "white",
      }}
    >
      <AbsoluteFill style={{ opacity: 0.55 }}>
        <Decor f={0} />
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 30,
          border: line,
          borderRadius: 30,
        }}
      />
      {f === 0 ? (
        <Cover data={data} />
      ) : (
        <div style={{ position: "absolute", top: 88, left: 86, right: 86 }}>
          {last ? (
            <Outro data={data} />
          ) : (
            <Content slide={data.slides[f - 1]} index={f} />
          )}
        </div>
      )}
      <div
        style={{
          ...row,
          position: "absolute",
          left: 86,
          right: 86,
          bottom: 69,
          height: 80,
          paddingTop: 26,
          borderTop: line,
          fontSize: 32,
          justifyContent: "space-between",
        }}
      >
        <span>@updaite_ki</span>
        <div style={{ ...row, gap: 12 }}>
          <span style={{ color: gold }}>{f + 1}</span> / {n}{" "}
          {last ? (
            <Bookmark fill={gold} color={gold} size={36} />
          ) : (
            <span style={{ color: gold, letterSpacing: 4 }}>{">>>"}</span>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
}
