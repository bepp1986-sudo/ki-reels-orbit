import type { ReactNode } from "react";
import { spring, interpolate } from "remotion";
import type { Visual } from "../data/episode";

const gold = "#ffca59",
  cyan = "#53defe",
  mint = "#4af4ba",
  coral = "#ff765c";
const colors = [cyan, gold, mint],
  three = [0, 1, 2],
  { sin, cos } = Math;
const pop = (frame: number) =>
  spring({
    fps: 30,
    frame: Math.max(frame, 0),
    durationInFrames: 14,
    config: { damping: 13, stiffness: 165 },
  });
const visible = { overflow: "visible" } as const;
const glow = { textShadow: "0 0 12px currentColor" };
function Sheet({
  x = 25,
  y = 19,
  w = 360,
  h = 226,
  color = gold,
  pose = "",
  children,
}: {
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  color?: string;
  pose?: string;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        ...visible,
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        color,
        transform: pose,
        transformStyle: "preserve-3d",
        borderRadius: 18,
        background:
          "linear-gradient(140deg,#ffffff30,#132230f5 34%,#080e19f5 80%,#343944)",
        outline: "2px solid currentColor",
        boxShadow:
          "inset 0 2px 3px #fff9,inset 0 0 24px " +
          color +
          "22,0 6px 0 #493923,0 8px 0 " +
          color +
          "77,0 15px 26px #000b,0 0 18px " +
          color +
          "33",
      }}
    >
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        style={visible}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </div>
  );
}
function Layer({ children, z = 20 }: { children: ReactNode; z?: number }) {
  return (
    <svg
      width="410"
      height="266"
      viewBox="0 0 410 266"
      style={{
        ...visible,
        position: "absolute",
        left: 0,
        top: 0,
        transform: `translateZ(${z}px)`,
      }}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      {children}
    </svg>
  );
}
function Check({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="21" fill="#063c32" stroke={mint} strokeWidth="3" />
      <path d="M-11 0l8 9L12 -9" stroke={mint} strokeWidth="6" />
    </g>
  );
}
function Compare({ t, diff }: { t: number; diff: boolean }) {
  const scan = 38 + (183 * (1 - cos(t / 14))) / 2;
  return (
    <>
      {[0, 1].map((i) => {
        const color = diff ? (i ? mint : coral) : i ? cyan : gold;
        const widths = i
          ? [110, 74, 112, 89, 61, 92, 120]
          : [74, 107, 65, 123, 98, 57, 79];
        return (
          <Sheet
            key={i}
            x={i ? 243 : 1}
            y={15}
            w={166}
            h={232}
            color={color}
            pose={`rotateY(${(i ? -1 : 1) * (12 + 5 * sin(t / 21))}deg) rotateZ(${i ? 3 : -3}deg) translateY(${5 * sin(t / 14 + i * 3)}px)`}
          >
            <text x="17" y="33" fill={color} fontSize="23" fontWeight="800">
              Entwurf {i ? "B" : "A"}
            </text>
            {widths.map((w, j) => {
              const mark = diff && (j === 1 || j === 4);
              return (
                <g key={j} transform={`translate(0 ${58 + j * 25})`}>
                  {mark && (
                    <>
                      <rect
                        x="7"
                        y="-13"
                        width="152"
                        height="26"
                        rx="6"
                        fill={color + "44"}
                        stroke={color}
                      />
                      <text
                        x="11"
                        y="9"
                        fontSize="28"
                        fontWeight="800"
                        fill={color}
                      >
                        {i ? "+" : "−"}
                      </text>
                    </>
                  )}
                  <rect
                    x={mark ? 39 : 18}
                    y="-4"
                    height="8"
                    width={w}
                    rx="4"
                    fill={mark ? color : "#c8deed"}
                    opacity={mark ? 1 : 0.7}
                  />
                </g>
              );
            })}
          </Sheet>
        );
      })}
      <Layer z={6}>
        {diff &&
          [98, 173].map((y, i) => (
            <g key={y}>
              <path
                d={`M159 ${y + 5 * sin(t / 14)} L205 ${y} L251 ${y - 5 * sin(t / 14)}`}
                stroke={gold}
                strokeWidth="4"
                strokeDasharray="7 5"
                strokeDashoffset={-t}
              />
              <g opacity={0.8 + 0.2 * sin(t / 4 + i)}>
                <circle
                  cx={205}
                  cy={y}
                  r={24}
                  stroke={gold}
                  strokeWidth={3}
                  fill="#37200a"
                />
                <text
                  x={205}
                  y={y + 11}
                  textAnchor="middle"
                  fill={gold}
                  fontSize={38}
                  fontWeight={800}
                  style={glow}
                >
                  ≠
                </text>
              </g>
            </g>
          ))}
        <g transform={`translate(0 ${scan})`}>
          {[21, 9, 3].map((w, i) => (
            <path
              key={w}
              d="M-4 0H414"
              stroke={i === 2 ? "white" : cyan}
              opacity={[0.13, 0.45, 1][i]}
              strokeWidth={w}
            />
          ))}
        </g>
      </Layer>
    </>
  );
}
function Document({ kind, t }: { kind: Visual; t: number }) {
  const list = kind === "checklist",
    seal = kind === "fact-check",
    focus = kind === "highlight-lines";
  return (
    <>
      <Sheet
        x={51}
        w={308}
        pose={`rotateY(${-12 + sin(t / 17) * 6}deg) rotateZ(-4deg)`}
      >
        {list && (
          <rect
            x="98"
            y="-13"
            width="112"
            height="36"
            rx="10"
            stroke="#fff4b9"
            strokeWidth="3"
            fill="#c18a24"
          />
        )}
        {three.map((i) => {
          const p = pop(t - 4 - i * 16);
          return (
            <g key={i} transform={`translate(43 ${56 + 60 * i})`}>
              {list ? (
                <>
                  <rect
                    x="-18"
                    y="-18"
                    width="36"
                    height="36"
                    rx="9"
                    stroke={gold}
                    strokeWidth="3"
                  />
                  <Check x={0} y={0} s={p} />
                </>
              ) : (
                !focus &&
                !seal && (
                  <circle
                    r={12 * p}
                    fill={gold}
                    stroke="#fff0ae"
                    strokeWidth={6 * p}
                    strokeOpacity={0.6 + 0.4 * sin(t / 5 + i)}
                  />
                )
              )}
              <g
                transform={`translate(${seal || focus ? -20 : 37} 0) scale(${list ? 1 : p} 1)`}
              >
                {focus && i !== 1 && (
                  <rect
                    x="-6"
                    y="-17"
                    width="231"
                    height="33"
                    fill="#ffb40070"
                    stroke={gold}
                    rx="6"
                  />
                )}
                <rect
                  y="-9"
                  width={184 - i * 16}
                  height="12"
                  rx="5"
                  fill={focus ? gold : "#f7e9c6"}
                />
                <rect
                  y="11"
                  width={125 + i * 12}
                  height="6"
                  rx="3"
                  fill={cyan}
                  opacity=".65"
                />
              </g>
            </g>
          );
        })}
      </Sheet>
      {focus && (
        <Layer>
          <g
            transform={`translate(${233 + 45 * sin(t / 17)} ${129 - 61 * cos(t / 14)})`}
            stroke={gold}
          >
            <path d="M39 39l53 53" strokeWidth="20" />
            <circle r="58" fill="#50edff33" strokeWidth="9" />
            <path d="M-39 0Q-35 -32 -9 -39" stroke="white" strokeWidth="6" />
          </g>
        </Layer>
      )}
      {seal && (
        <Layer>
          <g
            transform={`translate(289 167) scale(${pop(t - 17)}) rotate(${8 * sin(t / 16)})`}
          >
            <path d="M-39 34l-13 68 48-25 43 23-5-70" fill="#b8730c" />
            <circle
              r="64"
              fill="#593707"
              stroke={gold}
              strokeWidth="13"
              strokeDasharray="6 4"
            />
            <circle r="53" stroke={gold} strokeWidth="5" />
            <path d="M-28 1l20 20L30 -21" stroke={gold} strokeWidth="13" />
          </g>
        </Layer>
      )}
    </>
  );
}
function Photo({ t, camera }: { t: number; camera: boolean }) {
  const zoom = camera ? 1 + (0.22 * (1 - cos(t / 15))) / 2 : 1;
  return (
    <>
      <Sheet
        color={cyan}
        pose={`rotateY(${-14 + 8 * sin(t / 16)}deg) rotateZ(-3deg)`}
      >
        <g
          transform={`translate(${180 + 12 * sin(t / 13)} 113) scale(${zoom})`}
        >
          <circle
            cx="69"
            cy="-38"
            r="26"
            fill="#ef982d"
            stroke="#ffe0a2"
            strokeWidth="4"
          />
          <path
            d="M-130 58L-49 -50 12 23 51 -13 125 58Z"
            stroke={cyan}
            fill="#106688"
            strokeWidth="5"
          />
          <path d="M-80 -8l31 -42 32 39-30 -13Z" fill="#cffaff" />
          <path d="M-126 68H126M-80 80H55" stroke={mint} strokeWidth="4" />
        </g>
        {camera && (
          <>
            <path
              d="M120 0V226M240 0V226M0 75H360M0 151H360"
              stroke="#fff7"
              strokeWidth="2"
            />
            <circle
              cx={34}
              cy={32}
              r={11}
              fill="#ff4040"
              opacity={0.65 + 0.35 * cos(t / 4)}
            />
            <text x="54" y="40" fill="white" fontWeight={800} fontSize="23">
              REC
            </text>
          </>
        )}
        {[
          [12, 12],
          [348, 12],
          [348, 214],
          [12, 214],
        ].map(([x, y], i) => (
          <path
            key={i}
            transform={`translate(${x} ${y}) rotate(${90 * i})`}
            d="M0 33V0H33"
            stroke={gold}
            strokeWidth={7}
          />
        ))}
      </Sheet>
      {camera && (
        <Layer z={47}>
          <g transform={`translate(${9 * sin(t / 11)} 0)`}>
            <path
              d="M52 211Q226 250 348 101"
              stroke="#362207"
              strokeWidth="23"
            />
            <path d="M52 211Q226 250 348 101" stroke={gold} strokeWidth="14" />
            <path
              d="M52 211Q226 250 348 101"
              stroke="white"
              strokeWidth="4"
              strokeDasharray="19 26"
              strokeDashoffset={-t * 3}
            />
            <path
              d="M302 99L365 79 354 145Z"
              fill={gold}
              stroke="#fff4be"
              strokeWidth="3"
            />
          </g>
        </Layer>
      )}
    </>
  );
}
function Tree({ t, sources }: { t: number; sources: boolean }) {
  return (
    <>
      <Layer z={-16}>
        {three.map((i) => (
          <path
            key={i}
            d={`M205 62V108H${68 + i * 137}V166`}
            stroke={cyan}
            strokeWidth="5"
            strokeDasharray="14 6"
            strokeDashoffset={-t * 2}
          />
        ))}
      </Layer>
      <Sheet x={124} y={5} w={162} h={68} pose="translateZ(12px)">
        <path d="M28 25H133M28 42H93" stroke={gold} strokeWidth="8" />
      </Sheet>
      {three.map((i) => (
        <Sheet
          key={i}
          x={12 + i * 137}
          y={143}
          w={112}
          h={101}
          color={colors[i]}
          pose={`rotateY(${(i - 1) * -20}deg) translateY(${6 * sin(t / 11 + i)}px) scale(${pop(t - 8 - i * 8)})`}
        >
          <path
            d="M19 30H90M19 50H70M19 70H83"
            stroke={colors[i]}
            strokeWidth="7"
          />
          {sources && (
            <g transform={`translate(86 5) rotate(${12 * sin(t / 9)})`}>
              <path
                d="M0 -32L10 -15 30 -10 23 10 16 28 0 23 -19 29 -24 9 -30 -11 -10 -15Z"
                fill={gold}
              />
              <path d="M-13 0l10 10L13 -10" stroke="#291703" strokeWidth="6" />
            </g>
          )}
        </Sheet>
      ))}
    </>
  );
}
function Radar({ t, search }: { t: number; search: boolean }) {
  return (
    <>
      <Layer z={-18}>
        <g transform="translate(205 136)">
          <path d="M-169 0H169M0 -127V127" stroke={cyan} strokeWidth="2" />
          {three.map((i) => (
            <circle
              key={i}
              r={40 + i * 42 + 7 * sin(t / 7 - i)}
              fill="#25beee15"
              stroke={cyan}
              strokeWidth="3"
              opacity={0.65 + 0.35 * sin(t / 7 - i)}
            />
          ))}
          <path
            d="M0 0L122 0A122 122 0 0 0 80 -92Z"
            transform={`rotate(${t * 6})`}
            fill="#49ffbb45"
            stroke={mint}
            strokeWidth="2"
          />
        </g>
      </Layer>
      {search ? (
        <Sheet
          x={148}
          y={79}
          w={114}
          h={114}
          pose={`rotateY(${26 * sin(t / 16)}deg) rotateZ(45deg) scale(${1 + 0.09 * sin(t / 5)})`}
        >
          <text
            transform="rotate(-45 57 57)"
            x="57"
            y="88"
            textAnchor="middle"
            fill={gold}
            fontSize={88}
            fontWeight={800}
            style={glow}
          >
            ?
          </text>
        </Sheet>
      ) : (
        three.map((i) => (
          <Sheet
            key={i}
            x={39 + 121 * i}
            y={i === 1 ? 20 : 143}
            w={90}
            h={90}
            color={colors[i]}
            pose={`translateZ(${22 * sin(t / 9 + i * 2)}px) rotateY(${16 * (1 - i)}deg) scale(${pop(t - i * 12)})`}
          >
            <circle cx={45} cy={29} r={17} fill={colors[i]} />
            <path d="M15 76Q20 29 75 76Z" fill={colors[i]} />
          </Sheet>
        ))
      )}
    </>
  );
}
function Board({ t, sort }: { t: number; sort: boolean }) {
  return (
    <>
      {!sort && (
        <Sheet pose="rotateY(-12deg)">
          <path d="M32 30V180H321" stroke="#fff9" strokeWidth="4" />
          <path
            d="M47 146L112 91 169 118 278 41M241 41H278V77"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={Math.max(0, 1 - t / 42)}
            stroke={mint}
            strokeWidth="8"
          />
        </Sheet>
      )}
      {Array.from({ length: sort ? 9 : 3 }, (_, i) => {
        const j = i % 3,
          k = Math.floor(i / 3),
          a = t / 9 + i * 2;
        const drift = sort
          ? interpolate(t, [12 + i, 60 + i], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          : 0;
        const x = sort ? 23 + j * 131 : 61 + j * 101,
          y = sort ? 12 + k * 83 : 167;
        return (
          <Sheet
            key={i}
            x={x}
            y={y}
            w={91}
            h={68}
            color={colors[j]}
            pose={`translate3d(${drift * (160 - x + 113 * cos(a))}px,${drift * (94 - y + 78 * sin(a)) + 4 * sin(t / 11 + j)}px,${24 + drift * 40}px) rotateZ(${sort ? drift * 160 * sin(a) : j * 10 - 10}deg) scale(${pop(t - 3 * i)})`}
          >
            <rect width="91" height="68" rx="17" fill={colors[j] + "55"} />
            <path d="M13 21H73M13 36H53" stroke={colors[j]} strokeWidth="6" />
          </Sheet>
        );
      })}
    </>
  );
}
function Gallery({ t, video }: { t: number; video: boolean }) {
  const selection = Math.min(2, Math.floor(t / 30));
  return (
    <>
      {[0, 2, 1].map((i) => {
        const chosen = video && i === selection;
        return (
          <Sheet
            key={i}
            x={i * 114}
            y={45 + 21 * Math.abs(i - 1)}
            w={180}
            h={150}
            color={chosen ? gold : video ? cyan : colors[i]}
            pose={`translateZ(${chosen ? 86 : i === 1 ? 36 : 0}px) rotateZ(${(i - 1) * 14 + 4 * sin(t / 14 + i)}deg) rotateY(${(1 - i) * 18}deg) scale(${pop(t - i * 7)})`}
          >
            {video ? (
              <>
                <rect
                  x="3"
                  y="3"
                  width="174"
                  height="144"
                  rx="16"
                  stroke="currentColor"
                  strokeWidth={chosen ? 7 : 1}
                />
                <path
                  d="M42 22H142M42 128H142"
                  stroke="currentColor"
                  strokeDasharray="8 12"
                  strokeWidth="6"
                />
                <path d="M69 40L127 75 69 110Z" fill="currentColor" />
              </>
            ) : i === 0 ? (
              <>
                {Array.from({ length: 8 }, (_, k) => (
                  <rect
                    key={k}
                    x={14 + 7 * k}
                    y={15 + 7 * k}
                    width={148 - 14 * k}
                    height={120 - 14 * k}
                    stroke={k % 2 ? cyan : "#ff65db"}
                    strokeWidth={3}
                    transform={`rotate(${k * 3 * sin(t / 16)} 88 75)`}
                  />
                ))}
              </>
            ) : i === 1 ? (
              <>
                <circle cx="89" cy="61" r="31" fill={gold} />
                <path
                  d="M22 116L86 67 154 116Z"
                  fill="#121619"
                  stroke={gold}
                  strokeWidth="4"
                />
              </>
            ) : (
              <g transform="translate(22 4)">
                <path d="M9 49L65 14 122 49 65 79Z" fill="#bfffea" />
                <path d="M9 49L65 79V139L9 102Z" fill={mint} />
                <path d="M122 49L65 79V139L122 102Z" fill="#148669" />
              </g>
            )}
          </Sheet>
        );
      })}
    </>
  );
}
export function CaptionVisual({ kind, t }: { kind: Visual; t: number }) {
  switch (kind) {
    case "docs-compare":
    case "diff-scan":
      return <Compare t={t} diff={kind === "diff-scan"} />;
    case "bullets":
    case "checklist":
    case "highlight-lines":
    case "fact-check":
      return <Document t={t} kind={kind} />;
    case "start-image":
    case "camera-motion":
      return <Photo t={t} camera={kind === "camera-motion"} />;
    case "outline":
    case "sources-tree":
      return <Tree t={t} sources={kind === "sources-tree"} />;
    case "audience":
    case "search-radar":
      return <Radar t={t} search={kind === "search-radar"} />;
    case "whiteboard":
    case "notes-sort":
      return <Board t={t} sort={kind === "notes-sort"} />;
    case "style-grid":
    case "video-variants":
      return <Gallery t={t} video={kind === "video-variants"} />;
    case "prompt-box": {
      const text = "Neon über Berlin".slice(0, Math.floor(t / 3));
      return (
        <>
          <Sheet y={97} h={97} pose="rotateY(-12deg)">
            <text
              x={21}
              y={59}
              fill="white"
              fontFamily="monospace"
              fontSize="29"
            >
              {text}
            </text>
            <rect
              x={25 + 17.5 * text.length}
              y={26}
              width="5"
              height="42"
              fill={gold}
              opacity={0.6 + 0.4 * cos(t / 3)}
            />
          </Sheet>
          <Layer>
            {three.map((i) => (
              <path
                key={i}
                d="M0 -23Q3 -3 22 0Q3 3 0 23Q-3 3 -22 0Q-3 -3 0 -23"
                transform={`translate(${116 + i * 87} ${103 - ((t * 1.6 + i * 30) % 93)}) scale(${0.7 + 0.3 * sin(t / 7 + i)})`}
                fill={colors[i]}
              />
            ))}
          </Layer>
        </>
      );
    }
    case "layout-frame":
      return (
        <>
          <Sheet pose="rotateY(-8deg)">
            <path
              d="M176 14V212M16 151H344"
              stroke="#ffffff70"
              strokeDasharray="5 6"
              strokeWidth="2"
            />
          </Sheet>
          <Sheet
            x={42}
            y={37}
            w={144}
            h={119}
            color={cyan}
            pose={`translateZ(14px) scale(${pop(t - 6)})`}
          >
            <circle cx="101" cy="32" r="15" fill={gold} />
            <path d="M11 96L53 33 126 96Z" fill={cyan} />
          </Sheet>
          <Layer>
            <path
              d="M221 75H348M221 109H315"
              stroke={gold}
              strokeWidth="16"
              transform={`translate(${90 * (1 - pop(t - 18))} 0)`}
              opacity={Math.min(1, pop(t - 18))}
            />
            {three.map((i) => (
              <rect
                key={i}
                x={49 + i * 107}
                y={185 + 44 * (1 - pop(t - 30 - i * 7))}
                width={95}
                height={38}
                rx={8}
                fill={colors[i]}
                opacity={Math.min(1, pop(t - 30 - i * 7))}
              />
            ))}
          </Layer>
        </>
      );
  }
}
