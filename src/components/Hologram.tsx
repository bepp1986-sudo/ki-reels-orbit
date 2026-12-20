import type { ReactNode } from "react";
import {
  Languages,
  Globe,
  Check,
  Camera,
  CodeXml,
  Volume2,
  ListChecks,
  Cloud,
  RefreshCw,
  Shield,
  ArrowDown,
  Mic,
  Rocket,
  Image,
  Coins,
  MousePointer2,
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
function Device({ kind, t }: Props) {
  const phone = kind === "smartphone-app";
  const camera = kind === "photo-frame";
  return (
    <>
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
          <CodeXml x={-150} y={-56} size={110} color={gold} style={glow} />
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
    </>
  );
}
function Compare({ kind, t }: Props) {
  const progress = clamp((t - 23) / 12);
  return (
    <>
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
    </>
  );
}
function Steps({ kind, t }: Props) {
  return (
    <>
      {rows(3, (i) => {
        const u = clamp((t - 12 * i) / 11),
          done = clamp((t - 12 * i - 10) / 9);
        return (
          <g
            opacity={u}
            transform={`translate(${78 * (1 - u) ** 3} ${(i - 1) * 100})`}
          >
            {panel(kind, -182, -38, 364, 76, [cyan, violet, gold][i], 16)}
            <ListChecks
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
    </>
  );
}
function Signal({ kind, t }: Props) {
  const audio = kind === "audio-speaker";
  return (
    <>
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
          <Volume2 x={-32} y={-161} size={64} color={gold} />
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
    </>
  );
}
const move = (x: number, y: number, a = 0) =>
  `translate(${x} ${y}) rotate(${a})`;
const dot = (x: number, y: number, r = 6, color = gold) => (
  <circle cx={x} cy={y} r={r} fill={color} color={color} style={glow} />
);
const stroke = (d: string, c = cyan, w = 4) => (
  <path d={d} stroke={c} strokeWidth={w} fill="none" />
);

export function RightScene({ kind, t }: Props) {
  const p = sin(t / 14),
    f = t / 12,
    metal = `url(#${kind}-metal)`,
    glass = `url(#${kind}-glass)`;
  function content() {
    switch (kind) {
      case "smartphone-app":
      case "photo-frame":
      case "laptop-screen":
        return <Device kind={kind} t={t} />;
      case "search-radar":
      case "audio-speaker":
        return <Signal kind={kind} t={t} />;
      case "diff-scan":
        return <Compare kind={kind} t={t} />;
      case "checklist":
        return <Steps kind={kind} t={t} />;
      case "api-chip":
        return (
          <g transform="rotate(-12)">
            {rows(4, (i) => (
              <g transform={move(0, 0, i * 90)}>
                {rows(8, (j) => (
                  <g transform={move(j * 23 - 80, 0)}>
                    {stroke("M0 -110V-147", gold, 10)}
                    {dot(0, -110 - ((t + j * 5) % 40), 4, cyan)}
                  </g>
                ))}
              </g>
            ))}
            {panel(kind, -114, -114, 228, 228)}
            {panel(kind, -78, -80, 156, 151, cyan)}
            <text
              fontSize={80}
              fill={metal}
              textAnchor="middle"
              y={26}
              fontWeight={900}
            >
              AI
            </text>
            {laser(t, 91, 61)}
          </g>
        );
      case "globe-languages":
        return (
          <>
            <circle r={135} fill={glass} stroke={cyan} strokeWidth={4} />
            {rows(6, (i) => (
              <ellipse
                rx={135 * Math.abs(sin(f * 0.3 + (i * PI) / 6))}
                ry={135}
                stroke={cyan}
                opacity={0.55}
                strokeWidth={2}
                fill="none"
              />
            ))}
            {rows(5, (i) => (
              <ellipse
                rx={Math.sqrt(135 ** 2 - ((i - 2) * 46) ** 2)}
                ry={24}
                cy={(i - 2) * 46}
                stroke={mint}
                opacity={0.55}
                fill="none"
                strokeWidth={2}
              />
            ))}
            {rows(3, (i) => (
              <g transform={move(0, 0, i * 52 - 41)}>
                <ellipse
                  rx={181}
                  ry={57}
                  fill="none"
                  stroke={gold}
                  strokeWidth={3}
                />
                {dot(181 * cos(f + i), 57 * sin(f + i), 9)}
              </g>
            ))}
          </>
        );
      case "coins-chart":
        return (
          <>
            {rows(4, (i) =>
              rows(2 + i * 2, (j) => (
                <g
                  opacity={clamp((t - j * 4) / 6)}
                  transform={move(-150 + 100 * i, 123 - j * 25)}
                >
                  <rect
                    x={-43}
                    y={-11}
                    width={86}
                    height={22}
                    fill={metal}
                    rx={6}
                  />
                  <ellipse
                    rx={43}
                    ry={11}
                    cy={-11}
                    fill={gold}
                    stroke="#fff1ba"
                    strokeWidth={2}
                  />
                </g>
              )),
            )}
            {stroke(
              "M-194 22L-80 -51L-28 -29L166 -152H118 M166 -152V-104",
              mint,
              8,
            )}
            <Coins x={-190} y={-146} size={67} color={gold} />
          </>
        );
      case "dna-helix":
        return (
          <g transform="rotate(-29)">
            {rows(19, (i) => {
              const x = 93 * sin(i * 0.36 + f),
                y = i * 16 - 144;
              return (
                <g>
                  {stroke(`M${-x} ${y}h${2 * x}`, gold, 4)}
                  {dot(x, y, 9, cyan)}
                  {dot(-x, y, 9, violet)}
                </g>
              );
            })}
            {laser(t, 133, 126)}
          </g>
        );
      case "shield-guard":
        return (
          <>
            <Shield
              size={310}
              x={-155}
              y={-155}
              color={gold}
              fill={glass}
              strokeWidth={1}
            />
            <path
              d="M-65 -8l46 46 88 -99"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - clamp(t / 28)}
              stroke={mint}
              strokeWidth={17}
              fill="none"
              color={mint}
              style={glow}
            />
            {laser(t, 145, 105)}
          </>
        );
      case "server-stacks":
        return (
          <g transform="skewY(-7)">
            {rows(3, (i) => (
              <g transform={move(-28, (i - 1) * 95)}>
                {panel(kind, -142, -34, 284, 68, cyan, 12)}
                {rows(10, (j) => stroke(`M${j * 13 - 116} -13v26`, gold, 5))}
                {rows(3, (j) =>
                  dot(
                    60 + j * 28,
                    0,
                    7,
                    sin(f * 4 + j + i) > 0 ? mint : violet,
                  ),
                )}
                {stroke("M142 0h60v-50", violet, 3)}
                {dot(202, -(t * 2 + i * 8) % 50)}
              </g>
            ))}
          </g>
        );
      case "cloud-sync":
        return (
          <>
            {rows(3, (i) => (
              <g transform={move((i - 1) * 149, 100)}>
                {stroke(`M0 0V-66L${(1 - i) * 83} -123`, cyan, 4)}
                {dot(0, -(t * 2 + i * 23) % 66, 6, mint)}
                {panel(kind, -46, -26, 92, 55, i === 1 ? gold : cyan, 12)}
                {rows(2, (j) =>
                  stroke(
                    `M-23 ${j * 16 - 9}h${45 - j * 14}`,
                    i === 1 ? gold : cyan,
                    5,
                  ),
                )}
              </g>
            ))}
            <Cloud
              x={-157}
              y={-203}
              size={314}
              color={gold}
              fill={glass}
              strokeWidth={0.85}
            />
            <g transform={move(0, -46, t * 4)}>
              <RefreshCw size={85} x={-42} y={-42} color={mint} style={glow} />
            </g>
          </>
        );
      case "download-box":
        return (
          <g transform={move(0, 24)}>
            <path
              d="M-139 -47L0 -103L139 -47V63L0 123L-139 63Z"
              fill={glass}
              stroke={gold}
              strokeWidth={5}
            />
            {stroke("M-139 -47L0 12L139 -47M0 12V123", cyan, 5)}
            <path
              d="M-139 -47L-193 -95L-58 -151L0 -103L58 -151L193 -95L139 -47L0 -103Z"
              fill={metal}
            />
            <ArrowDown
              x={-54}
              y={-143 + 39 * p}
              size={108}
              color={mint}
              strokeWidth={3}
              style={glow}
            />
          </g>
        );
      case "document-page":
        return (
          <>
            {panel(kind, -148, -152, 239, 291)}
            {rows(7, (i) =>
              stroke(
                `M-116 ${i * 33 - 105}h${145 + 24 * cos(i)}`,
                i === 3 ? gold : cyan,
                7,
              ),
            )}
            <g transform={move(30 + 56 * p, 18 + 29 * cos(f))}>
              {stroke("M47 48L120 121", metal, 24)}
              <circle r={76} fill="#124266dd" stroke={gold} strokeWidth={9} />
              {rows(3, (i) =>
                stroke(
                  `M-47 ${i * 27 - 27}h${94 - i * 9}`,
                  i === 1 ? gold : mint,
                  9,
                ),
              )}
            </g>
          </>
        );
      case "scale-balance":
        return (
          <>
            {panel(kind, -107, 111, 214, 31)}
            {stroke("M0 -122V116", gold, 14)}
            <g transform={move(0, -85, 11 * p)}>
              {stroke("M-135 0H135", metal, 12)}
              {dot(0, 0, 15)}
              {rows(2, (i) => (
                <g transform={move(i ? 133 : -133, 0, -11 * p)}>
                  {stroke("M-67 130L0 0L67 130", cyan, 3)}
                  <path d="M-70 130H70Q0 232 -70 130" fill={metal} />
                </g>
              ))}
            </g>
          </>
        );
      case "compass-nav":
        return (
          <>
            <circle r={151} fill={glass} stroke={gold} strokeWidth={7} />
            {rows(32, (i) => (
              <g transform={move(0, 0, i * 11.25)}>
                {stroke("M0 -139v" + (i % 4 ? 11 : 25), cyan, 4)}
              </g>
            ))}
            <g transform={move(0, 0, 30 + 42 * p)}>
              <path d="M0 -120L34 0L0 120L-34 0Z" fill={metal} />
              <path d="M0 120L34 0H-34Z" fill={cyan} />
              {dot(0, 0, 12)}
            </g>
          </>
        );
      case "voice-mic":
        return (
          <>
            {rows(2, (i) => (
              <g transform={move(i ? 109 : -109, 0)}>
                {rows(6, (j) => {
                  const h = 12 + 56 * sin(j + f * 2) ** 2;
                  return stroke(
                    `M${j * 17 * (i ? 1 : -1)} ${-h}v${2 * h}`,
                    cyan,
                    8,
                  );
                })}
              </g>
            ))}
            <Mic
              x={-116}
              y={-116}
              size={232}
              color={gold}
              strokeWidth={1.6}
              style={glow}
            />
          </>
        );
      case "glass-layers":
        return (
          <>
            {rows(3, (i) => (
              <g
                transform={move(
                  -49 + i * 49,
                  43 - i * 43 + 10 * sin(f + i),
                  -10 + i * 8,
                )}
              >
                {panel(kind, -124, -88, 248, 176, [violet, cyan, gold][i])}
                {i === 2 && (
                  <Image
                    x={-78}
                    y={-77}
                    size={154}
                    color={mint}
                    strokeWidth={1.3}
                  />
                )}
              </g>
            ))}
            <MousePointer2
              x={65 + 41 * p}
              y={5}
              size={81}
              color={gold}
              fill={glass}
            />
          </>
        );
      case "calendar-matrix":
        return (
          <>
            {panel(kind, -172, -128, 344, 270)}
            {rows(2, (i) => stroke(`M${i ? 104 : -104} -153v50`, gold, 16))}
            {stroke("M-167 -78H167", cyan, 3)}
            {rows(28, (i) => (
              <rect
                x={-151 + (i % 7) * 44}
                y={-55 + Math.floor(i / 7) * 45}
                width={36}
                height={34}
                rx={6}
                fill={
                  i === Math.floor(t / 3) % 28
                    ? gold
                    : i % 5 === 0
                      ? mint
                      : "#44506a"
                }
              />
            ))}
          </>
        );
      case "prompt-terminal":
        return (
          <>
            {panel(kind, -192, -126, 384, 252, mint)}
            {rows(3, (i) =>
              dot(-162 + i * 23, -99, 6, [gold, cyan, violet][i]),
            )}
            {stroke("M-158 -53l28 22 -28 22", gold, 8)}
            <text
              x={-109}
              y={-14}
              fill={mint}
              fontSize={40}
              fontFamily="monospace"
            >
              {"Prompt".slice(0, Math.floor(t / 4))}
              {sin(f * 4) > 0 ? "_" : ""}
            </text>
            {rows(2, (i) =>
              stroke(
                `M-149 ${i * 33 + 37}h${(285 - i * 87) * clamp((t - 24 - i * 12) / 16)}`,
                cyan,
                10,
              ),
            )}
          </>
        );
      case "rocket-growth":
        return (
          <>
            <path
              d="M-182 128Q0 119 141 -132"
              stroke={cyan}
              strokeWidth={6}
              fill="none"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - clamp(t / 72)}
            />
            {rows(5, (i) => dot(-170 + i * 58, 123 - 9 * i * i, 7))}
            <Rocket
              x={-112 + 190 * clamp(t / 72)}
              y={-8 - 155 * clamp(t / 72) ** 2}
              size={129}
              color={gold}
              fill={glass}
              style={glow}
            />
          </>
        );
      case "crystal-prism":
        return (
          <>
            {rows(5, (i) => {
              const y = (i - 2) * 60;
              return (
                <g>
                  {stroke(
                    `M25 0L185 ${y}`,
                    [violet, cyan, mint, gold, "#fc869e"][i],
                    4,
                  )}
                  {dot(185, y, 8, [violet, cyan, mint, gold, "#fc869e"][i])}
                </g>
              );
            })}
            {rows(4, (i) => (
              <g transform={move(-197, i * 33 - 49)}>
                {stroke("M0 0h128", cyan, 2)}
                {dot((t * 3 + i * 24) % 122, 0, 5)}
              </g>
            ))}
            <g transform={move(-12, 0, 10 * p)}>
              <path
                d="M0 -153L110 40L0 152L-110 40Z"
                fill={glass}
                stroke={gold}
                strokeWidth={5}
              />
              <path
                d={`M0 -153L${48 * p} 41L0 152L-110 40Z`}
                fill="#8859efaa"
                stroke={cyan}
                strokeWidth={3}
              />
              {stroke("M-110 40H110", mint, 3)}
              {dot(48 * p, 40, 12)}
            </g>
          </>
        );
      default: {
        const missing: never = kind;
        throw Error(missing);
      }
    }
  }
  const tilt =
    kind === "diff-scan"
      ? 0.3
      : kind === "search-radar" || kind === "audio-speaker"
        ? 0.55
        : 1;
  return (
    <Stage kind={kind} t={t} tilt={tilt}>
      {content()}
    </Stage>
  );
}
