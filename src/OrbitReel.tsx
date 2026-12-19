import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-800.css";
import {
  AbsoluteFill,
  interpolateColors,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  MessagesSquare,
  Sun,
  Sparkles,
  Palette,
  Clapperboard,
  Orbit,
} from "lucide-react";
import episode from "./data/episode.json";
import { Avatar } from "./Avatar";
import type { AvatarProps } from "./Root";

const { items } = episode;
export const step = Math.round(episode.secondsPerItem * 30);
const icons = { MessagesSquare, Sun, Sparkles, Palette, Clapperboard, Orbit };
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

export function OrbitReel(props: AvatarProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const index = Math.floor(frame / step);
  const turnFrames = Math.min(24, step);
  // Start only once the next card has settled at twelve o'clock.
  const sinceLock = index === 0 ? -1 : (frame % step) - turnFrames;
  const zoomPhase = (delay: number, duration: number) =>
    spring({
      fps,
      frame: Math.max(0, sinceLock - delay),
      durationInFrames: duration,
      config: { damping: 22, stiffness: 120, overshootClamping: true },
    });
  const avatarFocus = zoomPhase(0, 15) * (1 - zoomPhase(15, 24));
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
  const points = items.map((item, i) => {
    const angle = ((i - index + 1 - progress) * 2 * Math.PI) / count;
    return {
      ...item,
      x: 540 + 350 * Math.sin(angle),
      y: 890 - 350 * Math.cos(angle),
      focus: i === index ? progress : i === index - 1 ? 1 - progress : 0,
    };
  });
  return (
    <AbsoluteFill
      style={{
        background: "#090B10",
        color: "white",
        fontFamily: "Inter",
        fontWeight: 800,
      }}
    >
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
          width: "100%",
          textAlign: "center",
          fontSize: 56,
          letterSpacing: -2,
        }}
      >
        {episode.title}
        <div
          style={{
            marginTop: 16,
            fontSize: 26,
            fontWeight: 600,
            letterSpacing: 0,
            color: "#9ca6bc",
          }}
        >
          {episode.channelHandle}
        </div>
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
      <Core color={color} frame={frame} />
      {points.map(({ label, icon, x, y, color, focus }, i) => {
        const Icon = icons[icon as keyof typeof icons] ?? Orbit;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              transform:
                "translate(-50%,-50%) scale(" + (1 + 0.22 * focus) + ")",
              width: 145,
              height: 145,
              boxSizing: "border-box",
              borderRadius: 31,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              fontSize: 23,
              fontWeight: 600,
              background: "rgba(20,24,34,.85)",
              border:
                "2px solid " +
                interpolateColors(focus, [0, 1], ["#383f50", color]),
              boxShadow: focus
                ? "0 0 " + 40 * focus + "px " + color + "88"
                : "none",
              opacity: 0.65 + 0.35 * focus,
            }}
          >
            <div
              style={{
                display: "grid",
                placeItems: "center",
                background: color + "24",
                width: 69,
                height: 69,
                borderRadius: 21,
              }}
            >
              <Icon color={color} size={43} />
            </div>
            {label}
          </div>
        );
      })}
      <Avatar {...props} color={color} focus={avatarFocus} />
      <div
        style={{
          position: "absolute",
          bottom: 300,
          right: 50,
          width: 620,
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
                padding: "3px 9px",
                borderRadius: 10,
                boxShadow: "0 0 21px " + active.color + "60",
                color: "#090B10",
                WebkitBoxDecorationBreak: "clone",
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
            fontWeight: 600,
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
                  100 * Math.min(1, Math.max(0, (frame + 1) / step - i)) + "%",
              }}
            />
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
}
