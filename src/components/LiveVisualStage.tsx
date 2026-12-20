import { TopicIllustration } from "./TopicIllustration";
import { KeywordText } from "./KeywordText";
import { resolveBrandLogo } from "./brandLogo";
import { AbsoluteFill } from "remotion";
import { Zap, Sparkles, Cpu, type LucideIcon } from "lucide-react";
import episode from "../data/episode";

type Props = {
  phaseFrames: number;
  time: number;
  index: number;
  accent: string;
  Icon: LucideIcon;
};
const { sin, cos, PI } = Math;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const shine = { filter: "drop-shadow(0 0 5px currentColor)" };

function Sphere({ time: t, Icon, index }: Props) {
  const logo = resolveBrandLogo(episode.cards[index].brand);
  const pulse = 1 + 0.06 * sin(t / 13);
  // Draw far and near halves separately so the metal passes behind the glass.
  const rings = (front: boolean) =>
    [0, 1].map((i) => {
      const dir = i ? 1 : -1;
      const a = (t / 43) * dir + i * PI;
      const h = 109 + 34 * sin(t / 51 + i);
      const d = "M -337 0 A 337 " + h + " 0 0 " + (front ? 0 : 1) + " 337 0";
      return (
        <g
          key={i}
          transform={"rotate(" + (dir * (27 + 12 * sin(t / 59)) + i * 5) + ")"}
          fill="none"
        >
          <path d={d} stroke="#8d4a0b" strokeWidth="13" />
          <path d={d} stroke="url(#metal)" strokeWidth="9" />
          <path
            d={d}
            stroke="#fff9"
            strokeWidth="2"
            strokeDasharray="32 44"
            strokeDashoffset={t * dir * 2}
          />
          {sin(a) > 0 === front && (
            <circle
              cx={337 * cos(a)}
              cy={h * sin(a)}
              r="11"
              fill="white"
              style={shine}
            />
          )}
        </g>
      );
    });
  return (
    <>
      <svg
        width="1080"
        height="800"
        style={{ position: "absolute", overflow: "visible", top: 385 }}
      >
        <defs>
          <linearGradient id="metal">
            <stop stopColor="#f59e0b" />
            <stop offset=".23" stopColor="#fff8d7" />
            <stop offset=".54" stopColor="#ad5805" />
            <stop offset=".79" stopColor="#ffdc72" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <radialGradient id="glass">
            <stop stopColor="#a1f3ff" />
            <stop offset=".21" stopColor="#0d719f" />
            <stop offset=".64" stopColor="#06101ced" />
            <stop offset=".89" stopColor="#231e16ed" />
            <stop offset="1" stopColor="#ffbd5366" />
          </radialGradient>
        </defs>
        <g transform={"translate(540 " + (400 + 14 * sin(t / 33)) + ")"}>
          {rings(false)}
          <circle
            r="219"
            fill="url(#glass)"
            stroke="url(#metal)"
            strokeWidth="4"
            style={shine}
          />
          <path
            d="M-183 -75 Q-105 -229 61 -190 Q-93 -173 -183 -75"
            fill="#fff9"
          />
          <g
            transform={"rotate(" + t * 0.38 + ") scale(" + pulse + ")"}
            strokeWidth="1.7"
            fill="none"
          >
            {range(16).map((i) => (
              <ellipse
                key={i}
                rx={Math.abs(151 * cos((i * PI) / 16 + t / 53))}
                ry="151"
                stroke={i % 4 ? "#38BDF8" : "#F59E0B"}
              />
            ))}
            {range(13).map((i) => {
              const a = ((i - 6) * PI) / 14;
              return (
                <ellipse
                  key={i}
                  cy={151 * sin(a)}
                  rx={151 * cos(a)}
                  ry={24 * cos(a)}
                  stroke="#aff4ff99"
                />
              );
            })}
          </g>
          {rings(true)}
        </g>
      </svg>
      {[
        [100, 521],
        [778, 868],
        [240, 994],
      ].map(([x, y], i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: x,
            top: y,
            width: 192,
            height: 132,
            borderRadius: 24,
            border: "2px solid #ffdc84aa",
            background: "linear-gradient(130deg,#fff3,#241806b0 60%,#ffb5212b)",
            boxShadow:
              "inset 0 2px 4px #fff5,0 6px 0 #533c1d,0 0 28px #ffa90129",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 22,
            transform:
              "perspective(800px) translateY(" +
              26 * sin(t / 28 + 2 * i) +
              "px) rotateY(" +
              ((i === 1 ? -26 : 26) + 14 * sin(t / 31 + i)) +
              "deg) rotateX(12deg)",
          }}
        >
          {logo ? (
            <svg
              width="56"
              height="56"
              viewBox="0 0 24 24"
              fill={logo.color}
              style={{ ...shine, overflow: "visible", color: logo.color }}
            >
              <path d={logo.path} />
            </svg>
          ) : (
            <Icon size={56} style={shine} />
          )}
          <div>
            {range(3).map((j) => (
              <div
                key={j}
                style={{
                  height: 6,
                  width: 58 - 10 * j,
                  background: "#ffdc89",
                  opacity: 0.65 + 0.35 * sin(t / 13 + j),
                  borderRadius: 8,
                  margin: "10px 0",
                }}
              />
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

function Medal({ time: t, Icon, index }: Props) {
  const logo = resolveBrandLogo(episode.cards[index].brand);
  // The face is 370px wide. Its dark inner disc ends at the 52% radial stop.
  const logoSize = Math.round(370 * Math.SQRT2 * 0.52 * 0.66);
  const waves = (front: boolean) => {
    const id = front ? "wave-near" : "wave-far";
    return (
      <svg
        width="560"
        height="600"
        style={{ position: "absolute", top: 490, left: 0, overflow: "visible" }}
      >
        <defs>
          <linearGradient
            id={id}
            gradientUnits="userSpaceOnUse"
            x1="0"
            x2="550"
            y1="0"
            y2="0"
          >
            <stop stopColor="#fbbf24" stopOpacity="0" />
            <stop offset=".18" stopColor="#fbbf24" />
            <stop offset=".76" stopColor="#fbbf24" />
            <stop offset="1" stopColor="#fbbf24" stopOpacity="0" />
          </linearGradient>
        </defs>
        <radialGradient id={id + "-halo"}>
          <stop stopColor="#ffba23" stopOpacity=".17" />
          <stop offset="1" stopColor="#ffba23" stopOpacity="0" />
        </radialGradient>
        <ellipse
          cx="274"
          cy={(front ? 424 : 289) + 32 * sin(t / 20)}
          rx="277"
          ry="116"
          fill={"url(#" + id + "-halo)"}
        />
        {range(13).map((i) => (
          <polyline
            key={i}
            points={range(111)
              .map((j) => {
                const x = j * 5,
                  a = x / 72 + t / 20 + i * 0.1;
                return (
                  x +
                  "," +
                  (300 +
                    (front ? 100 : -35) +
                    sin(a) * 58 +
                    cos(x / 45 - t / 27) * 29 +
                    i * 4)
                );
              })
              .join(" ")}
            fill="none"
            stroke={"url(#" + id + ")"}
            opacity={0.28 + 0.22 * cos(t / 17 + i)}
            strokeWidth={i === 5 ? 4 : 1.6}
          />
        ))}
      </svg>
    );
  };
  return (
    <>
      {waves(false)}
      <div
        style={{
          position: "absolute",
          left: 83,
          top: 591,
          width: 396,
          height: 396,
          transformStyle: "preserve-3d",
          overflow: "visible",
          transform:
            "perspective(1150px) translateY(" +
            18 * sin(t / 31) +
            "px) rotateY(" +
            (-27 + 18 * sin(t / 49)) +
            "deg) rotateX(" +
            (9 + 12 * cos(t / 44)) +
            "deg)",
        }}
      >
        {range(9).map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              transform: "translateZ(" + i * 4 + "px)",
              background:
                "conic-gradient(#fff5b9,#a85106,#fbbf24,#fff9bd,#ad570a,#ffbd21,#fff5b9)",
              border: "1px solid #ffca5766",
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            inset: 13,
            transform: "translateZ(34px)",
            display: "grid",
            placeItems: "center",
            borderRadius: "50%",
            background:
              "linear-gradient(" +
              t * 0.6 +
              "deg,#0000 40%,#fff2 54%,#fff0 70%),radial-gradient(#155441,#051612 52%,#483318 69%,#f59e0b)",
            boxShadow: "inset 0 0 22px #ffcd55,0 0 35px #f59e0b77",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 18,
              border: "5px dashed #ffc348",
              borderRadius: "50%",
              transform: "rotate(" + t * 0.45 + "deg)",
            }}
          />
          {logo ? (
            <svg
              width={logoSize}
              height={logoSize}
              viewBox="0 0 24 24"
              fill={logo.color}
              style={{
                overflow: "visible",
                filter: "drop-shadow(0 0 14px " + logo.color + "aa)",
              }}
            >
              <path d={logo.path} />
            </svg>
          ) : (
            <Icon
              size={184}
              color="#2EE59D"
              strokeWidth={1.7}
              style={{ filter: "drop-shadow(0 0 14px #2ee59d)" }}
            />
          )}
        </div>
      </div>
      {waves(true)}
    </>
  );
}
function Architecture({ time: t, index }: Props) {
  const logo = resolveBrandLogo(episode.cards[index].brand);
  const heights = range(3).map(
    (i) => 225 + i * 192 + 16 * sin(t / 24 + i * 1.6),
  );
  const shape =
    "M-215 0 Q-226 -6 -205 -16 L-14 -108 Q0 -115 14 -108 L205 -16 Q231 -4 215 5 L14 106 Q0 113 -14 106 Z";
  return (
    <svg
      width="550"
      height="840"
      style={{ position: "absolute", overflow: "visible", left: 9, top: 370 }}
    >
      <g
        transform={
          "translate(275 0) scale(" + (1 + 0.035 * sin(t / 42)) + " 1)"
        }
      >
        {[-135, 0, 135].map((x, i) => {
          const p = (t / 63 + i / 3) % 1;
          return (
            <g key={x}>
              <line
                x1={x}
                x2={x}
                y1={heights[0]}
                y2={heights[2]}
                stroke="#ffcc72"
                strokeWidth={3}
                style={shine}
              />
              <circle
                cx={x}
                cy={heights[2] * (1 - p) + heights[0] * p}
                r={9}
                fill="white"
                style={shine}
              />
            </g>
          );
        })}
        {["#A855F7", "#38BDF8", "#F59E0B"].map((c, i) => (
          <g
            key={c}
            transform={"translate(0 " + heights[2 - i] + ")"}
            color={c}
            stroke={c}
          >
            <path
              d="M-218 -4 V26 L0 136 L218 26 V-4 L0 109Z"
              fill={c + "66"}
              strokeWidth="3"
              style={shine}
            />
            <path d={shape} fill={c + "44"} strokeWidth={4} style={shine} />
            <path
              d={shape}
              fill="none"
              transform="scale(.86)"
              stroke="#fffb"
              strokeWidth="1.7"
              strokeDasharray="170 18"
              strokeDashoffset={t * 2}
            />
            <g transform="scale(1 .5)" fill="none">
              <circle
                r="84"
                strokeWidth="4"
                strokeDasharray="100 32"
                strokeDashoffset={-t * 3}
              />
              {logo && i === 1 ? (
                <path
                  d={logo.path}
                  transform="translate(-49 -49) scale(4.0833)"
                  fill={logo.color}
                  stroke="none"
                  style={{ ...shine, overflow: "visible", color: logo.color }}
                />
              ) : (
                <circle
                  r={40 + 10 * sin(t / 19 + i)}
                  fill={c + "77"}
                  stroke="#fff"
                  strokeWidth="3"
                  style={shine}
                />
              )}
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}

const ramp = (x: number) => {
  const u = Math.max(0, Math.min(1, x));
  return u * u * (3 - 2 * u);
};
function Satellites({
  phase,
  time,
  center,
  scene,
}: {
  phase: number;
  time: number;
  center: number;
  scene: number;
}) {
  const radius = scene ? 208 : 360;
  const height = scene === 2 ? 364 : scene ? 273 : 335;
  return (
    <svg
      width={1080}
      height={1380}
      style={{ position: "absolute", top: 0, left: 0, overflow: "visible" }}
    >
      {[Zap, Cpu, Sparkles].map((Symbol, i) => {
        const angle = [-2.27, -0.82, 0.85][i] + 0.1 * sin(time / 28 + i);
        const amount =
          ramp((phase - 1 - 0.08 * i) * 6) * (1 - ramp((phase - 2.33) * 4));
        const x = center + radius * cos(angle) * amount;
        const y = 790 + height * sin(angle) * amount + 11 * sin(time / 15 + i);
        const f = (time / 24 + i / 3) % 1;
        return (
          <g key={i} opacity={amount}>
            <line
              x1={center}
              y1={790}
              x2={x}
              y2={y}
              stroke="#ffc65b"
              strokeOpacity=".64"
              strokeWidth="2"
            />
            <circle
              cx={center + (x - center) * f}
              cy={790 + (y - 790) * f}
              r={7}
              fill="#fff"
              style={shine}
            />
            <g
              transform={
                "translate(" +
                x +
                " " +
                y +
                ") scale(" +
                amount +
                ") rotate(" +
                10 * sin(time / 22 + i) +
                ") skewY(" +
                8 * cos(time / 25 + i) +
                ")"
              }
            >
              <rect
                x={-43}
                y={-36}
                width="86"
                height="86"
                rx={22}
                fill="#8c5109"
              />
              <rect
                x={-43}
                y={-43}
                width="86"
                height="86"
                rx={22}
                fill="#211909"
                stroke="#ffc459"
                strokeWidth={2.5}
                style={shine}
              />
              <Symbol x={-23} y={-23} size={46} color="#ffdb83" />
            </g>
          </g>
        );
      })}
    </svg>
  );
}

function BrandBadge({ index, time }: Pick<Props, "index" | "time">) {
  const logo = resolveBrandLogo(episode.cards[index].brand);
  if (!logo) return null;
  const gemini =
    logo.hex === "4285F4" &&
    logo.path === resolveBrandLogo("googlegemini")?.path;
  const sphere = index % 3 === 0;
  return (
    <div
      style={{
        position: "absolute",
        left: sphere ? 76 : 64,
        top: sphere ? 405 : 367,
        width: 96,
        height: 96,
        borderRadius: "50%",
        boxSizing: "border-box",
        display: "grid",
        placeItems: "center",
        overflow: "visible",
        transform: `perspective(540px) translateY(${5 * sin(time / 21)}px) rotateY(${10 * sin(time / 33)}deg) rotateX(7deg)`,
        border: "2px solid rgba(251, 191, 36, 0.85)",
        background:
          "linear-gradient(145deg,#514838,#101419 38%,#070809 74%,#3b2a0d) padding-box, conic-gradient(#fff4c2,#f59e0b,#a45908,#ffdf81,#fff4c2) border-box",
        boxShadow:
          "inset 0 0 0 4px #211708,inset 0 0 0 5.5px #ffe19dcb,inset 0 8px 9px #ffffff33,0 4px 0 #86490c,0 7px 14px #0009,0 0 25px #f59e0b75",
      }}
    >
      <svg
        width={52}
        height={52}
        viewBox="0 0 24 24"
        fill={gemini ? "url(#badge-gemini)" : logo.color}
        style={{
          overflow: "visible",
          filter: gemini
            ? "drop-shadow(0 0 8px #4e86f5eb)"
            : "drop-shadow(0 0 5px " + logo.color + "88)",
        }}
      >
        {gemini && (
          <defs>
            <linearGradient
              id="badge-gemini"
              x1="0%"
              y1="75%"
              x2="95%"
              y2="10%"
            >
              <stop stopColor="#4285F4" />
              <stop offset="55%" stopColor="#8E75B2" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
        )}
        <path d={logo.path} />
      </svg>
    </div>
  );
}

export function LiveVisualStage(props: Props) {
  const { index, time } = props;
  const card = episode.cards[index];
  const scene = index % 3;
  const Stage = [Sphere, Medal, Architecture][scene];
  const phase = time / props.phaseFrames;
  const enter = 1 - ramp(phase * 3);
  const detail = phase >= 2;
  const center = scene ? 282 : 540;
  const pan = detail ? sin((phase - 2) * 2 * PI) * (scene ? 9 : 16) : 0;
  const close = ramp((phase - 2) * 6);
  const tilt = enter * -24 + close * (15 + 4 * sin(phase * PI * 2));
  const pulse = sin(PI * ramp((time % props.phaseFrames) / 14));
  const scale = 1 + 0.09 * close - enter * 0.24 + 0.024 * pulse;
  const satellites =
    phase >= 1 && phase < 2.6 ? (
      <Satellites phase={phase} time={time} center={center} scene={scene} />
    ) : null;
  const motionTime =
    time + Math.min(props.phaseFrames, Math.max(0, time - props.phaseFrames));
  return (
    <AbsoluteFill
      style={{
        overflow: "visible",
        color: props.accent,
        background:
          "radial-gradient(ellipse 52% 28% at " +
          (scene ? 27 : 50) +
          "% 41%,#f59e0b21,transparent)",
      }}
    >
      {phase < 1 && (
        <div
          style={{
            position: "absolute",
            top: 320,
            left: center - 345,
            width: 690,
            height: 780,
            background: "linear-gradient(#ffdd8766,#f59e0b15,transparent)",
            clipPath: "polygon(43% 0,57% 0,100% 100%,0 100%)",
            opacity:
              (0.66 + 0.3 * cos(time / 6)) * (1 - ramp((phase - 0.78) * 5)),
            maskImage: "linear-gradient(transparent,black 28%,transparent)",
          }}
        />
      )}
      {scene === 1 && satellites}
      <AbsoluteFill
        style={{
          overflow: "visible",
          transformOrigin: center + "px 790px",
          transform:
            "perspective(1550px) translateY(" +
            enter * 95 +
            "px) translateX(" +
            pan +
            "px) rotateY(" +
            tilt +
            "deg) rotateX(" +
            (-5 * close + enter * 12) +
            "deg) scale(" +
            scale +
            ")",
        }}
      >
        <Stage {...props} time={motionTime} />
        {detail && (
          <div
            style={{
              position: "absolute",
              pointerEvents: "none",
              left: center - (scene ? 214 : 300),
              width: scene ? 428 : 600,
              top: 790 - (scene === 1 ? 184 : 282) * cos((phase - 2) * PI * 3),
              height: 5,
              borderRadius: 6,
              mixBlendMode: "screen",
              background:
                "linear-gradient(90deg,transparent,#fbbf24 14%,#fff 50%,#fbbf24 86%,transparent)",
              boxShadow: "0 0 5px white, 0 0 16px #f59e0b, 0 0 30px #f59e0b",
            }}
          />
        )}
      </AbsoluteFill>
      {scene !== 1 && satellites}
      {detail && (
        <svg
          width={1080}
          height={1360}
          style={{ position: "absolute", overflow: "visible", top: 0 }}
        >
          <radialGradient id="spark">
            <stop stopColor="#fff3ac" />
            <stop offset=".32" stopColor="#ffda75" />
            <stop offset=".36" stopColor="#ffb323" stopOpacity=".42" />
            <stop offset="1" stopColor="#ffb323" stopOpacity="0" />
          </radialGradient>
          {range(54).map((i) => {
            const life = (i * 0.618 + time / (46 + (i % 31))) % 1;
            return (
              <circle
                key={i}
                cx={
                  center +
                  (scene ? 255 : 414) * sin(i * 42) +
                  9 * cos(time / 10 + i)
                }
                cy={1170 - 750 * life}
                r={3 * (1.6 + (i % 4))}
                fill="url(#spark)"
                opacity={sin(life * PI)}
              />
            );
          })}
        </svg>
      )}
      {scene !== 1 && <BrandBadge index={index} time={time} />}
      <TopicIllustration
        card={card}
        caption={card.captions[Math.floor(phase)]}
        time={time % props.phaseFrames}
        below={scene === 0}
      />
      {scene === 0 ? (
        <div
          style={{
            position: "absolute",
            top: 336,
            left: 70,
            width: 940,
            fontWeight: 700,
            fontSize: 42,
            lineHeight: 1.52,
            color: "#fff6e6",
          }}
        >
          <KeywordText text={card.description} age={time} />
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            top: 930,
            left: 575,
            width: 440,
            overflowWrap: "anywhere",
            transform: "translateY(calc(-50% + " + 10 * sin(time / 36) + "px))",
          }}
        >
          <div
            style={{
              width: 72,
              height: 6,
              borderRadius: 6,
              background: "#fbbf24",
              boxShadow: "0 0 16px #f59e0b",
              marginBottom: 26,
            }}
          />
          <div
            style={{
              fontSize: 46,
              lineHeight: 1.52,
              fontWeight: 700,
              color: "#fff6e6",
              textWrap: "balance",
            }}
          >
            <KeywordText text={card.description} age={time} />
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
}
