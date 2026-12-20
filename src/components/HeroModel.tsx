import type { Hero } from "../data/heroes";
import type { ReactNode } from "react";
const { sin, cos, PI } = Math;
const gold = "url(#heroGold)",
  steel = "url(#heroSteel)",
  glass = "url(#heroGlass)",
  orb = "url(#heroOrb)",
  cyan = "#57faff",
  warm = "#ffdc78",
  purple = "#b49aff";
const many = (n: number, fn: (i: number) => ReactNode) =>
  Array.from({ length: n }, (_, i) => <g key={i}>{fn(i)}</g>);
const move = (x: number, y: number, a = 0) =>
  `translate(${x} ${y}) rotate(${a})`;
const box = (x: number, y: number, w: number, h: number, c = steel, r = 10) => (
  <rect
    x={x}
    y={y}
    width={w}
    height={h}
    rx={r}
    fill={c}
    stroke="#ffffff55"
    strokeWidth="1.5"
  />
);
const ball = (x: number, y: number, r: number, c = orb) => (
  <circle cx={x} cy={y} r={r} fill={c} />
);
const line = (d: string, c = gold, w = 6) => (
  <path d={d} fill="none" stroke={c} strokeWidth={w} />
);
const spark = (x: number, y: number, r: number, c = warm) => (
  <g transform={move(x, y) + " scale(" + r / 10 + ")"}>
    <circle r={22} fill="url(#heroGlow)" />
    <path d="M0 -14 Q1 -1 11 0 Q1 1 0 14 Q-1 1 -11 0 Q-1 -1 0 -14" fill={c} />
    {ball(0, 0, 2, "white")}
  </g>
);
const shell = (d: string, c = steel, rim = gold) => (
  <g>
    <path
      d={d}
      transform="translate(-5 13)"
      fill="#281b35"
      stroke="#895920"
      strokeWidth={7}
    />
    <path
      d={d}
      transform="translate(-2 7)"
      fill={gold}
      stroke={gold}
      strokeWidth={5}
    />
    <path d={d} fill={c} stroke={rim} strokeWidth={5} />
  </g>
);
function model(kind: Hero, t: number) {
  const f = t / 22,
    p = sin(f),
    q = cos(f),
    a = t * 1.8;
  const ring = (
    x: number,
    y: number,
    rx: number,
    ry: number,
    c = gold,
    w = 6,
  ) => (
    <ellipse
      cx={x}
      cy={y}
      rx={rx}
      ry={ry}
      fill="none"
      stroke={c}
      strokeWidth={w}
    />
  );
  const dial = (r: number, n: number) => (
    <g transform={"rotate(" + a + ")"}>
      {ball(0, 0, r, steel)}
      {ring(0, 0, r, r)}
      {many(n, (i) => (
        <g transform={"rotate(" + (360 * i) / n + ")"}>
          {box(-4, -r + 6, 8, r * 0.22, gold, 2)}
        </g>
      ))}
      {ball(0, 0, r * 0.35)}
    </g>
  );
  switch (kind) {
    case "vr-headset":
      return (
        <g transform={move(0, -12, -12 + 5 * p)}>
          {line("M-174 25 Q-185 -198 13 -168 Q168 -155 181 12", steel, 47)}
          {line("M-186 15 Q-192 -210 13 -183 Q168 -170 184 12", gold, 6)}
          {box(-47, -184, 94, 137, steel, 28)}
          {many(5, (i) => box(-30, -167 + i * 14, 60, 5, gold))}
          {box(-215, -52, 430, 132, steel, 42)}
          {shell(
            "M-191 -56 Q-187 -108 -107 -107 L116 -99 Q194 -92 191 -36 L180 69 Q167 135 77 103 L24 72 Q0 55 -22 76 L-70 113 Q-173 149 -188 75Z",
          )}
          {shell(
            "M-164 -40 Q-160 -81 -96 -79 L107 -74 Q165 -72 162 -34 L151 50 Q146 96 87 73 L36 44 Q0 23 -39 47 L-85 81 Q-151 109 -159 50Z",
            glass,
            cyan,
          )}
          {many(2, (i) => (
            <g transform={move(i ? 90 : -90, 0)}>
              {ring(0, 0, 33 + 4 * q, 33 + 4 * q, cyan, 2)}
              {ball(0, 0, 22, orb)}
              {spark(4, -5, 9)}
            </g>
          ))}
          {line("M-142 -32 Q0 -53 142 -26", "#ffffff88", 4)}
          {spark(111 * p, -88, 15)}
          {many(6, (i) => box(-45 + i * 16, -99, 9, 7, cyan))}
        </g>
      );
    case "magic-wand":
      return (
        <g transform={move(-10, 52, 34 + 9 * p)}>
          {box(-24, -152, 48, 342, steel, 20)}
          {box(-13, -138, 7, 300, "#b6faff")}
          {many(8, (i) => (
            <g transform={move(0, 8 + i * 20, -12)}>
              {box(-26, 0, 52, 10, gold, 4)}
            </g>
          ))}
          {[-164, -126, -14, 168].map((y) => (
            <g key={y}>{box(-31, y, 62, 20, gold)}</g>
          ))}
          {ball(0, 194, 20)}
          {shell("M0 -282 L42 -205 0 -150 -42 -205Z", glass)}
          <path d="M0 -282L0 -150L-42 -205Z" fill="#c6ffff88" />
          {ball(0, -210, 115, "url(#heroGlow)")}
          {spark(0, -208, 29 + 6 * p)}
          {many(40, (i) => {
            const h = (i * 0.618 + t / 95) % 1;
            return spark(
              -145 * sin(h * 5) + 28 * cos(i * 4),
              -202 + 342 * h,
              (4 + (i % 9)) * sin(PI * h),
              i % 2 ? cyan : warm,
            );
          })}
          {many(12, (i) => (
            <g transform={move(0, -207, i * 30 + a * 0.22)}>
              {spark(
                0,
                63 + 47 * sin(i * 8 + f) ** 2,
                5 + 7 * sin(f + i) ** 2,
                i % 3 ? warm : purple,
              )}
            </g>
          ))}
        </g>
      );
    case "super-chip":
      return (
        <g transform={move(0, -10, -14 + p * 7) + " skewX(9) scale(.82 .79)"}>
          {many(4, (j) => (
            <g transform={"rotate(" + j * 90 + ")"}>
              {many(10, (i) => (
                <g transform={move(-126 + i * 28, 0)}>
                  {box(-8, -208, 16, 75, gold, 4)}
                  {line("M0 -206 V-240", cyan, 2)}
                  {spark(0, -152 - ((t * 2 + i * 19) % 88), 6, cyan)}
                </g>
              ))}
            </g>
          ))}
          {shell(
            "M-157 -130 Q-157 -157 -130 -157 H130 Q157 -157 157 -130 V130 Q157 157 130 157 H-130 Q-157 157 -157 130Z",
          )}
          {box(-139, -139, 278, 278, "#09162e", 15)}
          {many(4, (j) => (
            <g transform={"rotate(" + j * 90 + ")"}>
              {many(8, (i) => (
                <g transform={move(i * 25 - 88, -131)}>
                  {line("M0 0v12l9 9v20", i % 2 ? cyan : warm, 3)}
                  {ball(0, 0, 4)}
                </g>
              ))}
              {ball(123, -123, 10)}
            </g>
          ))}
          {box(-100, -100, 200, 200, gold, 24)}
          {box(-91, -91, 182, 182, glass, 18)}
          <text
            fontFamily="sans-serif"
            fontWeight="bold"
            fontSize={110}
            y={38}
            textAnchor="middle"
            fill={gold}
          >
            AI
          </text>
          {spark(86 * p, -94, 15)}
        </g>
      );
    case "book-hologram":
      return (
        <g>
          {many(2, (i) => (
            <g transform={"scale(" + (i ? 1 : -1) + " 1)"}>
              {shell("M0 -64 Q74 -141 203 -100 V137 Q96 96 0 172Z", glass)}
              {many(4, (j) => {
                const h = (t / 130 + j / 4) % 1;
                return (
                  <g opacity={1 - h} transform={move(0, -168 * h, -10 * h)}>
                    <path
                      d="M0 -74 Q96 -150 185 -104 V102 Q94 65 0 148Z"
                      fill="#164274"
                      stroke={cyan}
                      strokeWidth={3}
                    />
                    {many(6, (k) =>
                      line(
                        "M23 " + (-57 + 26 * k) + " q60 -32 140 -14",
                        warm,
                        4,
                      ),
                    )}
                  </g>
                );
              })}
            </g>
          ))}
          {box(-9, -70, 18, 240, gold)}
        </g>
      );
    case "sound-wave-tower":
      return (
        <>
          {many(13, (i) => {
            const h =
              65 + 300 * sin(i * 0.24) ** 2 * (0.55 + 0.45 * sin(i + 2 * f));
            return box(i * 31 - 198, -h / 2, 24, h, i % 2 ? glass : gold);
          })}
          {many(4, (i) =>
            ring(0, (i - 1.5) * 103, 192 + 17 * sin(f + i), 36, gold, 7),
          )}
        </>
      );
    case "lightning-reactor":
      return (
        <>
          {ball(0, 0, 125, glass)}
          {ball(0, 0, 74 + 8 * p)}
          {many(8, (i) => (
            <g transform={move(0, 0, i * 45 + a * 0.18)}>
              {box(-44, -212, 88, 64, steel, 16)}
              {box(-28, -165, 56, 12, gold)}
              {line(
                "M0 -153 l" + 23 * sin(t + i) + " 37 -22 9 23 48",
                i % 2 ? cyan : purple,
                6,
              )}
              {spark(0, -150, 10)}
            </g>
          ))}
        </>
      );

    case "ai-brain":
      return (
        <>
          {many(2, (i) => (
            <g transform={"scale(" + (i ? 1 : -1) + " 1)"}>
              {shell(
                "M10 -161 C22 -224 108 -218 122 -162 Q192 -146 181 -73 Q241 -24 193 42 Q208 117 141 134 Q110 213 12 161Z",
                glass,
              )}
              {many(5, (j) => (
                <g transform={move(28, -140 + j * 63)}>
                  {line("M0 0 q45 -35 58 8 t63 9", i ? cyan : purple, 9)}
                  {ball(57, 6, 12)}
                  {spark(57, 6, 13 * sin(f + j) ** 2)}
                </g>
              ))}
            </g>
          ))}
        </>
      );
    case "quantum-core":
      return (
        <>
          {ball(0, 0, 105 + 5 * p, glass)}
          {ball(0, 0, 59)}
          {many(3, (i) => (
            <g transform={move(0, 0, i * 60 + a * 0.3)}>
              {ring(0, 0, 215, 68, gold, 9)}
              {ball(215 * cos(f + i), 68 * sin(f + i), 22)}
            </g>
          ))}
        </>
      );
    case "rocket-launch":
      return (
        <g transform={move(0, -28 + 20 * p, 18)}>
          {many(12, (i) =>
            line(
              "M" + (i * 6 - 33) + " 90v" + (98 + 49 * sin(t / 3 + i)),
              i % 2 ? cyan : gold,
              8,
            ),
          )}
          {shell("M-97 150 Q-126 43 0 0 Q125 43 97 150 L0 77Z", gold)}
          {shell("M0 -242 Q116 -126 51 84 H-51 Q-116 -126 0 -242Z")}
          {ball(0, -69, 47)}
          {ball(0, -69, 38, glass)}
          {box(-59, 76, 118, 26, gold)}
        </g>
      );
    case "robot-hand":
      return (
        <g transform={move(-22, 26, -15)}>
          {box(-163, 118, 123, 136, steel)}
          {shell(
            "M-171 30 Q-118 -40 -19 40 L125 32 Q126 116 -53 161 L-143 134Z",
          )}
          {many(4, (i) => (
            <g transform={move(35 + i * 28, 66 - i * 11, -38 + i * 16 + 6 * p)}>
              {box(-16, -77, 32, 89, steel)}
              {ball(0, -71, 17)}
              {box(-14, -134, 28, 63, gold)}
            </g>
          ))}
          {box(-168, -57, 46, 117, gold)}
          {ball(-36, -108 + 14 * p, 87, glass)}
          {spark(-36, -108 + 14 * p, 27)}
        </g>
      );
    case "cyber-vault":
      return (
        <>
          {box(-198, -167, 398, 368, gold, 35)}
          {box(-196, -182, 384, 356, steel, 28)}
          {box(-164, -153, 320, 296, glass)}
          {dial(105, 24)}
          {many(2, (i) => box(-206, i * 171 - 120, 47, 75, gold))}
        </>
      );
    case "holo-globe":
      return (
        <>
          {ball(0, 0, 182, glass)}
          {many(8, (i) =>
            ring(
              0,
              0,
              182 * Math.abs(cos(f * 0.4 + (i * PI) / 8)),
              182,
              cyan,
              2,
            ),
          )}
          {many(7, (i) =>
            ring(
              0,
              (i - 3) * 45,
              Math.sqrt(182 ** 2 - ((i - 3) * 45) ** 2),
              24,
              cyan,
              2,
            ),
          )}
          {many(3, (i) => (
            <g transform={move(0, 0, i * 51)}>
              {line("M-160 10 Q0 -313 160 10", gold, 5)}
              {spark(160 * p, 10 - 161 * q * q, 12)}
            </g>
          ))}
        </>
      );
    case "cinema-camera":
      return (
        <>
          {box(-174, -36, 269, 196, steel, 30)}
          {shell("M92 16 L203 -36 V146 L92 95Z", gold)}
          {many(2, (i) => (
            <g transform={move(-127 + 165 * i, -109)}>{dial(80, 7)}</g>
          ))}
          {box(-125, 15, 168, 75, glass)}
          {spark(10 + 28 * p, 56, 17)}
        </>
      );
    case "dna-helix":
      return (
        <>
          {many(22, (i) => {
            const x = 146 * sin(f + i * 0.34),
              y = i * 22 - 231;
            return (
              <g>
                {line(`M${-x} ${y}h${2 * x}`, gold, 8)}
                {many(2, (j) => {
                  const sign = j ? 1 : -1;
                  return (
                    <g>
                      {i < 21 &&
                        line(
                          `M${sign * x} ${y} L${sign * 146 * sin(f + i * 0.34 + 0.34)} ${y + 22}`,
                          j ? purple : cyan,
                          12,
                        )}
                      {ball(
                        sign * x,
                        y,
                        16 + 6 * sign * cos(f + i * 0.34),
                        j ? orb : glass,
                      )}
                    </g>
                  );
                })}
              </g>
            );
          })}
        </>
      );
    case "microscope-lab":
      return (
        <>
          {line("M-36 -85 C-244 -97 -222 139 -58 168", steel, 55)}
          {box(-192, 158, 379, 55, gold)}
          {box(-118, 52, 209, 22, steel)}
          <g transform={move(-24, -114, 21 + p * 4)}>
            {box(-49, -97, 98, 199, steel)}
            {box(-65, -113, 130, 33, gold)}
            {box(-31, 100, 62, 37, gold)}
          </g>
          {many(3, (i) => (
            <g transform={move(89 + i * 43, 4)}>
              {box(-17, -54, 34, 205, glass, 16)}
              {box(-12, 33 + i * 14, 24, 112 - i * 14, i % 2 ? cyan : purple)}
              {spark(0, 12 + 23 * sin(f + i), 8)}
            </g>
          ))}
        </>
      );
    case "server-monolith":
      return (
        <>
          {many(6, (i) => (
            <g transform={move(0, -222 + 77 * i) + " skewY(-8)"}>
              {box(-144, -5, 300, 75, gold)}
              {box(-154, -11, 300, 70, steel)}
              {many(9, (j) => box(-134 + 18 * j, 6, 10, 37, "#080d23"))}
              {many(3, (j) =>
                ball(63 + j * 28, 24, 9, sin(f * 4 + i + j) > 0 ? cyan : orb),
              )}
            </g>
          ))}
        </>
      );
    case "gold-coins-stack":
      return (
        <>
          {many(12, (i) => (
            <g
              transform={
                move(-35, 175 - i * 26) +
                " scale(1 " +
                Math.min(1, Math.max(0, t / 9 - i)) +
                ")"
              }
            >
              {box(-135, 0, 270, 30, gold)}
              <ellipse
                rx={135}
                ry={34}
                fill={gold}
                stroke={warm}
                strokeWidth={4}
              />
            </g>
          ))}
          {line("M-200 62L-73 -36L12 12L181 -212H108 M181 -212V-139", cyan, 14)}
          {spark(181, -212, 14 + 4 * p)}
        </>
      );
    case "code-cube":
      return (
        <>
          {many(4, (i) => {
            const x = f * 0.45 + (i * PI) / 2,
              y = x + PI / 2;
            if (sin(x + 0.785) < 0) return null;
            return (
              <g>
                {shell(
                  `M${170 * cos(x)} ${-139 + 52 * sin(x)} L${170 * cos(y)} ${-139 + 52 * sin(y)} v262 L${170 * cos(x)} ${123 + 52 * sin(x)}Z`,
                  glass,
                )}
              </g>
            );
          })}
          <path
            d={manyPoints(f * 0.45)}
            fill={steel}
            stroke={gold}
            strokeWidth={6}
          />
          <text
            textAnchor="middle"
            y={36 + p * 22}
            fontSize={112}
            fontWeight="bold"
            fill={warm}
          >
            {"</>"}
          </text>
        </>
      );
    case "satellite-dish":
      return (
        <g transform={move(0, 0, -18 + 6 * p)}>
          {box(-28, 64, 56, 127, steel)}
          {box(-138, 169, 276, 40, gold)}
          {shell("M-187 -74 Q0 255 187 -74 Q0 10 -187 -74Z")}
          {line("M0 8V-131", gold, 14)}
          {ball(0, -131, 28)}
          {many(3, (i) =>
            line(
              `M${-50 - i * 28} ${-157 - i * 24}q${50 + i * 28} -53 ${100 + i * 56} 0`,
              cyan,
              5 + 3 * sin(f * 3 + i),
            ),
          )}
        </g>
      );
    case "shield-fortress":
      return (
        <>
          {shell(
            "M0 -218 Q86 -154 180 -154 Q205 102 0 226 Q-205 102 -180 -154 Q-86 -154 0 -218Z",
            glass,
          )}
          <g transform="scale(.78)">
            {line(
              "M0 -218 Q86 -154 180 -154 Q205 102 0 226 Q-205 102 -180 -154 Q-86 -154 0 -218Z",
              gold,
              10,
            )}
          </g>
          {ball(0, 0, 86 + p * 6)}
          {line("M-43 0l32 33 62 -73", steel, 16)}
        </>
      );
    case "hourglass-time":
      return (
        <>
          {shell(
            "M-142 -190 Q-142 -87 -14 0 Q-142 87 -142 190 H142 Q142 87 14 0 Q142 -87 142 -190Z",
            glass,
          )}
          {many(2, (i) => box(-176, -216 + i * 400, 352, 40, gold))}
          <path d="M-91 -101H91L0 0Z M-130 184L0 106L130 184Z" fill={gold} />
          {many(28, (i) => ball(6 * sin(i), (t * 3 + i * 11) % 140, 4, orb))}
        </>
      );
    case "compass-nav":
      return (
        <>
          {dial(184, 36)}
          <g transform={move(0, 0, 44 * p)}>
            {shell("M0 -159 L38 0 L0 159 L-38 0Z", gold)}
            <path d="M0 159L38 0H-38Z" fill={cyan} />
            {ball(0, 0, 21)}
          </g>
        </>
      );
    case "scales-justice":
      return (
        <>
          {box(-16, -180, 32, 356, gold)}
          {box(-133, 160, 266, 41, steel)}
          <g transform={move(0, -104, 12 * p)}>
            {box(-164, -12, 328, 24, gold)}
            {ball(0, 0, 29)}
            {many(2, (i) => (
              <g transform={move(i ? 145 : -145, 0, -12 * p)}>
                {line("M-71 162L0 0L71 162", warm, 4)}
                {shell("M-73 162 H73 Q0 280 -73 162Z", gold)}
              </g>
            ))}
          </g>
        </>
      );
    case "target-bulls-eye":
      return (
        <>
          {many(6, (i) => ball(-23, 19, 182 - i * 30, i % 2 ? orb : glass))}
          <g
            transform={
              move(0, 0) + " translate(" + Math.max(0, 110 - t * 3) + " 0)"
            }
          >
            {line("M-23 19L169 -185", gold, 15)}
            {line("M99 -110l13 -68 75 -57 -19 52 47 -10 -60 73Z", cyan, 8)}
            {spark(-23, 19, 16 + 6 * p)}
          </g>
        </>
      );
    case "puzzle-matrix":
      return (
        <>
          {many(4, (i) => (
            <g
              transform={
                move(0, 0, i * 90) +
                " translate(" +
                12 * (1 + p) +
                " " +
                12 * (1 + p) +
                ")"
              }
            >
              {shell(
                "M0 0H60 C0 80 157 80 104 0 H168 V168 H0 V104 C80 157 80 0 0 60Z",
                i % 2 ? glass : gold,
              )}
            </g>
          ))}
        </>
      );
    case "cloud-cluster":
      return (
        <>
          {many(3, (i) => (
            <g transform={move((i - 1) * 142, 0)}>
              {line("M0 -35 V148", cyan, 5)}
              {spark(0, (t * 3 + i * 64) % 145, 10)}
              {box(-61, 126, 122, 68, steel)}
              {box(-48, 141, 96, 10, gold)}
            </g>
          ))}
          {shell(
            "M-128 0 C-230 0 -233 -142 -114 -131 C-74 -270 99 -247 121 -136 C228 -137 235 0 131 0Z",
            glass,
          )}
          {spark(0, -97, 26)}
        </>
      );
    case "crystal-prism":
      return (
        <>
          {line("M-220 0H0", "#fff", 9)}
          {many(7, (i) =>
            line(
              "M0 0L215 " + (i * 36 - 108 + 23 * p),
              ["#f54", "#fa4", "#ff7", "#4fa", cyan, "#589cff", purple][i],
              8,
            ),
          )}
          <g transform={move(0, 0, 10 * p)}>
            {shell("M0 -226L138 102L0 194L-144 98Z", glass)}
            <path
              d={`M0 -226 L${62 * p} 52 L0 194 L-144 98Z`}
              fill="#ceafff77"
              stroke={cyan}
              strokeWidth={4}
            />
            {spark(62 * p, 52, 17)}
          </g>
        </>
      );
  }
}
function manyPoints(angle: number) {
  return (
    Array.from({ length: 4 }, (_, i) => {
      const a = angle + (i * PI) / 2;
      return (i ? "L" : "M") + 170 * cos(a) + " " + (-139 + 52 * sin(a));
    }).join(" ") + "Z"
  );
}

export function HeroModel({
  kind,
  time,
  reflection,
}: {
  kind: Hero;
  time: number;
  reflection: number;
}) {
  return (
    <svg
      style={{
        position: "absolute",
        left: 22,
        top: 460,
        overflow: "visible",
      }}
      viewBox="-260 -330 520 660"
      width={520}
      height={660}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        {Object.entries({
          heroGold: [
            "#89410c",
            "#ffbe38",
            "#fffbd6",
            "#ffce63",
            "#9f4804",
            "#ffe593",
          ],
          heroSteel: [
            "#09121e",
            "#516486",
            "#c6e8ff",
            "#33435c",
            "#0c1123",
            "#647699",
          ],
        }).map(([id, colors]) => (
          <linearGradient
            key={id}
            id={id}
            gradientTransform={`translate(${0.23 * reflection} 0)`}
            x2="95%"
            y2="31%"
          >
            {colors.map((c, i) => (
              <stop key={i} offset={i / 5} stopColor={c} />
            ))}
          </linearGradient>
        ))}
        <radialGradient id="heroOrb" cx=".32" cy=".22" r=".82">
          <stop stopColor="white" />
          <stop offset=".27" stopColor="#ffe781" />
          <stop offset=".68" stopColor="#ffab18" />
          <stop offset=".91" stopColor="#803307" />
          <stop offset="1" stopColor="#ffca55" />
        </radialGradient>
        <radialGradient
          id="heroGlass"
          cx={
            0.24 +
            0.52 * Math.max(0, reflection) +
            0.2 * Math.min(0, reflection)
          }
          cy=".16"
          r=".99"
        >
          <stop stopColor="white" />
          <stop offset=".13" stopColor="#5cdbff" />
          <stop offset=".39" stopColor="#2950aa" />
          <stop offset=".68" stopColor="#151536" />
          <stop offset=".89" stopColor="#602aa5" />
          <stop offset="1" stopColor="#9bffff" />
        </radialGradient>
        <radialGradient id="heroGlow">
          <stop stopColor="#fff" />
          <stop offset=".2" stopColor="#ffcf6188" />
          <stop offset="1" stopColor="#ffb40000" />
        </radialGradient>
      </defs>
      <g
        style={{
          filter:
            "drop-shadow(0 10px 12px #000b) drop-shadow(0 0 12px #ffae203d)",
        }}
      >
        {model(kind, time)}
      </g>
    </svg>
  );
}
