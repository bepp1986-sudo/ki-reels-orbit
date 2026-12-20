import { StoryCover, Presenter } from "./StoryBrand";
import { KeywordText } from "./components/KeywordText";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  spring,
  Img,
} from "remotion";
import {
  CloudOff,
  Infinity as Loop,
  MousePointer2,
  Megaphone,
  Star,
  Video,
  Clapperboard,
  Sun,
  Move,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import "@fontsource/plus-jakarta-sans/latin-800.css";
import type { ReactNode } from "react";
const B = "#3B82F6",
  D = "#0A0B0F",
  W = "#f6f7ff",
  G = "#ffca52",
  P = "#202634";
const times = [0, 120, 240, 420, 630, 780, 930, 1080, 1200];
const lines: [number, string][][] = [
  [
    [0, "Mit *Claude* brauchst du"],
    [42, "das *129-Dollar-Paket*"],
    [71, "von *Higgsfield* nie wieder."],
  ],
  [
    [0, "*129 Dollar*,"],
    [48, "jeden einzelnen *Monat.*"],
  ],
  [
    [0, "*Alibaba* hat dagegen eine KI entwickelt,"],
    [55, "die *Videos* in Top-Qualität"],
    [91, "direkt auf deinem eigenen *Rechner* erzeugt,"],
    [145, "völlig *umsonst.*"],
  ],
  [
    [0, "Das Ding heißt *Wan 2.2,*"],
    [59, "der Code ist *offen*,"],
    [92, "es hat mehr als *19.000 Sterne* auf GitHub,"],
    [151, "und du kannst es dir *heute* noch holen."],
  ],
  [
    [0, "Verbindest du es mit *Claude*,"],
    [62, "wird er zu deinem persönlichen *Regisseur.*"],
  ],
  [
    [0, "*Kameraperspektive,*"],
    [32, "*Szenen,*"],
    [62, "*Beleuchtung* und"],
    [96, "*Bewegungen* legst du fest."],
  ],
  [
    [0, "Du sagst nur, welches *Video*"],
    [48, "du haben willst,"],
    [86, "den *Rest* übernimmt er."],
  ],
  [
    [0, "Keine *Credits*,"],
    [29, "keine *Grenze* beim Generieren –"],
    [65, "folge mir und kommentiere *Film!*"],
  ],
];
const arr = (n: number) => Array.from({ length: n }, (_, i) => i);
const ramp = (t: number, d = 12) => Math.min(1, Math.max(0, t / d));
const pop = (t: number) =>
  spring({ frame: t, fps: 30, config: { damping: 12, stiffness: 175 } });
const group = (x: number, y: number, children: ReactNode, s = 1, r = 0) => (
  <g
    transform={
      "translate(" + x + " " + y + ") rotate(" + r + ") scale(" + s + ")"
    }
  >
    {children}
  </g>
);
const box = (
  x: number,
  y: number,
  w: number,
  h: number,
  c = P,
  r = 28,
  stroke = "none",
  sw = 4,
) => (
  <rect
    x={x}
    y={y}
    width={w}
    height={h}
    fill={c}
    rx={r}
    stroke={stroke}
    strokeWidth={sw}
  />
);
const label = (y: number, v: ReactNode, size = 50, c = W, x = 0) => (
  <text x={x} y={y} textAnchor="middle" fill={c} fontSize={size}>
    {v}
  </text>
);
const dot = (x: number, y: number, r: number, c = W) => (
  <circle cx={x} cy={y} r={r} fill={c} />
);
const pill = (v: string, w: number, c = B, size = 40, ink = W) => (
  <>
    {box(-w / 2, -55, w, 110, c, 24)}
    {label(size * 0.34, v, size, ink)}
  </>
);
const stamp = (v: string, t: number) =>
  group(
    540,
    1460,
    <>
      {box(-425, -110, 850, 220, B, 32)}
      {box(-410, -95, 820, 190, "none", 22, W, 6)}
      {label(35, v, 100)}
    </>,
    t < 0 ? 0 : 1 + 1.6 * (1 - pop(t)),
    -10,
  );
const slate = (v: string, t: number) => (
  <>
    {box(-190, -95, 380, 220, D, 20, W)}
    {label(66, v, 61)}
    {[0, 1].map((i) =>
      group(
        -190,
        -100 + i * 50,
        <>
          {box(0, 0, 380, 48, W, 6)}
          {arr(6).map((j) => (
            <path d={"M" + (j * 60 + 32) + " 0l-28 48h32l28-48Z"} fill={D} />
          ))}
        </>,
        1,
        i ? 0 : -26 * (1 - pop(t - 14)),
      ),
    )}
  </>
);
const pointer = (x: number, y: number, t: number) =>
  group(
    x,
    y,
    <MousePointer2 size={100} fill={W} color={D} strokeWidth={1.3} />,
    1 - 0.28 * Math.sin(Math.PI * ramp(t, 7)),
  );
const bar = (y: number, v: string, p: number) => (
  <>
    {box(115, y, 850, 130, P)}
    {box(130, y + 87, 820, 22, D)}
    {box(130, y + 87, 820 * p, 22, B)}
    {label(y + 59, v + "   " + Math.round(p * 100) + " %", 38, W, 540)}
  </>
);
function film(t: number, moon = true, light = true, dance = true, zoom = 1) {
  const a = dance ? Math.sin(t * 0.24) : 0;
  return (
    <svg
      x={-400}
      y={-270}
      width={800}
      height={540}
      viewBox="-400 -270 800 540"
      overflow="hidden"
    >
      {box(-400, -270, 800, 540, moon ? "url(#night)" : "url(#day)", 0)}
      {moon ? (
        <>
          {arr(65).map((i) =>
            dot(
              ((i * 113) % 800) - 400,
              ((i * i * 47) % 410) - 270,
              1.8 + Math.sin(i + t * 0.1),
            ),
          )}
          {group(
            236 - t * 0.26,
            -145,
            <>
              {dot(0, 0, 84, "url(#earth)")}
              <path
                fill="#91edd5"
                d="M-75-18Q-52-88 12-73L4-46 36-32 4 0 -18-12 -26 18 -53 3ZM-12 9L46 31 8 73Z"
              />
            </>,
          )}
        </>
      ) : (
        <>
          {dot(-230, -105, 87, G)}
          {box(-400, 20, 800, 250, "#13b8d5", 0)}
          {arr(8).map((i) =>
            box(-400 + ((i * 137 + t * 3) % 800), 42 + i * 13, 95, 5, W),
          )}
        </>
      )}
      <path
        d="M-400 145Q-230 82 20 130T400 106V280H-400Z"
        fill={moon ? "#b4bdd7" : "#ffcf86"}
      />
      {arr(9).map((i) => (
        <ellipse
          cx={((i * 177) % 800) - 400}
          cy={163 + ((i * 47) % 115)}
          rx={20 + i * 4}
          ry={9}
          fill="#10153533"
        />
      ))}
      {group(
        0,
        10,
        <>
          <ellipse cy={197} rx={132} ry={17} fill="#0005" />
          {[-1, 1].map((k) =>
            group(
              k * 35,
              72,
              <>
                {box(-27, -15, 54, 118, W, 22)}
                {box(-33, 74, 72, 43, P, 15)}
              </>,
              1,
              -k * 12 + a * 22,
            ),
          )}
          {group(
            a * 20,
            -8 - Math.abs(a) * 16,
            <>
              {box(-97, -55, 194, 163, "#7885a2")}
              {[-1, 1].map((k) =>
                group(
                  k * 71,
                  0,
                  <>
                    {box(-24, -12, 48, 105, W)}
                    {group(
                      0,
                      75,
                      <>
                        {box(-23, 0, 46, 87, W)}
                        {box(-25, 47, 50, 16, "#ff6838", 3)}
                        {dot(0, 87, 26, P)}
                      </>,
                      1,
                      -k * 58,
                    )}
                  </>,
                  1,
                  -k * 84 + 56 * a,
                ),
              )}
              {box(-74, -52, 148, 174, "url(#white)", 42)}
              {box(-44, 13, 88, 60, P, 12)}
              {dot(-20, 42, 10, B)}
              {dot(12, 42, 10, G)}
              {group(
                0,
                -95,
                <>
                  {box(-125, -23, 250, 59, B)}
                  {dot(0, 0, 110, "url(#white)")}
                  {box(-93, -66, 186, 141, D, 66)}
                  {box(-84, -57, 168, 123, "url(#visor)", 55)}
                  <path
                    d="M-60-12Q-49-43-13-40"
                    stroke={W}
                    strokeWidth={11}
                    strokeLinecap="round"
                    fill="none"
                  />
                </>,
                1,
                a * 17,
              )}
            </>,
            1,
            a * 8,
          )}
        </>,
        zoom,
      )}
      {!light && box(-400, -270, 800, 540, "#06143388", 0)}
    </svg>
  );
}
function scene(i: number, t: number) {
  const inAt = (x: number, y: number, n: number, c: ReactNode, r = 0, s = 1) =>
    group(x, y, c, s * pop(t - n), r);
  switch (i) {
    case 0:
      return (
        <>
          {inAt(320, 657, 0, slate("SZENE 1", t), -11, 1.22)}
          {inAt(
            706,
            914,
            24,
            <>
              <path d="M-240-180L135-180 240-255H-135Z" fill="#ffdb9c" />
              <path d="M135-180L240-255V105L135 180Z" fill="#ac6032" />
              {box(-240, -180, 375, 360, "#edae63", 2)}
              <path d="M-100-100V-180L5-255H95L-10-180V-100Z" fill="#fff1cd" />
              {label(36, "129 $", 100, D, -52)}
              {label(109, "PRO MONAT", 40, D, -52)}
            </>,
            8,
          )}
          {inAt(
            282,
            1210,
            41,
            <>
              {box(-255, -180, 510, 360, P, 36, W)}
              {group(0, -38, film(t, false), 0.46)}
              {label(140, "GRATIS-PROGRAMM", 37)}
            </>,
            -6,
          )}
          {stamp("NIE WIEDER", t - 89)}
        </>
      );
    case 1:
      return (
        <>
          {["KLEIN", "MITTEL", "ULTRA"].map((v, j) => {
            const h = [250, 370, 610][j] * pop(t - 4 * j);
            return group(
              228 + j * 312,
              1100,
              <>
                {box(-143, -h, 286, h, j === 2 ? "url(#blue)" : P)}
                {h > 150 && label(-h + 70, v, 39)}
                {j === 2 && (
                  <>
                    {label(-h + 200, "129 $", 82)}
                    {inAt(
                      0,
                      -h - 80,
                      21,
                      <path
                        d="M-100 55L-125-75 -48-13 0-98 48-13 125-75 100 55Z"
                        fill="url(#gold)"
                      />,
                    )}
                  </>
                )}
              </>,
            );
          })}
          {inAt(
            460,
            1410,
            26,
            <>
              {group(
                70,
                -129,
                <>
                  {box(-210, -125, 420, 250, B)}
                  {box(-210, -85, 420, 52, D, 0)}
                  {label(64, "••••  0129", 50)}
                </>,
                1,
                19,
              )}
              {box(-250, -120, 500, 270, "#a94e30", 44, "#ffc794")}
              {box(63, -35, 200, 112, "#713828")}
              {dot(119, 20, 20, G)}
            </>,
            -9,
          )}
          {arr(14).map((j) => {
            const p = ramp(t - 35 - j * 5, 42);
            return group(
              495 + Math.sin(j * 8) * 430 * p,
              1300 - 740 * Math.sin(p * 2.7),
              j % 4 === 0 ? (
                pill("-129 $", 233, W, 49, D)
              ) : (
                <>
                  {dot(0, 0, 58, "url(#gold)")}
                  {label(23, "$", 67, "#9b5715")}
                </>
              ),
              Math.sin(p * Math.PI),
              p * 90 - 40,
            );
          })}
        </>
      );
    case 2:
      return (
        <>
          {inAt(
            540,
            586,
            0,
            <>
              {[-260, 260].map((x) => box(x, -162, 5, 160, W))}
              {pill("KI-MODELL VON ALIBABA", 755, W, 48, D)}
            </>,
            Math.sin(t * 0.14) * 6 * Math.exp(-t / 60),
          )}
          {inAt(
            411,
            990,
            23,
            <>
              {box(-78, 250, 156, 135, P)}
              {box(-217, 365, 434, 30, W)}
              {box(-430, -300, 860, 600, P, 30, W)}
              {film(t, t > 92)}
            </>,
            0,
            0.8,
          )}
          {inAt(
            874,
            990,
            37,
            <>
              {box(-110, -250, 220, 500, P, 24, "#74829c")}
              {[-111, 111].map((y) =>
                group(
                  0,
                  y,
                  <>
                    {dot(0, 0, 94, B)}
                    {dot(0, 0, 84, D)}
                    {arr(8).map((j) =>
                      group(
                        0,
                        0,
                        <path d="M0 0Q-49-33-10-76Q21-54 0 0" fill="#8dbdff" />,
                        1,
                        j * 45,
                      ),
                    )}
                    {dot(0, 0, 18, W)}
                  </>,
                  1,
                  t * 13,
                ),
              )}
            </>,
          )}
          {bar(1640, "QUALITÄT", ramp(t - 57, 53))}
          {inAt(801, 670, 111, <CloudOff color={W} size={120} />)}
          {inAt(867, 1204, 120, pill("0 $", 230, G, 72, D), 12)}
          {stamp("KOSTENLOS", t - 146)}
        </>
      );
    case 3:
      return t < 59 ? (
        <>
          {inAt(
            540,
            873,
            0,
            <>
              {box(-460, -285, 920, 570, "#8f2936", 47, G, 11)}
              {box(-403, -224, 806, 448, "#ffedcb")}
              {[-251, 251].map((y) =>
                arr(16).map((j) =>
                  dot(-405 + j * 54, y, 14, Math.sin(j + t * 0.4) > 0 ? W : G),
                ),
              )}
              {label(-81, "P R E M I E R E", 55, D)}
              {label(109, "WAN 2.2", 155, D)}
            </>,
          )}
          {arr(10).map((j) =>
            group(
              (j % 5) * 250 + (j > 4 ? 27 : 0),
              1310 + Math.floor(j / 5) * 160 + 12 * Math.sin(t * 0.15 + j),
              <>
                {dot(0, 0, 83, D)}
                {box(-112, 41, 224, 210, "#701e36", 68, "#b43848")}
              </>,
            ),
          )}
        </>
      ) : (
        <>
          {inAt(
            540,
            752,
            55,
            <>
              {box(-450, -199, 900, 398, P, 38, "#57617a")}
              {[G, B, W].map((c, j) => dot(-390 + j * 48, -136, 13, c))}
              {label(10, "> OPEN SOURCE_", 85, "#74f8bc")}
              {label(119, "git clone Wan-Video/Wan2.2".slice(0, t - 59), 42)}
            </>,
          )}
          {inAt(
            540,
            1080,
            84,
            <>
              {group(-407, -61, <Star fill={G} color={G} size={114} />)}
              {label(
                24,
                Math.round(4920 + 14080 * ramp(t - 95, 39)).toLocaleString(
                  "de-DE",
                ) +
                  (t >= 134 ? "+" : "") +
                  " STERNE",
                71,
                W,
                66,
              )}
            </>,
          )}
          {inAt(
            540,
            1305,
            125,
            <>
              {box(-425, -105, 850, 210, W)}
              {group(-385, -53, <FaGithub size={106} color={D} />)}
              {label(20, "GitHub", 54, D, -169)}
              {group(
                196,
                0,
                pill(
                  t >= 155 ? "★ Markiert" : "☆ Stern",
                  395,
                  t >= 155 ? B : P,
                  48,
                ),
              )}
            </>,
          )}
          {bar(1480, "LÄDT ...", ramp(t - 155, 42))}
          {pointer(782 + 330 * (1 - ramp(t - 133, 22)), 1320, t - 155)}
        </>
      );
    case 4:
      return (
        <>
          {[-1, 1].map((k) =>
            group(
              540 + k * (260 - 255 * ramp(t - 28, 21)),
              821,
              <>
                {k < 0 ? (
                  pill("WAN 2.2", 426, B, 73)
                ) : (
                  <>
                    {pill("Claude", 426, W, 62, D)}
                    <foreignObject x={-70} y={-210} width={140} height={140}>
                      <Img src={staticFile("brands/claude.svg")} width={140} />
                    </foreignObject>
                  </>
                )}
              </>,
              1 - ramp(t - 50, 9),
            ),
          )}
          {group(
            540,
            850,
            <path
              d="M-10-330L-205 34H-29L-99 300 205-62H30L122-330Z"
              fill={G}
              stroke={W}
              strokeWidth={14}
            />,
            pop(t - 43) * (1 - ramp(t - 58)),
          )}
          {inAt(
            540,
            1090,
            56,
            <>
              {[-1, 1].map((k) => (
                <path
                  d={"M" + 285 * k + " 460L" + -285 * k + " 34V-320"}
                  stroke="#e6ab70"
                  strokeWidth={41}
                  fill="none"
                />
              ))}
              {box(-313, -284, 626, 211, B)}
              {label(-147, "REGIE", 103)}
              {box(-337, 0, 674, 85, W)}
              {dot(0, 247, 26, P)}
              {group(-302, 215, slate("REGIE", t - 65), 0.74, -14)}
              {group(
                102,
                -490,
                <Megaphone size={256} color={W} fill={B} />,
                1,
                13,
              )}
            </>,
          )}
          {[-1, 1].map((k) =>
            group(
              540 + k * 514 * ramp(t, 28),
              414,
              arr(8).map((j) =>
                box(
                  k < 0 ? -560 + j * 70 : j * 70,
                  0,
                  77,
                  1320 - 12 * j,
                  "url(#curtain)",
                  28,
                ),
              ),
            ),
          )}
        </>
      );
    case 5: {
      const step = Math.floor((t - 15) / 32),
        x =
          195 +
          230 *
            [15, 47, 79, 111]
              .slice(1)
              .reduce((a, n) => a + ramp(t - n + 12), 0);
      return (
        <>
          {group(
            540,
            873,
            <>
              {box(-430, -300, 860, 600, P, 30, "#647292")}
              {film(
                t,
                step >= 1,
                step >= 2,
                step >= 3,
                0.8 + 0.42 * ramp(t - 15),
              )}
              {dot(-347, -220, 12, "#ff544d")}
              {label(-208, "REC", 32, W, -282)}
            </>,
            1.09,
          )}
          {[Video, Clapperboard, Sun, Move].map((Icon, j) =>
            group(
              195 + j * 230,
              1407,
              <>
                {box(-108, -109, 216, 218, j === step ? B : P)}
                {group(-44, -83, <Icon size={88} color={W} />)}
                {label(68, ["KAMERA", "SZENE", "LICHT", "BEWEGUNG"][j], 30)}
              </>,
              1 + 0.09 * pop(t - 15 - j * 32),
            ),
          )}
          {pointer(x, 1444, (t - 15) % 32)}
        </>
      );
    }
    case 6:
      return (
        <>
          {inAt(
            540,
            630,
            0,
            <>
              {box(-464, -139, 928, 278, P, 36, B)}
              {label(
                -35,
                "Ein Astronaut tanzt auf dem Mond".slice(
                  0,
                  Math.floor(t * 0.68),
                ) + "|",
                47,
              )}
              {group(335, 62, pill("Los", 194, B, 44), 0.88)}
            </>,
          )}
          {bar(804, "RENDERT", ramp(t - 58, 44))}
          {inAt(540, 1289, 96, film(t), 0, 1.12)}
          {t < 85 && pointer(901, 715 + 340 * (1 - ramp(t - 40, 18)), t - 58)}
        </>
      );
    default:
      return (
        <>
          {group(
            540,
            865,
            <>
              {pill("3 Credits", 706, W, 90, D)}
              <path
                d="M-400 124L400-124"
                stroke="#ff563e"
                strokeWidth={32}
                strokeDasharray={900}
                strokeDashoffset={900 * (1 - ramp(t - 12))}
              />
            </>,
            pop(t) * (1 - ramp(t - 27)),
          )}
          {inAt(
            540,
            835,
            29,
            <>
              {[0.18, 1].map((o, j) => (
                <g opacity={o} transform="translate(-420 -420)">
                  <Loop size={840} color={B} strokeWidth={j ? 2 : 3} />
                </g>
              ))}
              {label(296, "OHNE LIMIT", 80)}
            </>,
            Math.sin(t * 0.14) * 4,
          )}
          {inAt(
            540,
            1410,
            61,
            <>
              {box(-447, -188, 894, 376, W)}
              {label(-65, "KI-Videos", 51, D, -168)}
              {group(
                246,
                -86,
                pill(t < 81 ? "+ Folgen" : "✓ Folgst", 300, B, 46),
              )}
              {box(-408, 5, 816, 143, "#dfe8ff")}
              {label(
                102,
                "FILM".slice(0, Math.floor(Math.max(0, t - 87) / 3)),
                72,
                D,
              )}
              {label(100, "➤", 58, B, 341)}
            </>,
          )}
          {arr(68).map((j) => {
            const p = ramp(t - 94 - (j % 7), 36);
            return group(
              540 + 800 * p * Math.cos(j * 11),
              1440 - 1600 * p * (0.3 + (j % 9) / 7) + 850 * p * p,
              box(0, 0, 18, 42, [B, W, G, "#ff7564"][j % 4], 4),
              ramp(p * 6, 1),
              t * 11 + j * 57,
            );
          })}
        </>
      );
  }
}
const cues = {
  pop: [1, 24, 41, 89, 141, 270, 386, 425, 509, 686, 1029, 1111, 1143, 1176],
  whoosh: [110, 230, 411, 469, 619, 770, 919, 1071],
  click: [575, 795, 827, 859, 891, 988, 1161],
  coin: [156, 163, 174, 189, 207, 218],
  chime: [341, 616, 1032],
};
function Action() {
  const f = useCurrentFrame(),
    i = times.filter((n) => n <= f).length - 1,
    t = f - times[i],
    [start, caption] = lines[i].filter(([at]) => at <= t).slice(-1)[0];
  const d = Math.abs(f - 630) < 24 ? f - 630 : f - 930;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920}>
        <defs>
          {Object.entries({
            night: ["#090e30", "#514db2"],
            day: ["#49afff", "#fff0bf"],
            blue: ["#599fff", "#1742c1"],
            gold: ["#fff4a8", "#ffa514"],
            white: [W, "#96afd5"],
            earth: ["#40ccff", "#183daa"],
            visor: ["#101735", "#497fff", "#ffd375"],
            curtain: ["#420c24", "#cc3152", "#590926"],
          }).map(([id, colors]) => (
            <linearGradient
              id={id}
              x2={id === "curtain" ? 1 : 0}
              y2={id === "curtain" ? 0 : 1}
            >
              {colors.map((c, k) => (
                <stop offset={k / (colors.length - 1)} stopColor={c} />
              ))}
            </linearGradient>
          ))}
        </defs>
        {group(
          540,
          694,
          group(-540, -980, scene(i, t)),
          0.84 + 0.03 * ramp(t, 140),
        )}
      </svg>
      <div
        style={{
          position: "absolute",
          bottom: 285,
          left: 65,
          width: 620,
          fontSize: 56,
          letterSpacing: "-0.035em",
          lineHeight: 1.39,
          textWrap: "balance",
        }}
      >
        <KeywordText text={caption} age={t - start} />
      </div>
      {Math.abs(d) < 20 && (
        <svg style={{ position: "absolute" }} width={1080} height={1920}>
          {arr(32 * 56).map((k) =>
            dot(
              (k % 32) * 36,
              Math.floor(k / 32) * 36,
              31 *
                ramp(
                  10 -
                    Math.abs(
                      d - ((k % 32) - 15) * 0.36 - Math.floor(k / 32) * 0.05,
                    ),
                  4,
                ),
              B,
            ),
          )}
        </svg>
      )}
      {Object.entries(cues).map(([name, frames]) =>
        frames.map((n) => (
          <Sequence key={n} from={n} durationInFrames={45}>
            <Audio
              src={staticFile("sounds/" + name + ".wav")}
              volume={name === "coin" ? 0.28 : 0.65}
            />
          </Sequence>
        )),
      )}
    </AbsoluteFill>
  );
}

export const storyDuration = 30 + 1200 + 150;
export function Story() {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse 75% 47% at 50% 77%,#1F1909,transparent),#090805",
        fontFamily: "Plus Jakarta Sans",
        fontWeight: 800,
        color: "#fff",
      }}
    >
      {(frame < 30 || frame >= 1230) && <StoryCover outro={frame >= 1230} />}
      <Sequence from={30} durationInFrames={1200}>
        <Action />
      </Sequence>
      <Presenter compact />
    </AbsoluteFill>
  );
}
