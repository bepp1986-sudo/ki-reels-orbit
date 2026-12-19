import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import {
  AbsoluteFill,
  Img,
  staticFile,
  interpolate,
  Easing,
  interpolateColors,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Orbit } from "lucide-react";
import { BrandIcon } from "./components/BrandIcons";
import episode from "./data/episode.json";

const headlineStyle = {
  fontFamily: "'Plus Jakarta Sans', sans-serif",
  fontWeight: 800,
  fontStyle: "normal",
  letterSpacing: "-0.03em",
} as const;
const coverY = 1080;
const coverRadius = 395;
const { items } = episode;
export const step = Math.round(episode.secondsPerItem * 30);
const count = items.length;
const center = {
  position: "absolute",
  left: "50%",
  transform: "translateX(-50%)",
} as const;

function Core({ color, frame }: { color: string; frame: number }) {
  return (
    <div style={{ ...center, top: 780, width: 220, height: 220, color }}>
      <div
        style={{
          position: "absolute",
          inset: 47,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 36% 30%,white 0%,currentColor 36%,#050917 78%)",
          boxShadow:
            "0 0 55px currentColor,inset -4px -5px 13px currentColor,inset 2px 3px 6px white",
        }}
      />
      {[0, 60, 120].map((angle, i) => (
        <div
          key={angle}
          style={{
            position: "absolute",
            inset: "63px 0",
            borderRadius: "50%",
            border: "3px solid #ffffffdd",
            boxShadow: "0 0 12px currentColor,inset 0 0 10px currentColor",
            transform: "rotate(" + (angle + frame * 0.66) + "deg)",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: i === 1 ? "100%" : "0%",
              transform: "translate(-50%,-50%)",
              width: 13,
              height: 13,
              borderRadius: "50%",
              background: "white",
              boxShadow: "0 0 12px 4px currentColor",
            }}
          />
        </div>
      ))}
    </div>
  );
}

export const introFrames = 65;
export const outroFrames = 75;
const { channelHandle } = Object.assign({ channelHandle: "" }, episode);

function Portrait({ size }: { size: number }) {
  return (
    <Img
      src={staticFile("avatar.png")}
      style={{
        width: size,
        height: size,
        display: "block",
        borderRadius: "50%",
        boxSizing: "border-box",
        objectFit: "cover",
        background: "radial-gradient(circle at 50% 70%,#12609b,#071325 75%)",
        border: "4px solid #38BDF8",
        boxShadow:
          size === 350
            ? "0 0 0 6px #062349,0 0 0 9px #67dfff,0 0 24px 9px #38bdf8,0 0 85px 18px #0ea5e988,0 0 150px #0086ff88"
            : "0 0 12px #38bdf8,0 0 46px #0ea5e9bb,0 0 95px #0369a188",
      }}
    />
  );
}

function Studio({
  outro,
  time,
  visibility,
}: {
  outro: boolean;
  time: number;
  visibility: number;
}) {
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: time,
    fps,
    durationInFrames: 20,
    config: { damping: 14, stiffness: 180 },
  });
  const headline = outro ? episode.outroTitle : episode.title;
  const [first, keyword, ...rest] = headline.split(" ");
  return (
    <AbsoluteFill
      style={{
        opacity: visibility,
      }}
    >
      <div
        style={{
          ...center,
          top: 260,
          width: "100%",
          maxWidth: 920,
          ...headlineStyle,

          textAlign: "center",
          fontSize: outro ? 92 : 96,
          lineHeight: 1.06,
          opacity: Math.max(0, visibility * 2 - 1) * (outro ? enter : 1),
        }}
      >
        {first}{" "}
        <span
          style={{
            background: "linear-gradient(#FFFFFF 24%, #7DD3FC 85%)",
            WebkitBackgroundClip: "text",
            color: "transparent",
            padding: "0 12px",
            margin: "0 -12px",
          }}
        >
          {keyword}
        </span>
        <br />
        {rest.join(" ")}
      </div>
      {[510, 2 * coverRadius, 850].map((size) => (
        <div
          key={size}
          style={{
            ...center,
            top: coverY - size / 2,
            width: size,
            height: size,
            borderRadius: "50%",
            border:
              size === 850 ? "2px dashed #69baff21" : "1px solid #6cc5ff33",
          }}
        />
      ))}
      <div
        style={{
          ...center,
          top: coverY,
          transform: "translate(-50%, -50%) scale(" + enter + ")",
        }}
      >
        <Portrait size={350} />
      </div>
      {outro && (
        <div
          style={{
            ...center,
            top: 1580,
            whiteSpace: "nowrap",
            padding: "25px 48px",
            fontSize: 37,
            letterSpacing: -1,
            borderRadius: 80,
            background: "linear-gradient(#125792,#082956)",
            border: "2px solid #70d7ff",
            boxShadow: "0 0 46px #168aff66,inset 0 1px 14px #47c9ff55",
            opacity: interpolate(time, [12, 25], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {episode.outroSubtitle}
        </div>
      )}
    </AbsoluteFill>
  );
}

export function OrbitReel() {
  const clock = useCurrentFrame();
  const length = step * count;
  const frame = Math.max(0, Math.min(length - 1, clock - introFrames));
  const outro = clock >= introFrames + length;
  const time = outro ? clock - introFrames - length : clock;
  const studio = interpolate(
    clock,
    [
      introFrames - 17,
      introFrames,
      introFrames + length,
      introFrames + length + 20,
    ],
    [1, 0, 0, 1],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const main = 1 - studio;
  const { fps } = useVideoConfig();
  const index = Math.floor(frame / step);
  const turnFrames = Math.min(24, step);
  const active = items[index];
  const progress =
    index === 0
      ? 1
      : spring({
          frame: frame % step,
          fps,
          durationInFrames: turnFrames,
          config: { damping: 22, stiffness: 125, overshootClamping: true },
        });
  const color = interpolateColors(
    progress,
    [0, 1],
    [items[Math.max(0, index - 1)].color, active.color],
  );
  const light = interpolateColors(studio, [0, 1], [color, "#38BDF8"]);
  const points = items.map((item, i) => {
    const turn = i - index + 1 - progress;
    const angle = ((turn - (outro ? studio : 0)) * 2 * Math.PI) / count;
    const radius = 350 * main + coverRadius * studio;
    return {
      ...item,
      x: 540 + radius * Math.sin(angle),
      y: 890 * main + coverY * studio - radius * Math.cos(angle),
      focus: i === index ? progress : i === index - 1 ? 1 - progress : 0,
    };
  });
  return (
    <AbsoluteFill
      style={{
        background: "#060911",
        color: "white",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontWeight: 800,
      }}
    >
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 65% 25% at 50% 4%," +
            light +
            ",transparent),radial-gradient(ellipse 78% 30% at 50% 98%," +
            light +
            ",transparent)",
          opacity: 0.4,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 51% 6% at 50% 87%," +
            light +
            ",transparent), radial-gradient(circle at 50% 54%,#12396c,transparent 48%)",
          opacity: 0.32,
        }}
      />
      {studio > 0 && <Studio time={time} outro={outro} visibility={studio} />}
      <AbsoluteFill style={{ opacity: main }}>
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(#ffffff16 1.4px,transparent 1.6px) 0 0 / 32px 32px",
            maskImage:
              "linear-gradient(transparent,black 25%,black 70%,transparent)",
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 540px 890px," +
              color +
              ",transparent 570px)",
            opacity: 0.23 + 0.035 * Math.sin(frame / 18),
          }}
        />
        <div
          style={{
            ...center,
            top: 130,
            display: "flex",
            alignItems: "center",
            gap: 20,
            padding: "7px 8px 7px 24px",
            border: "1px solid #ffffff30",
            borderRadius: 50,
            background: "#191e29cc",
            fontSize: 21,
            letterSpacing: 2,
            whiteSpace: "nowrap",
          }}
        >
          <Orbit size={26} color={color} />
          {episode.category}
          <span
            style={{
              background: "#ffffff14",
              borderRadius: 30,
              padding: "7px 17px",
              letterSpacing: 0,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {index + 1}/{count}
          </span>
        </div>
        <div
          style={{
            position: "absolute",
            top: 210,
            opacity: Math.max(0, main * 2 - 1),
            width: "100%",
            textAlign: "center",
            fontSize: 54,
          }}
        >
          <span
            style={{
              ...headlineStyle,
              background: "linear-gradient(#fff 34%,#a7e4ff)",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            {episode.title}
          </span>
          {channelHandle && (
            <div
              style={{
                marginTop: 16,
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: 0,
                color: "#9ca6bc",
              }}
            >
              {channelHandle}
            </div>
          )}
        </div>
        <svg width="1080" height="1400" style={{ position: "absolute" }}>
          <circle
            cx="540"
            cy="890"
            r="350"
            fill="none"
            stroke="#ffffff42"
            strokeWidth="2"
          />
          <circle
            cx="540"
            cy="890"
            r="378"
            fill="none"
            stroke="#ffffff35"
            strokeWidth="6"
            strokeDasharray="1 12"
          />
          <circle
            cx="540"
            cy="890"
            r="178"
            fill="none"
            stroke={color}
            opacity=".35"
            strokeDasharray="4 10"
          />
          {points.map(({ x, y, color, focus }, i) => (
            <g key={i} stroke={color}>
              <line
                x1="540"
                y1="890"
                x2={540 + (x - 540) * 0.79}
                y2={890 + (y - 890) * 0.79}
                strokeWidth={2 + focus}
                opacity={0.48 + 0.5 * focus}
              />
              <circle
                cx={540 + (x - 540) * 0.62}
                cy={890 + (y - 890) * 0.62}
                r="5"
                fill="#090B10"
                strokeWidth="2"
              />
            </g>
          ))}
        </svg>
        <AbsoluteFill style={{ opacity: Math.max(0, main * 2 - 1) }}>
          <Core color={color} frame={frame} />
        </AbsoluteFill>
      </AbsoluteFill>
      {points.map(({ label, icon, x, y, color, focus }, i) => {
        const enter =
          clock >= introFrames
            ? 1
            : spring({
                frame: Math.max(0, clock - 5 - Math.floor((i * 15) / count)),
                fps,
                durationInFrames: 22,
                config: { damping: 13, stiffness: 170 },
              });
        const tilt = studio * 8 * Math.sin((2 * Math.PI * i) / count);
        const accent = focus * main;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              transform:
                "translate(-50%,-50%) rotate(" +
                tilt +
                "deg) scale(" +
                enter * (1 + 0.11 * accent) +
                ")",
              width: 190,
              height: 190,
              boxSizing: "border-box",
              borderRadius: 38,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 10 * main,
              fontSize: 23,
              fontWeight: 700,
              background: "linear-gradient(145deg,#162033 0%,#0B0F1A 100%)",
              border:
                "2px solid " +
                interpolateColors(
                  accent,
                  [0, 1],
                  ["rgba(56,189,248,0.55)", color],
                ),
              boxShadow:
                "0 14px 0 #070B14, 0 24px 40px rgba(0,0,0,0.85), inset 0 2px 1px rgba(255,255,255,0.22), inset -4px -6px 12px #020617aa, 0 0 " +
                (12 + 30 * accent) +
                "px " +
                (accent ? color + "99" : "#38bdf826"),
              opacity: 1 - 0.17 * (1 - focus) * main,
            }}
          >
            <div style={{ transform: "rotate(" + -tilt + "deg)" }}>
              <BrandIcon
                cover={studio}
                label={label}
                icon={icon}
                color={color}
              />
            </div>
            {main > 0 && (
              <span
                style={{
                  height: 28 * main,
                  opacity: main,
                  lineHeight: 1.2,
                  fontWeight: 800,
                }}
              >
                {label}
              </span>
            )}
          </div>
        );
      })}
      <AbsoluteFill style={{ opacity: main }}>
        <div style={{ position: "absolute", left: 30, top: 1390 }}>
          <Portrait size={180} />
        </div>
        <div
          style={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            bottom: 342,
            width: 620,
            textAlign: "center",
            textWrap: "balance",
            fontSize: 38,
            lineHeight: 1.55,
            letterSpacing: -0.9,
          }}
        >
          {active.text.split(/\*([^*]+)\*/g).map((part, i) =>
            i % 2 ? (
              <span
                key={i}
                style={{
                  background: active.color,
                  padding: "3px 15px",
                  borderRadius: 40,
                  boxShadow: "0 0 24px " + active.color + "90",
                  color: "#090B10",
                  whiteSpace: "nowrap",
                }}
              >
                {part}
              </span>
            ) : (
              part
            ),
          )}
          <div
            style={{
              marginTop: 20,
              fontSize: 24,
              fontWeight: 700,
              color: "#aab3c5",
              letterSpacing: 0,
            }}
          >
            Schritt {index + 1} von {count}
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 130,
            left: 80,
            right: 80,
            display: "flex",
            gap: 14,
          }}
        >
          {items.map((item, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: 8,
                background: "#272c38",
                borderRadius: 9,
              }}
            >
              <div
                style={{
                  background: item.color,
                  height: "100%",
                  borderRadius: 9,
                  width:
                    100 * Math.min(1, Math.max(0, (frame + 1) / step - i)) +
                    "%",
                }}
              />
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
