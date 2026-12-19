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
import episode from "./data/episode.json";

export const coverFrames = 90;
export const outroFrames = 90;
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

function highlight(text: string) {
  return text.split(/\*([^*]+)\*/g).map((part, i) =>
    i % 2 ? (
      <span key={i} style={{ color: gold, whiteSpace: "nowrap" }}>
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
  entrance,
  pulse,
}: {
  index: number;
  focus: number;
  entrance: number;
  pulse: number;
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
        opacity: opacity * entrance,
        transformOrigin:
          index === 0 ? "left center" : index === 2 ? "right center" : "center",
        transform:
          "translateY(" +
          35 * (1 - entrance) +
          "px) scale(" +
          (1 + 0.05 * focus) +
          ")",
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
          style={{
            transform: "scale(" + (1 + 0.12 * pulse) + ")",
            filter: "drop-shadow(0 0 12px #f59e0b55)",
          }}
        />
      </div>
      <div
        style={{
          fontWeight: 700,
          fontSize: card.title.length > 17 ? 25 : 28,
          marginTop: 23,
        }}
      >
        {card.title}
      </div>
      <div
        style={{
          marginTop: 14,
          fontWeight: 600,
          fontSize: 20,
          lineHeight: 1.4,
          color: gray,
          width: 260,
          textWrap: "balance",
        }}
      >
        {card.description}
      </div>
    </div>
  );
}

const camera = 1200;
const centerY = 645;
const tau = 2 * Math.PI;
function orbitPoint(angle: number) {
  const depth = Math.cos(angle);
  const z = 300 * depth;
  const projection = camera / (camera - z);
  return {
    x: 540 + 420 * Math.sin(angle) * projection,
    y: centerY + 290 * depth * projection,
    z,
    depth,
  };
}

function Energy({ frame }: { frame: number }) {
  return (
    <div
      style={{
        position: "absolute",
        left: 540,
        top: centerY,
        perspective: camera,
        transformStyle: "preserve-3d",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: -67,
          top: -67,
          width: 134,
          height: 134,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 34% 30%,#fff 0%,#fff6b8 9%,#fbbf24 28%,#ec8400 52%,#692900 74%,#ffb300 95%)",
          boxShadow:
            "inset -6px -9px 18px #ffa300, inset 3px 4px 7px white,0 0 30px #ffae00,0 0 95px #f59e0b99,0 0 180px #ff980060",
        }}
      />
      {[0, 60, 120].map((offset, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            transformStyle: "preserve-3d",
            transform:
              "rotateZ(" +
              (offset + frame * 0.42) +
              "deg) rotateX(" +
              (65 + 6 * Math.sin(frame / 36 + i)) +
              "deg) rotateZ(" +
              (frame * 2 + i * 100) +
              "deg)",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: -138,
              top: -138,
              width: 276,
              height: 276,
              boxSizing: "border-box",
              borderRadius: "50%",
              border: "4px solid #ffdc79",
              boxShadow: "0 0 12px #f59e0b,inset 0 0 9px #f59e0b",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 128,
              top: -9,
              width: 18,
              height: 18,
              borderRadius: "50%",
              background: "white",
              boxShadow: "0 0 12px 4px #ffbb27",
              transform:
                "rotateZ(" + (-frame * 2 - i * 100) + "deg) rotateX(-65deg)",
            }}
          />
        </div>
      ))}
    </div>
  );
}

type SceneProps = { index: number; time: number; length: number };
const smooth = (v: number) => {
  const t = Math.min(1, Math.max(0, v));
  return t * t * (3 - 2 * t);
};
const glow = "0 0 8px #fff4ad,0 0 24px #f59e0b";
function phases(time: number, length: number) {
  const third = length / 3;
  const b = smooth((time - third) / 24);
  const c = smooth((time - 2 * third) / 30);
  return { b, c, middle: b * (1 - c), third };
}

function LightRing({
  diameter,
  rotation,
  tilt,
}: {
  diameter: number;
  rotation: number;
  tilt: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: diameter,
        height: diameter,
        transform:
          "translate(-50%,-50%) rotateZ(" +
          rotation +
          "deg) rotateX(" +
          tilt +
          "deg)",
        borderRadius: "50%",
        boxSizing: "border-box",
        border: "3px solid #ffc03eda",
        borderTopColor: "#fff9cc",
        boxShadow: "0 0 12px #f59e0b99,inset 0 0 10px #f59e0b99",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: -8,
          width: 16,
          height: 16,
          borderRadius: 20,
          background: "white",
          boxShadow: glow,
        }}
      />
    </div>
  );
}

function FocusFace({
  index,
  scan,
  brightness,
}: {
  index: number;
  scan?: number;
  brightness: number;
}) {
  const card = episode.cards[index];
  const Icon = icons.get(card.icon) ?? Sparkles;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        borderRadius: 38,
        border: "2px solid #ffba22",
        background:
          "radial-gradient(ellipse at 50% 20%,#49300d,#171206 65%,#100e09)",
        boxShadow:
          "0 12px 0 #53330a,0 16px 0 #231505,0 25px 55px #000b,inset 0 2px 3px #fff6a444,0 0 45px #f59e0b44",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 22,
        textAlign: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: 28,
          top: 25,
          color: gold,
          fontSize: 25,
        }}
      >
        0{index + 1}
      </div>
      <Icon
        size={112}
        strokeWidth={1.7}
        color={gold}
        style={{
          filter:
            "brightness(" +
            (1 + brightness) +
            ") drop-shadow(0 0 " +
            (10 + 24 * brightness) +
            "px #ffb00099)",
        }}
      />
      <div style={{ fontSize: 43 }}>{card.title}</div>
      <div
        style={{
          width: "81%",
          textWrap: "balance",
          fontWeight: 600,
          fontSize: 29,
          lineHeight: 1.35,
          color: "#d1c8b7",
        }}
      >
        {card.description}
      </div>
      {scan !== undefined && (
        <div
          style={{
            position: "absolute",
            top: scan + "%",
            width: "100%",
            height: 3,
            background:
              "linear-gradient(90deg,transparent,#fff8c4,transparent)",
            boxShadow: "0 0 16px #fbbf24,0 -17px 40px 10px #f59e0b66",
          }}
        />
      )}
    </div>
  );
}

function Timeline({ index, time, length }: SceneProps) {
  const { fps } = useVideoConfig();
  const { b, c, third } = phases(time, length);
  const pop = spring({
    frame: time,
    fps,
    durationInFrames: 40,
    config: { damping: 13, stiffness: 110 },
  });
  const swing = Math.sin(time / 38);
  const charge = smooth((time - 2 * third) / third);
  return (
    <AbsoluteFill
      style={{ perspective: camera, perspectiveOrigin: "540px 790px" }}
    >
      <div
        style={{
          position: "absolute",
          left: 538,
          top: 354,
          height: 884,
          width: 4,
          background: "#f59e0b55",
        }}
      >
        <div
          style={{
            height: 50 + 50 * charge + "%",
            background: "#fff0ac",
            boxShadow: glow,
          }}
        />
        {[0, 1, 2].map((n) => (
          <div
            key={n}
            style={{
              position: "absolute",
              top: n * 438,
              left: -12,
              width: 24,
              height: 24,
              borderRadius: 30,
              background: "#291b0a",
              border: "3px solid #ffc350",
              boxShadow: glow,
            }}
          />
        ))}
      </div>
      {[-1, 1].map((side) => (
        <div
          key={side}
          style={{
            position: "absolute",
            top: 790 + side * 342,
            left: 360,
            width: 360,
            height: 94,
            borderRadius: 24,
            background: "linear-gradient(150deg,#463312,#110e08)",
            border: "2px solid #cb892a",
            transform: "translateY(-50%) rotateX(62deg)",
            boxShadow: "0 12px 0 #654211,0 22px 40px #ffb00055",
            textAlign: "center",
            fontSize: 54,
            color: gold,
            lineHeight: "90px",
          }}
        >
          {index + 1 + side}
        </div>
      ))}
      {[-1, 1].map((side) => (
        <div
          key={side}
          style={{
            position: "absolute",
            top: 780,
            left: 540 + side * 312,
            width: 165,
            height: 22,
            borderRadius: 12,
            background: "linear-gradient(#fffbd3,#fbbf24,#b25800)",
            boxShadow: glow,
            transformOrigin: "left",
            opacity: b * (0.68 + side * 0.32 * Math.sin(time / 10)),
            transform:
              "rotateY(" + (side < 0 ? 180 : 0) + "deg) scaleX(" + b + ")",
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          left: 245,
          top: 580,
          width: 590,
          height: 420,
          transform:
            "translateZ(" +
            85 * pop +
            "px) scale(" +
            (0.64 + 0.36 * pop) +
            ") rotateY(" +
            15 * c * swing +
            "deg) rotateX(" +
            (-5 + 8 * c * Math.cos(time / 29)) +
            "deg)",
        }}
      >
        <FocusFace index={index} brightness={0.18 + 0.15 * swing} />
      </div>
    </AbsoluteFill>
  );
}

function Hologram({ index, time, length }: SceneProps) {
  const { middle, c, third } = phases(time, length);
  const sweep = (((time / third) * 3) % 1) * 130 - 15;
  return (
    <AbsoluteFill
      style={{ perspective: camera, perspectiveOrigin: "540px 790px" }}
    >
      {c > 0 &&
        Array.from({ length: 56 }, (_, i) => {
          const t = (i * 0.618 + time / (100 + i * 2)) % 1;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 90 + ((i * 137) % 900) + 18 * Math.sin(t * tau + i),
                top: 1220 - 850 * t,
                width: 3 + (i % 6),
                height: 3 + (i % 6),
                background: gold,
                borderRadius: 10,
                boxShadow: glow,
                opacity: c * Math.sin(Math.PI * t),
              }}
            />
          );
        })}
      <div
        style={{
          position: "absolute",
          top: 790 + 12 * Math.sin(time / 25),
          left: 540,
          transformStyle: "preserve-3d",
        }}
      >
        {[-1, 1].map((side) => (
          <LightRing
            key={side}
            diameter={790 + side * 36}
            rotation={side * (time * 0.62 + 34)}
            tilt={42 + side * 10 + c * 22 * Math.sin(time / 25 + side)}
          />
        ))}
        <div
          style={{
            position: "absolute",
            left: -330,
            top: -212,
            width: 660,
            height: 424,
            transform:
              "rotateY(" +
              10 * Math.sin(time / 46) +
              "deg) rotateX(" +
              6 * Math.cos(time / 35) +
              "deg)",
          }}
        >
          <FocusFace
            index={index}
            scan={middle > 0 ? sweep : undefined}
            brightness={middle * Math.exp(-(((sweep - 30) / 18) ** 2))}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
}

function OrbitStage({ index, time, length }: SceneProps) {
  const frame = time;
  const orbit = smooth(time / 36);
  const { b, c, middle } = phases(time, length);
  const points = [0, 1, 2].map((i) => {
    const angle =
      (i * tau) / 3 +
      0.95 * (1 - smooth(time / 66)) +
      0.07 * Math.sin((time * tau) / 210);
    const point = orbitPoint(angle);
    if (i) point.y += c * 16 * Math.sin(time / 20 + i * 3);
    return { ...point, angle };
  });
  return (
    <AbsoluteFill
      style={{
        transformOrigin: "540px 950px",
        transform: "scale(" + (1 + 0.055 * b) + ")",
      }}
    >
      {" "}
      {orbit > 0 && (
        <AbsoluteFill
          style={{
            opacity: orbit,
            transformOrigin: "540px " + centerY + "px",
            transform: "scale(" + (0.65 + 0.35 * orbit) + ")",
          }}
        >
          <svg width="1080" height="1300" style={{ position: "absolute" }}>
            {[1, 1.065].map((scale) => (
              <ellipse
                key={scale}
                cx={540}
                cy={centerY + (290 * 4) / 15}
                rx={(420 * scale) / Math.sqrt(1 - 0.25 ** 2)}
                ry={(290 * scale) / (1 - 0.25 ** 2)}
                stroke={scale === 1 ? "#F59E0B99" : "#fbbf2444"}
                fill="none"
                strokeWidth={2}
                strokeDasharray={scale === 1 ? undefined : "2 13"}
              />
            ))}
            {points.map(({ x, y }, i) => (
              <g key={i} stroke="#F59E0B">
                <line
                  x1={540}
                  y1={centerY}
                  x2={x}
                  y2={y}
                  strokeWidth={2}
                  opacity={0.75}
                />
                <circle
                  cx={540 + (x - 540) * 0.49}
                  cy={centerY + (y - centerY) * 0.49}
                  r={5}
                  fill={gold}
                />

                {i === 0 &&
                  middle > 0 &&
                  [0, 0.5].map((offset) => {
                    const t = (time / 37 + offset) % 1;
                    return (
                      <circle
                        key={offset}
                        cx={540 + (x - 540) * t}
                        cy={centerY + (y - centerY) * t}
                        r={8}
                        fill="#fffde0"
                        opacity={middle * Math.sin(t * Math.PI)}
                        style={{ filter: "drop-shadow(0 0 8px #fbbf24)" }}
                      />
                    );
                  })}
              </g>
            ))}
          </svg>
          <Energy frame={frame} />
        </AbsoluteFill>
      )}
      <AbsoluteFill
        style={{
          perspective: camera,
          perspectiveOrigin: "540px " + centerY + "px",
          transformStyle: "preserve-3d",
        }}
      >
        {points.map(({ x, y, z, depth, angle }, i) => {
          const projection = 1 - (z * orbit) / camera;
          const left =
            540 +
            (227.5 + i * 321 - 540) * (1 - orbit) +
            (x - 540) * orbit * projection;
          const top =
            925 * (1 - orbit) + (centerY + (y - centerY) * projection) * orbit;
          const front = Math.max(0, depth) ** 4;
          const focus = front * orbit;
          const scale = 1 - orbit * (1 - depth) * 0.065;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: left - 147.5,
                top: top - 165,
                transform:
                  "translateZ(" +
                  z * orbit +
                  "px) rotateY(" +
                  -Math.sin(angle) * 31 * orbit +
                  "deg) scale(" +
                  scale +
                  ")",
                filter: orbit
                  ? "blur(" + (1 - front) * orbit * 0.75 + "px)"
                  : "none",
              }}
            >
              <TechCard
                index={(index + i) % episode.cards.length}
                entrance={1}
                pulse={0}
                focus={focus}
                opacity={1 - 0.09 * orbit * (1 - front)}
              />
              {i === 0 && c > 0 && (
                <div style={{ position: "absolute", inset: 0, opacity: c }}>
                  <LightRing diameter={394} rotation={time * 1.6} tilt={38} />
                </div>
              )}{" "}
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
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
  const orbit = outro
    ? 1 - smooth(elapsed / 30)
    : smooth((frame - coverFrames) / 36);
  const index = Math.max(0, Math.min(active, episode.cards.length - 1));
  const captionIn = ease(elapsed, 12);
  const captionOut = ease(cardFrames - elapsed, 7);
  const breathing =
    1 + 0.0075 * (1 - Math.cos((2 * Math.PI * frame) / (fps * 4)));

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
      <AbsoluteFill
        style={{
          ...rise(ease(frame, 22), 35),
          opacity: ease(frame, 22) * (outro ? 0 : Math.max(0, 1 - orbit * 2)),
        }}
      >
        <div style={heading}>{highlight(episode.headline)}</div>
        <div
          style={{
            position: "absolute",
            left: 70,
            top: 560,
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
      {!outro && orbit > 0 && (
        <div
          style={{
            ...heading,
            opacity: Math.max(0, orbit * 2 - 1) * captionIn * captionOut,
            fontSize: 62,
            color: gold,
          }}
        >
          {episode.cards[index].title}
        </div>
      )}
      {outro && (
        <AbsoluteFill
          style={{
            ...rise(ease(elapsed - 7, 20), 18),
          }}
        >
          <div style={heading}>{highlight(episode.outroTitle)}</div>
          <div
            style={{
              ...pill,
              position: "absolute",
              ...rise(ease(elapsed - 12, 18), 12),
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

      {episode.cards.map((_, i) => {
        const time = frame - coverFrames - i * cardFrames;
        const fade = Math.min(24, cardFrames / 3);
        if (time < 0 || time >= cardFrames + fade) return null;
        const opacity =
          (i === 0 ? 1 : smooth(time / fade)) *
          (1 - smooth((time - cardFrames) / fade));
        const Scene = [OrbitStage, Timeline, Hologram][i % 3];
        return (
          <AbsoluteFill
            key={i}
            style={{
              opacity,
              transformOrigin: "540px 790px",
              transform: "scale(" + (0.88 + 0.12 * opacity) + ")",
            }}
          >
            <Scene index={i} time={time} length={cardFrames} />
          </AbsoluteFill>
        );
      })}
      {(cover || outro) && (
        <div
          style={{
            position: "absolute",
            left: 70,
            top: 760,
            display: "flex",
            gap: 26,
            opacity: outro ? 1 - orbit : 1,
            transform: "scale(" + (outro ? 1 - 0.12 * orbit : 1) + ")",
          }}
        >
          {episode.cards.slice(0, 3).map((_, i) => (
            <TechCard
              key={i}
              index={i}
              entrance={ease(frame - 4 - i * 3, 20)}
              focus={outro ? 1 - orbit : 0}
              opacity={1}
              pulse={0}
            />
          ))}
        </div>
      )}
      <div
        style={{
          position: "absolute",
          right: 30,
          bottom: 160,
          width: 535,
          height: 660,
          transformOrigin: "bottom center",
          transform:
            "translateX(" +
            74 * orbit +
            "px) scale(" +
            breathing * (1 - 0.28 * orbit) +
            ")",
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
            ...rise(captionIn, 18),
            opacity: orbit * captionIn * captionOut,
            bottom: 240,
            left: 70,
            textAlign: "left",
            width: 540,
            textWrap: "balance",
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
