import { KeywordText } from "./components/KeywordText";
import { resolveBrandLogo } from "./components/brandLogo";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  Img,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  AudioLines,
  MessageSquare,
  Image,
  Layers,
  ListChecks,
  Send,
  Bookmark,
  BrainCircuit,
  Clock,
  CalendarDays,
  Mail,
  Workflow,
  FileText,
  Sparkles,
} from "lucide-react";
import { LiveVisualStage } from "./components/LiveVisualStage";
import episode from "./data/episode";

export const coverFrames = 54;
export const outroFrames = 126;
const gold = "#FBBF24";
const gray = "#9CA3AF";
const icons = new Map(
  Object.entries({
    AudioLines,
    MessageSquare,
    Image,
    Layers,
    ListChecks,
    Send,
    BrainCircuit,
    Clock,
    CalendarDays,
    Mail,
    Workflow,
    FileText,
    Sparkles,
  }),
);
const pill = {
  display: "flex",
  alignItems: "center",
  gap: 14,
  border: "1.5px solid #f59e0b52",
  background: "rgba(245,158,11,.08)",
  borderRadius: 60,
  color: gold,
  padding: "10px 22px",
  fontWeight: 700,
};
const heading = {
  position: "absolute",
  top: 230,
  left: 70,
  width: 940,
  textWrap: "balance",
  fontSize: 86,
  lineHeight: 1.06,
  fontWeight: 800,
} as const;

function highlight(text: string, color = gold) {
  return text.split(/\*([^*]+)\*/g).map((part, i) =>
    i % 2 ? (
      <span key={i} style={{ color, whiteSpace: "nowrap" }}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}

function Overview({ outro }: { outro: boolean }) {
  const count = episode.cards.length;
  const columns = Math.min(2, count);
  const rows = Math.ceil(count / columns);
  const scale = Math.min(1, 450 / (rows * 156 - 18));
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: outro ? 743 : 878,
        width: columns * 480 - 20,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "18px 20px",
        transform: "translate(-50%,-50%) scale(" + scale + ")",
      }}
    >
      {episode.cards.map((card, i) => {
        const Icon = icons.get(card.icon) ?? Sparkles;
        const logo = resolveBrandLogo(card.brand);
        return (
          <div
            key={i}
            style={{
              width: 460,
              height: 138,
              boxSizing: "border-box",
              position: "relative",
              display: "flex",
              alignItems: "center",
              padding: "0 22px",
              gap: 22,
              borderRadius: 24,
              border: "1.5px solid " + (outro ? "#F59E0B" : "#f59e0b65"),
              background:
                "radial-gradient(ellipse at 12% 10%,#f59e0b21,transparent 70%),#12100B",
              boxShadow: outro
                ? "0 0 24px #f59e0b33"
                : "inset 0 1px 0 #ffffff0a",
            }}
          >
            <span
              style={{
                position: "absolute",
                top: 14,
                right: 18,
                color: gold,
                fontSize: 17,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div
              style={{
                display: "grid",
                placeItems: "center",
                width: 76,
                flexShrink: 0,
                color: logo?.color ?? gold,
                filter: "drop-shadow(0 0 10px " + (logo?.color ?? gold) + "55)",
              }}
            >
              {logo ? (
                <svg
                  style={{ overflow: "visible" }}
                  width={64}
                  height={64}
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-label={card.title}
                >
                  <path d={logo.path} />
                </svg>
              ) : (
                <Icon size={56} />
              )}
            </div>
            <div style={{ maxWidth: 308 }}>
              <div
                style={{
                  fontSize: Math.min(32, 395 / card.title.length),
                  marginBottom: 8,
                }}
              >
                {card.title}
              </div>
              <div
                style={{
                  fontSize: 21,
                  fontWeight: 600,
                  color: gray,
                  lineHeight: 1.55,
                  textWrap: "balance",
                }}
              >
                <KeywordText text={card.description} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const amber = "#F59E0B";
function smooth(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}
export function OrbitReel({ cardFrames }: { cardFrames: number }) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const outro = frame >= durationInFrames - outroFrames;
  const cover = frame < coverFrames;
  const active = outro
    ? episode.cards.length
    : Math.floor((frame - coverFrames) / cardFrames);
  const elapsed = frame - coverFrames - active * cardFrames;
  const ease = (age: number, duration: number) =>
    age <= 0
      ? 0
      : age >= duration
        ? 1
        : spring({
            frame: age,
            fps,
            durationInFrames: duration,
            config: { damping: 20, stiffness: 150, overshootClamping: true },
          });
  const rise = (amount: number, distance: number) => ({
    opacity: amount,
    transform: "translateY(" + distance * (1 - amount) + "px)",
  });
  // Three frames out, three frames in. Titles never share a frame.
  const halfCut = 3;
  const introEnd = frame - coverFrames;
  const outroStart = durationInFrames - outroFrames;
  const orbit =
    smooth((introEnd + halfCut) / 6) *
    smooth((outroStart - frame + halfCut) / 6);
  const titleOpacity = smooth(
    Math.min(elapsed, cardFrames - elapsed) / halfCut,
  );
  const phaseFrames = cardFrames / 3;
  const phase = Math.floor(elapsed / phaseFrames);
  const phaseTime = elapsed - phase * phaseFrames;
  const accent = amber;
  const ctaPop = outro
    ? spring({
        frame: elapsed,
        fps,
        durationInFrames: 18,
        config: { damping: 14, stiffness: 190 },
      })
    : 0;
  const captionIn = ease(phaseTime, 6);
  const captionOut = smooth((phaseFrames - phaseTime) / halfCut);
  return (
    <AbsoluteFill
      style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontStyle: "normal",
        letterSpacing: "-0.03em",
        fontWeight: 800,
        color: "#FFFFFF",
        whiteSpace: "pre-line",
        background:
          "radial-gradient(ellipse 75% 47% at 50% 77%,#1F1909,transparent),#090805",
      }}
    >
      {episode.cards.flatMap((card, i) =>
        card.captions.map((_, j) => {
          const start =
            coverFrames + i * cardFrames + Math.round(j * phaseFrames);
          return (
            <Sequence
              key={start}
              from={start}
              durationInFrames={Math.ceil(fps * (j === 0 ? 0.35 : 0.08))}
              layout="none"
            >
              <Audio
                src={staticFile(
                  j === 0 ? "sounds/whoosh.wav" : "sounds/pop.wav",
                )}
                volume={j === 0 ? 0.28 : 0.2}
              />
            </Sequence>
          );
        }),
      )}
      <Sequence
        from={outroStart}
        durationInFrames={Math.ceil(0.55 * fps)}
        layout="none"
      >
        <Audio src={staticFile("sounds/chime.wav")} volume={0.32} />
      </Sequence>
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(#f59e0b09 1px,transparent 1px),linear-gradient(90deg,#f59e0b09 1px,transparent 1px)",
          backgroundSize: "68px 68px",
          maskImage:
            "linear-gradient(transparent,#000 38%,#000 73%,transparent)",
        }}
      />
      <div
        style={{
          ...pill,
          color: accent,
          borderColor: accent,
          background: "color-mix(in srgb," + accent + " 8%,transparent)",
          position: "absolute",
          top: 150,
          left: 70,
          fontSize: 23,
        }}
      >
        <span
          style={{
            width: 11,
            height: 11,
            borderRadius: "50%",
            background: accent,
            boxShadow: "0 0 14px " + accent,
          }}
        />
        {episode.tag}
      </div>
      <AbsoluteFill
        style={{
          opacity: smooth(-introEnd / halfCut),
        }}
      >
        <div style={heading}>{highlight(episode.headline)}</div>
        <div
          style={{
            position: "absolute",
            left: 70,
            top: 516,
            width: 900,
            textWrap: "balance",
            fontSize: 36,
            fontWeight: 600,
            color: gray,
            lineHeight: 1.36,
          }}
        >
          {highlight(episode.subHeadline)}
        </div>
      </AbsoluteFill>
      {!cover && !outro && (
        <div
          style={{
            ...heading,
            opacity: titleOpacity,
            fontSize: 62,
            color: accent,
          }}
        >
          {episode.cards[active].title}
        </div>
      )}
      {outro && (
        <AbsoluteFill
          style={{
            ...rise(ease(elapsed, halfCut), 18),
          }}
        >
          <div style={heading}>{highlight(episode.outroTitle)}</div>
          <div
            style={{
              ...pill,
              position: "absolute",
              top: 1008,
              left: "50%",
              transform: `translateX(-50%) scale(${0.78 + 0.22 * ctaPop})`,
              width: 690,
              boxSizing: "border-box",
              justifyContent: "center",
              whiteSpace: "nowrap",
              letterSpacing: "-0.01em",
              padding: "22px 54px",
              background: "linear-gradient(135deg,#FBBF24 0%,#F59E0B 100%)",
              borderRadius: 999,
              color: "#090805",
              fontWeight: 800,
              boxShadow: "0 12px 32px rgba(245, 158, 11, 0.45)",
              fontSize: 36,
            }}
          >
            <Bookmark size={34} strokeWidth={2.5} />
            Speichern &amp; folgen
          </div>
        </AbsoluteFill>
      )}

      {episode.cards.map((_, i) => {
        const time = frame - coverFrames - i * cardFrames;
        if (time < 0 || time >= cardFrames) return null;
        const opacity = titleOpacity;
        return (
          <AbsoluteFill
            key={i}
            style={{
              opacity,
              transformOrigin: "540px 790px",
              transform: "scale(" + (0.88 + 0.12 * opacity) + ")",
            }}
          >
            <LiveVisualStage
              accent={accent}
              index={i}
              time={time}
              phaseFrames={phaseFrames}
              Icon={icons.get(episode.cards[i].icon) ?? Sparkles}
            />
          </AbsoluteFill>
        );
      })}
      {(cover || outro) && (
        <AbsoluteFill
          style={{
            opacity: cover
              ? smooth(-introEnd / halfCut)
              : smooth(elapsed / halfCut),
          }}
        >
          <Overview outro={outro} />
        </AbsoluteFill>
      )}
      <div
        style={{
          position: "absolute",
          right: 30,
          bottom: 160,
          width: 535,
          height: 660,
          transformOrigin: "bottom right",
          transform: "scale(0.94)",
          background:
            "radial-gradient(ellipse closest-side, " +
            accent +
            "21, transparent)",
          maskImage: "linear-gradient(black 68%,transparent 100%)",
        }}
      >
        <Img
          src={staticFile("avatar.png")}
          style={{
            height: 660,
            width: "100%",
            objectFit: "cover",
            maskImage:
              "linear-gradient(90deg,transparent,black 22%,black 90%,transparent)",
          }}
        />
      </div>
      {!cover && !outro && (
        <div
          style={{
            position: "absolute",
            ...rise(captionIn, 18),
            opacity: orbit * captionIn * captionOut,
            bottom: 365,
            left: 70,
            textAlign: "left",
            width: "51%",
            maxWidth: 610,
            textWrap: "balance",
            boxSizing: "border-box",
            background: "rgba(14, 12, 8, 0.88)",
            border: "1px solid rgba(251, 191, 36, 0.45)",
            borderRadius: 24,
            padding: "20px 26px",
            boxShadow: "0 14px 34px rgba(0,0,0,0.65)",
            fontSize: 46,
            lineHeight: 1.18,
            fontWeight: 800,
            textShadow: "0 3px 4px #000, 0 6px 16px #000, 0 0 24px #000",
          }}
        >
          <div
            style={{
              width: "100%",
              height: 7,
              borderRadius: 8,
              background: "#ffd26a35",
              marginTop: -12,
              marginBottom: 16,
            }}
          >
            <div
              style={{
                height: "100%",
                borderRadius: 8,
                transformOrigin: "left",
                transform: `scaleX(${phaseTime / (phaseFrames - 1)})`,
                background: "linear-gradient(90deg, #e79112, #ffca43, #fff1ad)",
                boxShadow: "0 0 12px #fbbf24a6",
              }}
            />
          </div>
          <KeywordText
            text={episode.cards[active].captions[phase].text}
            age={phaseTime}
          />
        </div>
      )}
    </AbsoluteFill>
  );
}
