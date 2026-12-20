import type { ReactNode } from "react";
import {
  Languages,
  Globe,
  Check,
  Camera,
  MousePointer2,
  Palette,
  Cpu,
  CodeXml,
  Mic,
  Volume2,
  Lightbulb,
  Mail,
  FileText,
  Workflow,
  ShieldCheck,
  Download,
  Server,
  ListChecks,
} from "lucide-react";
import type { Motif } from "../data/motifs";
type Props = { kind: Motif; t: number };
const { sin, cos, PI } = Math;
const gold = "#ffcf63",
  cyan = "#62eeff",
  mint = "#67ffd1",
  violet = "#bd98ff";
const glow = { filter: "drop-shadow(0 0 6px currentColor)" };
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const rows = (n: number, fn: (i: number) => ReactNode) =>
  Array.from({ length: n }, (_, i) => <g key={i}>{fn(i)}</g>);
function Stage({
  kind,
  t,
  children,
  tilt = 1,
}: Props & { children: ReactNode; tilt?: number }) {
  return (
    <svg
      width={440}
      height={350}
      viewBox="-220 -175 440 350"
      style={{
        position: "absolute",
        left: 565,
        top: 420,
        overflow: "visible",
        transform: `perspective(1100px) rotateY(${tilt * (-12 + 8 * sin(t / 24))}deg) rotateX(${tilt * 7}deg)`,
        filter: "drop-shadow(0 13px 10px #000b)",
      }}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id={kind + "-glass"} x2=".82" y2="1">
          <stop stopColor="#526174" />
          <stop offset=".18" stopColor="#1c2a42" />
          <stop offset=".62" stopColor="#0d111e" />
          <stop offset="1" stopColor="#302447" />
        </linearGradient>
        <linearGradient id={kind + "-metal"}>
          <stop stopColor="#9b5522" />
          <stop offset=".26" stopColor="#fff8ce" />
          <stop offset=".6" stopColor="#f4af42" />
          <stop offset="1" stopColor="#ae6127" />
        </linearGradient>
      </defs>
      {children}
    </svg>
  );
}
function panel(
  kind: Motif,
  x: number,
  y: number,
  w: number,
  h: number,
  color = gold,
  r = 20,
) {
  return (
    <g>
      <rect
        x={x - 3}
        y={y + 9}
        width={w}
        height={h}
        rx={r}
        fill={`url(#${kind}-metal)`}
      />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={r}
        fill={`url(#${kind}-glass)`}
        stroke={color}
        strokeWidth={3}
      />
    </g>
  );
}
function laser(t: number, w: number, h: number) {
  const y = sin(t / 13) * h;
  return (
    <g transform={`translate(0 ${y})`} color={cyan} style={glow}>
      <path d={`M${-w} 0H${w}`} stroke={cyan} strokeWidth={5} />
      <circle cx={w * sin(t / 7)} r={5} fill="white" />
    </g>
  );
}
export function Device({ kind, t }: Props) {
  const phone = kind === "globe-languages";
  const camera = ["camera-motion", "photo-frame", "video-lens"].includes(kind);
  const Symbol =
    kind === "api-chip"
      ? Cpu
      : kind === "design-palette"
        ? Palette
        : kind === "cursor-click"
          ? MousePointer2
          : CodeXml;
  return (
    <Stage kind={kind} t={t}>
      {phone ? (
        <g transform="rotate(9)">
          {panel(kind, -97, -164, 194, 324, gold, 32)}
          <rect x={-34} y={-149} width={68} height={10} rx={5} fill="#030716" />
          <Globe
            x={-65}
            y={-110}
            size={130}
            color={cyan}
            strokeWidth={1.2}
            style={glow}
          />
          {rows(2, (i) => (
            <g
              transform={`translate(${i ? 58 : -60} ${46 + i * 65 + 6 * sin(t / 9 + i)})`}
            >
              <path
                d="M-83 -26H70Q88 -26 88 -8V10Q88 26 70 26H-53L-75 38V26H-83Q-98 26 -98 8V-10Q-98 -26 -83 -26"
                fill={i ? "#263047" : "#312452"}
                stroke={i ? cyan : violet}
                strokeWidth={3}
              />
              <Languages x={-82} y={-18} size={36} color={gold} />
              {rows(11, (j) => (
                <rect
                  x={-30 + j * 10}
                  y={-7 - 10 * sin(t / 6 + j + i) ** 2}
                  width={6}
                  height={14 + 20 * sin(t / 6 + j + i) ** 2}
                  rx={3}
                  fill={i ? cyan : violet}
                />
              ))}
            </g>
          ))}
        </g>
      ) : camera ? (
        <g>
          {panel(kind, -181, -100, 362, 208)}
          {panel(kind, -118, -138, 104, 34, cyan, 8)}
          <Camera x={-154} y={-68} size={54} color={gold} />
          {rows(4, (i) => (
            <circle
              r={94 - 18 * i}
              fill={i % 2 ? "#12162f" : "#263556"}
              stroke={i % 2 ? cyan : gold}
              strokeWidth={4}
            />
          ))}
          <g transform={`translate(${23 * sin(t / 12)} ${18 * cos(t / 17)})`}>
            {rows(4, (i) => (
              <path
                transform={`rotate(${i * 90})`}
                d="M-49 -26V-49H-26"
                fill="none"
                stroke={mint}
                strokeWidth={6}
              />
            ))}
          </g>
          <circle cx={142} cy={-60} r={9} fill={mint} />
        </g>
      ) : (
        <g>
          {panel(kind, -174, -126, 348, 221)}
          <path d="M-174 104H174L213 139H-213Z" fill={`url(#${kind}-metal)`} />
          <path d="M-47 116H47L53 129H-53Z" fill="#38272b" />
          {rows(3, (i) => (
            <circle
              cx={-150 + 20 * i}
              cy={-104}
              r={5}
              fill={[gold, cyan, violet][i]}
            />
          ))}
          <Symbol x={-150} y={-56} size={110} color={gold} style={glow} />
          {rows(6, (i) => (
            <rect
              x={-12 + (i % 2) * 20}
              y={-68 + i * 24}
              width={100 + 38 * sin(i * 2 + t / 24)}
              height={9}
              rx={4}
              fill={[cyan, violet, mint][i % 3]}
            />
          ))}
          {laser(t, 163, 75)}
        </g>
      )}
    </Stage>
  );
}
export function Compare({ kind, t }: Props) {
  const progress = clamp((t - 23) / 12);
  return (
    <Stage kind={kind} t={t} tilt={0.3}>
      {rows(2, (i) => (
        <g
          transform={`translate(${i ? 105 : -105} -14) rotate(${(i ? 1 : -1) * (5 + 2 * cos(t / 18))})`}
        >
          {panel(kind, -88, -128, 176, 249, i ? cyan : gold)}
          <text
            x={-60}
            y={-70}
            fill={i ? cyan : gold}
            fontSize={43}
            fontWeight={800}
          >
            {i ? "B" : "A"}
          </text>
          {rows(5, (j) => (
            <rect
              x={-61}
              y={-43 + j * 29}
              height={12}
              rx={6}
              width={j === 2 ? (i ? 125 : 69) : 105 + 17 * cos(j + kind.length)}
              fill={j === 2 ? (i ? mint : gold) : "#b6c8df"}
              opacity={j === 2 ? 1 : 0.66}
            />
          ))}
          <path
            d={i ? "M32 -83H62M47 -98V-68" : "M32 -83H62"}
            stroke={i ? mint : gold}
            strokeWidth={6}
          />
        </g>
      ))}
      {laser(t, 203, 85)}
      <g transform={`translate(0 108) scale(${progress})`}>
        <circle r={42} fill="#07302e" stroke={mint} strokeWidth={4} />
        <Check
          x={-28}
          y={-28}
          size={56}
          color={gold}
          strokeWidth={3}
          style={glow}
        />
      </g>
    </Stage>
  );
}
export function Steps({ kind, t }: Props) {
  const Symbol =
    (
      {
        "document-page": FileText,
        "idea-bulb": Lightbulb,
        "workflow-nodes": Workflow,
        "mail-inbox": Mail,
        "shield-guard": ShieldCheck,
        "download-box": Download,
        "server-stacks": Server,
      } as Record<string, typeof Check>
    )[kind] ?? ListChecks;
  return (
    <Stage kind={kind} t={t}>
      {rows(3, (i) => {
        const u = clamp((t - 12 * i) / 11),
          done = clamp((t - 12 * i - 10) / 9);
        return (
          <g
            opacity={u}
            transform={`translate(${78 * (1 - u) ** 3} ${(i - 1) * 100})`}
          >
            {panel(kind, -182, -38, 364, 76, [cyan, violet, gold][i], 16)}
            <Symbol
              x={-162}
              y={-22}
              size={44}
              color={[cyan, violet, gold][i]}
            />
            <rect
              x={-93}
              y={-13}
              width={(162 - 17 * i) * u}
              height={11}
              rx={5}
              fill="#f3f6ff"
            />
            <rect
              x={-93}
              y={9}
              width={(103 + 17 * i) * u}
              height={8}
              rx={4}
              fill={cyan}
            />
            <path
              d="M104 0l17 16 32 -36"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - done}
              strokeWidth={9}
              stroke={gold}
              fill="none"
              color={gold}
              style={glow}
            />
          </g>
        );
      })}
    </Stage>
  );
}
export function Signal({ kind, t }: Props) {
  const audio = ["voice-mic", "audio-speaker", "dna-helix"].includes(kind);
  const Symbol = kind === "voice-mic" ? Mic : Volume2;
  return (
    <Stage kind={kind} t={t} tilt={0.55}>
      {audio ? (
        <g>
          {rows(31, (i) => {
            const h =
              12 +
              (94 - 4 * Math.abs(i - 15)) *
                (0.5 + 0.5 * sin(i * 0.64 + t * 0.28));
            return (
              <rect
                x={i * 13 - 199}
                y={-h}
                height={2 * h}
                width={9}
                rx={4}
                fill={i % 4 === 0 ? gold : cyan}
              />
            );
          })}
          {kind !== "dna-helix" && (
            <Symbol x={-32} y={-161} size={64} color={gold} />
          )}
          <path d="M-182 126H182" stroke={violet} strokeWidth={4} />
          <circle cx={-182 + 364 * clamp(t / 90)} cy={126} r={9} fill={gold} />
        </g>
      ) : (
        <g>
          <circle r={154} fill="#061e27" stroke={cyan} strokeWidth={3} />
          {rows(3, (i) => (
            <circle
              r={38 * (i + 1)}
              stroke="#4cdade80"
              strokeWidth={2}
              fill="none"
            />
          ))}
          {rows(12, (i) => (
            <path
              d="M0 -155V0"
              transform={`rotate(${i * 30})`}
              stroke="#65deed59"
              strokeWidth={2}
            />
          ))}
          {rows(60, (i) => (
            <path
              d={i % 5 ? "M0 -163v5" : "M0 -169v11"}
              transform={`rotate(${i * 6})`}
              stroke={gold}
              strokeWidth={3}
            />
          ))}
          <g transform={`rotate(${t * 4 + kind.length * 8})`}>
            {rows(20, (i) => (
              <path
                d="M0 0V-151L11 -150Z"
                transform={`rotate(${-4 * i})`}
                fill={mint}
                opacity={0.55 - i * 0.026}
              />
            ))}
            <path
              d="M0 0V-153"
              stroke={mint}
              strokeWidth={5}
              color={mint}
              style={glow}
            />
          </g>
          {rows(5, (i) => {
            const a = i * 2.35 + kind.length,
              r = 47 + i * 21,
              p = (t / 32 + i * 0.4) % 1;
            return (
              <g transform={`translate(${r * cos(a)} ${r * sin(a)})`}>
                <circle
                  r={7 + 19 * p}
                  stroke={gold}
                  opacity={1 - p}
                  strokeWidth={3}
                  fill="none"
                />
                <circle r={7} fill={gold} color={gold} style={glow} />
              </g>
            );
          })}
        </g>
      )}
    </Stage>
  );
}
