import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import {
  AbsoluteFill,
  Img,
  interpolateColors,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  AudioLines,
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
import episode from "./data/episode.json";

export const coverFrames = 45;
export const outroFrames = 60;
const gold = "#FBBF24";
const gray = "#9CA3AF";
const icons = new Map(
  Object.entries({
    AudioLines,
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
  fontSize: 86,
  lineHeight: 1.06,
  fontWeight: 800,
} as const;

function highlight(text: string) {
  return text.split(/\*([^*]+)\*/g).map((part, i) =>
    i % 2 ? (
      <span key={i} style={{ color: gold }}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}

function TechCard({
  index,
  focus,
  opacity,
}: {
  index: number;
  focus: number;
  opacity: number;
}) {
  const card = episode.cards[index];
  const Icon = icons.get(card.icon) ?? Sparkles;
  return (
    <div
      style={{
        position: "relative",
        width: 295,
        height: 330,
        boxSizing: "border-box",
        borderRadius: 24,
        backgroundColor: "#12100B",
        backgroundImage:
          "radial-gradient(ellipse at 50% 20%,rgba(245,158,11," +
          (0.08 + 0.11 * focus) +
          "),transparent 68%)",
        border: "1.5px solid",
        borderColor: interpolateColors(
          focus,
          [0, 1],
          ["rgba(245,158,11,.22)", "#F59E0B"],
        ),
        boxShadow:
          "inset 0 1px 0 #ffffff0a,0 0 36px rgba(245,158,11," +
          0.24 * focus +
          ")",
        opacity,
        transformOrigin:
          index === 0 ? "left center" : index === 2 ? "right center" : "center",
        transform: "scale(" + (1 + 0.04 * focus) + ")",
        display: "flex",
        alignItems: "center",
        flexDirection: "column",
        textAlign: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: 17,
          top: 17,
          width: 38,
          height: 38,
          display: "grid",
          placeItems: "center",
          background: "#090805",
          border: "1px solid #f59e0b35",
          borderRadius: 10,
          fontSize: 19,
          color: gold,
        }}
      >
        {index + 1}
      </div>
      <div
        style={{
          marginTop: 53,
          height: 88,
          width: 88,
          display: "grid",
          placeItems: "center",
          borderRadius: 26,
          color: gold,
          background: "#f59e0b0d",
          border: "1px solid #f59e0b26",
        }}
      >
        <Icon
          size={54}
          strokeWidth={2.2}
          style={{ filter: "drop-shadow(0 0 12px #f59e0b55)" }}
        />
      </div>
      <div style={{ fontWeight: 700, fontSize: 28, marginTop: 23 }}>
        {card.title}
      </div>
      <div
        style={{
          marginTop: 14,
          fontWeight: 600,
          fontSize: 20,
          lineHeight: 1.4,
          color: gray,
          width: 250,
        }}
      >
        {card.description}
      </div>
    </div>
  );
}

export function OrbitReel({ cardFrames }: { cardFrames: number }) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const outro = frame >= durationInFrames - outroFrames;
  const active = Math.floor((frame - coverFrames) / cardFrames);
  const cover = frame < coverFrames;
  const elapsed = outro
    ? frame - durationInFrames + outroFrames
    : (frame - coverFrames) % cardFrames;
  const progress = cover
    ? 0
    : spring({
        frame: elapsed,
        fps,
        durationInFrames: Math.min(14, cardFrames),
        config: { damping: 20, stiffness: 180, overshootClamping: true },
      });
  const breathing =
    1 + 0.0075 * (1 - Math.cos((2 * Math.PI * frame) / (fps * 4)));
  const closing = outro ? progress : 0;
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
            background: gold,
            boxShadow: "0 0 14px #f59e0b88",
          }}
        />
        {episode.tag}
      </div>
      <AbsoluteFill style={{ opacity: 1 - closing }}>
        <div style={heading}>{highlight(episode.headline)}</div>
        <div
          style={{
            position: "absolute",
            left: 70,
            top: 560,
            width: 900,
            fontSize: 36,
            fontWeight: 600,
            color: gray,
            lineHeight: 1.36,
          }}
        >
          {highlight(episode.subHeadline)}
        </div>
      </AbsoluteFill>
      {outro && (
        <AbsoluteFill
          style={{
            opacity: closing,
            transform: "translateY(" + 18 * (1 - closing) + "px)",
          }}
        >
          <div style={heading}>{highlight(episode.outroTitle)}</div>
          <div
            style={{
              ...pill,
              position: "absolute",
              top: 575,
              left: 70,
              padding: "16px 28px",
              fontSize: 32,
            }}
          >
            <Bookmark size={32} />
            Speichern &amp; folgen
          </div>
        </AbsoluteFill>
      )}
      <div
        style={{
          position: "absolute",
          top: 760,
          left: 70,
          display: "flex",
          gap: 26,
        }}
      >
        {episode.cards.map((_, i) => {
          const previous = i === active - 1 ? 1 : 0;
          const target = outro || i === active ? 1 : 0;
          const focus = previous + (target - previous) * progress;
          const dim = cover ? 0 : active === 0 ? progress : 1;
          return (
            <TechCard
              key={i}
              index={i}
              focus={focus}
              opacity={1 - 0.45 * (dim - focus)}
            />
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          right: 30,
          bottom: 160,
          width: 535,
          height: 660,
          transformOrigin: "bottom center",
          transform: "scale(" + breathing + ")",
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
            filter: "drop-shadow(0 0 24px #f59e0b20)",
          }}
        />
      </div>
      {!cover && !outro && (
        <div
          style={{
            position: "absolute",
            bottom: 240,
            left: 70,
            textAlign: "left",
            width: 540,
            fontSize: 34,
            lineHeight: 1.36,
            fontWeight: 700,
          }}
        >
          {highlight(episode.cards[active].caption)}
        </div>
      )}
    </AbsoluteFill>
  );
}
