import {
  Img,
  spring,
  useVideoConfig,
  Loop,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
} from "remotion";
import type { AvatarProps } from "./Root";

export function Avatar({
  asset,
  loopFrames,
  color,
  sinceLock,
}: AvatarProps & { sinceLock: number; color: string }) {
  const frame = useCurrentFrame();
  const blink = 1 - 0.93 * Math.max(0, 1 - Math.abs((frame % 92) - 76) / 4);

  const { fps } = useVideoConfig();
  const t = frame / fps;
  const breath = (1 - Math.cos((2 * Math.PI * t) / 3.8)) / 2;
  const lift =
    7 * Math.sin((2 * Math.PI * t) / 4.7) +
    2 * Math.sin((2 * Math.PI * t) / 2.3);
  // A fast lean followed by a softer return, triggered by the wheel settling.
  const impulse = (delay: number, duration: number) =>
    spring({
      fps,
      frame: Math.max(0, sinceLock - delay),
      durationInFrames: duration,
      config: { stiffness: 220, damping: 19 },
    });
  const nod = impulse(0, 10) - impulse(6, 19);
  const pulse = 0.5 + 0.5 * Math.sin(t * 2.15);
  const floating = {
    transformOrigin: "50% 86%",
    transform:
      "translateY(" +
      (-lift - 11 * nod) +
      "px) rotate(" +
      4.5 * nod +
      "deg) scale(" +
      (1 + 0.03 * breath) +
      ")",
    filter: "drop-shadow(2px -3px " + (6 + 3 * pulse) + "px " + color + ")",
  };
  return (
    <div
      style={{
        position: "absolute",
        bottom: 240,
        left: 40,
        width: 340,
        height: 420,
        display: "flex",
        alignItems: "center",
        mixBlendMode: asset.endsWith("mp4") ? "lighten" : "normal",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: "-15px -34px",
          background:
            "radial-gradient(ellipse closest-side," + color + ",transparent)",
          opacity: 0.34 + 0.19 * pulse + 0.12 * nod,
        }}
      />
      {asset.endsWith("mp4") ? (
        <Loop durationInFrames={loopFrames}>
          <OffthreadVideo
            muted
            src={staticFile(asset)}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </Loop>
      ) : asset ? (
        <Img
          src={staticFile(asset)}
          style={{
            width: "100%",
            objectFit: "contain",
            ...floating,
            height: "auto",
            maskImage: "linear-gradient(black 74%,transparent 98%)",
          }}
        />
      ) : (
        <svg viewBox="0 0 340 350" style={{ ...floating, color, width: 340 }}>
          <defs>
            <linearGradient id="shell" x2=".35" y2="1">
              <stop stopColor="white" />
              <stop offset=".48" stopColor="#bcc8dd" />
              <stop offset="1" stopColor="#47526b" />
            </linearGradient>
            <linearGradient id="glass" x2=".3" y2="1">
              <stop stopColor="#39445b" />
              <stop offset=".6" stopColor="#080e19" />
            </linearGradient>
          </defs>
          <ellipse
            cx="170"
            cy="320"
            rx="114"
            ry="12"
            fill="currentColor"
            opacity=".32"
          />
          <path
            d="M75 270Q80 196 170 196T265 270Q170 321 75 270"
            fill="url(#shell)"
          />
          <circle cx="170" cy="261" r="17" fill="#121827" />
          <circle cx="170" cy="261" r="9" fill="currentColor" />
          <g transform={"rotate(" + 3 * Math.sin(frame / 23) + " 170 150)"}>
            <rect
              x="28"
              y="106"
              width="284"
              height="82"
              rx="32"
              fill="#252e42"
              stroke="currentColor"
              strokeWidth="5"
            />
            <rect
              x="45"
              y="45"
              width="250"
              height="186"
              rx="86"
              fill="url(#shell)"
            />
            <rect
              x="63"
              y="75"
              width="214"
              height="131"
              rx="62"
              fill="url(#glass)"
              stroke="#667088"
              strokeWidth="4"
            />
            {[124, 216].map((x) => (
              <ellipse
                key={x}
                cx={x}
                cy="135"
                rx="12"
                ry={23 * blink}
                fill="currentColor"
                style={{ filter: "drop-shadow(0 0 8px currentColor)" }}
              />
            ))}
            <path
              d="M150 167Q170 186 190 167"
              stroke="white"
              strokeLinecap="round"
              strokeWidth="6"
              fill="none"
            />
          </g>
        </svg>
      )}
    </div>
  );
}
