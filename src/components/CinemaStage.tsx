import { InteractionCamera, TapAction, clickFrame } from "./CinemaInteractions";
import type { CSSProperties, ReactNode } from "react";
import {
  Check,
  LockKeyhole,
  ScanFace,
  TriangleAlert,
  ShieldCheck,
  UserRound,
  FileText,
  KeyRound,
  Cloud,
  Search,
  Image,
  Scale,
  CodeXml,
} from "lucide-react";
import { resolveBrandLogo } from "./brandLogo";
import episode from "../data/episode";
export const lights = [
  "#3ff3ac",
  "#ff875b",
  "#b494ff",
  "#49edff",
  "#ff4958",
  "#ffca68",
];
const colors = [
  "#10A37F",
  "#D97757",
  "#4285F4",
  "#00C4CC",
  "#FF4F00",
  "#FFFFFF",
];
const names = ["OpenAI", "Claude", "Gemini", "Canva", "Zapier", "Apple"];
const { sin, cos, PI } = Math;
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
export function curve(t: number) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}
export function Logo({ i, size }: { i: number; size: number }) {
  const logo = resolveBrandLogo(episode.cards[i].brand)!;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={colors[i]}
      style={{
        overflow: "visible",
        display: "block",
        filter: `drop-shadow(0 3px 1px #000) drop-shadow(0 0 14px ${colors[i]}44)`,
      }}
    >
      <path d={logo.path} />
    </svg>
  );
}
export const metal = (c: string): CSSProperties => ({
  background: `linear-gradient(145deg,#50515a,#14141b 18%,#08090e 57%,#242532 87%,${c}50)`,
  border: "2px solid " + c + "99",
  boxShadow: `inset 0 2px 3px #ffffff90,inset 0 0 38px ${c}18,0 5px 0 #37373e,0 9px 0 #08080b,0 12px 0 ${c}66,0 24px 36px #0009`,
});
const space: CSSProperties = {
  position: "absolute",
  transformStyle: "preserve-3d",
};
function Part({
  x = 0,
  y = 0,
  z = 0,
  w,
  h = w,
  r = 32,
  rot = "",
  s,
  children,
}: {
  x?: number;
  y?: number;
  z?: number;
  w: number;
  h?: number;
  r?: number;
  rot?: string;
  s?: CSSProperties;
  children?: ReactNode;
}) {
  return (
    <div
      style={{
        ...space,
        left: "50%",
        top: "50%",
        marginLeft: x - w / 2,
        marginTop: y - h / 2,
        width: w,
        height: h,
        borderRadius: r,
        boxSizing: "border-box",
        transform: `translateZ(${z}px) ${rot}`,
        display: "grid",
        placeItems: "center",
        ...s,
      }}
    >
      {children}
    </div>
  );
}
const emerald = "#2EE59D",
  cyan = "#38BDF8",
  violet = "#A855F7",
  coral = "#FB923C",
  gold = "#FBBF24";
const palette = [emerald, cyan, violet, coral, gold];
const glow = (color: string) => ({
  background: color,
  boxShadow: "0 0 22px " + color,
});
const rim = (color: string) => ({
  border: "4px solid " + color,
  boxShadow: "0 0 24px " + color + "88,inset 0 0 25px " + color + "55",
});
function Scene({ i, t }: { i: number; t: number }) {
  const c = lights[i],
    m = metal(c),
    f = t / 23,
    p = sin(f),
    b = curve((t - 88) / 28),
    age = t - clickFrame,
    done = age >= 0,
    d = curve(age / 14);

  switch (i) {
    case 0:
      return (
        <Part
          w={377}
          h={704}
          r={62}
          rot={`rotateY(${-19 + 24 * b}deg) rotateZ(-7deg)`}
          s={{ ...m, border: "6px solid #d5dadf" }}
        >
          <Part
            w={340}
            h={661}
            r={49}
            z={7}
            s={{ background: "linear-gradient(155deg,#234b43,#0c101c 65%)" }}
          />
          <Part w={118} h={29} y={-301} z={12} s={{ background: "black" }} />
          <Part
            w={278}
            h={280}
            y={-82}
            z={21}
            s={{ background: "#253846", border: "2px solid #A855F7" }}
          >
            <ScanFace size={171} color={emerald} strokeWidth={1.3} />
          </Part>
          <Part
            w={298}
            h={6}
            y={-84 + 126 * sin(t / 15)}
            z={33}
            s={{ ...glow(cyan), opacity: done ? 0 : 1 }}
          />
          {range(3).map((j) => (
            <Part
              key={j}
              w={264}
              h={16}
              y={112 + j * 44}
              z={25}
              s={{ background: [coral, violet, cyan][j] }}
            >
              <Part
                w={212}
                h={31}
                z={3}
                s={{
                  background: "#080a11",
                  transformOrigin: "left",
                  transform: `scaleX(${curve((age + 1 - j * 2) / 9)})`,
                }}
              />
            </Part>
          ))}
          <TapAction i={i} t={t} />
          <Part
            w={129}
            x={206}
            y={94 + 19 * p}
            z={99}
            s={{ ...m, transformStyle: "flat", color: done ? emerald : coral }}
          >
            {done ? <Check size={78} /> : <Search size={72} />}
          </Part>
        </Part>
      );
    case 1:
      return (
        <Part w={546} h={550} rot="rotateY(-14deg)" s={m}>
          <Part w={468} z={4} s={{ background: "#08070c", ...rim(cyan) }} />
          {range(3).map((j) => (
            <Part
              key={j}
              w={192}
              h={255}
              x={j * 66 - 50 + 80 * d}
              z={10 + j * 5}
              rot={`rotate(${(j - 1) * 15}deg)`}
              s={{
                ...metal(palette[j]),
                transformStyle: "flat",
                color: palette[j],
              }}
            >
              <FileText size={108} />
            </Part>
          ))}
          <Part
            w={492}
            z={38}
            rot={`rotateY(${-82 * b * (1 - curve((age + 10) / 10))}deg)`}
            s={{ ...m, transformOrigin: "left center" }}
          >
            {range(4).map((j) => (
              <Part
                key={j}
                w={403 - 65 * j}
                r={250}
                z={j * 9 + 4}
                rot={`rotate(${t * (j % 2 ? 1 : -1)}deg)`}
                s={{
                  ...metal(palette[j]),
                  border: `${j % 2 ? 10 : 6}px ${j % 2 ? "dashed" : "solid"} ${palette[j]}`,
                }}
              />
            ))}
            <Part
              w={148}
              z={55}
              r={100}
              s={{
                ...m,
                transformStyle: "flat",
                color: gold,
                ...rim(gold),
                ...(done
                  ? { boxShadow: `0 0 ${35 + 95 * (1 - d)}px #ffc341` }
                  : {}),
              }}
            >
              {done ? <LockKeyhole size={80} /> : <KeyRound size={74} />}
            </Part>
            {[-1, 1].map((j) => (
              <Part key={j} x={-246} y={j * 147} w={46} h={108} s={m} />
            ))}
          </Part>
          <Part
            w={494}
            h={4}
            y={178 * p}
            z={63}
            s={{ ...glow(cyan), opacity: 1 - b }}
          />
        </Part>
      );
    case 2:
      return (
        <Part w={620} rot="rotateX(-10deg)">
          {range(3).map((j) => (
            <Part
              key={j}
              w={550 - j * 53}
              r={290}
              y={-198 + j * 198}
              rot={`rotateX(70deg) rotateZ(${t * (j === 1 ? -1 : 1)}deg)`}
              s={{
                ...rim(palette[j]),
                background: palette[j] + "16",
                borderStyle: j === 1 ? "dashed" : "solid",
              }}
            >
              <Part
                w={72}
                r={60}
                x={253 - j * 26}
                s={glow(j === 1 ? gold : coral)}
              />
            </Part>
          ))}
          {range(5).map((j) => {
            const a = j * PI * 0.4 + t / 52;
            return (
              <Part
                key={j}
                w={138}
                r={90}
                x={265 * cos(a)}
                z={209 * sin(a)}
                y={162 * sin(a * 2) + 42 * p}
                s={{
                  ...m,
                  color: palette[j],
                  opacity: j > 2 ? 1 - d : 1,
                }}
              >
                <UserRound size={77} />
              </Part>
            );
          })}
          <Part
            w={173}
            r={90}
            z={244}
            s={{
              ...m,
              transformStyle: "flat",
              color: done ? emerald : gold,
              ...(done ? rim(emerald) : {}),
            }}
          >
            {done ? <Check size={98} /> : <LockKeyhole size={80} />}
          </Part>
        </Part>
      );
    case 3:
      return (
        <>
          <Part w={348} x={-138} y={-60}>
            {range(4).map((j) => (
              <Part
                key={j}
                w={335}
                h={133}
                y={j * (100 + b * 23) - 137}
                r={70}
                s={{
                  ...m,
                  background:
                    "linear-gradient(90deg,#0f2430,#537d90 22%,#172032 64%,#080915)",
                }}
              >
                <Part
                  w={334}
                  h={103}
                  y={-63}
                  r={190}
                  s={{ ...m, ...rim(palette[j]) }}
                />
                <Part w={23} x={-90} y={12} s={glow(gold)} />
              </Part>
            ))}
            <Part
              w={130}
              y={-317 + 13 * p}
              z={40}
              s={{ ...m, transformStyle: "flat", color: emerald }}
            >
              <Image size={75} />
            </Part>
          </Part>
          {["RECHT", "LIZENZ", "QUELLE"].map((name, j) => (
            <Part
              key={name}
              w={346}
              h={95}
              x={106 + 65 * (1 - curve((t - 46 - j * 34) / 28))}
              y={223 - j * 106}
              z={168 + j * 9}
              rot={`rotateY(${-24 + j * 12}deg)`}
              s={{
                ...m,
                borderRadius: 12,
                background: ["#492011", "#14394b", "#331753"][j],
                borderInline: "14px double #f4c778",
                fontSize: 29,
                letterSpacing: 6,
                color: done ? emerald : [coral, cyan, gold][j],
                ...(done ? rim(emerald) : {}),
              }}
            >
              {name}
              {done ? " ✓" : ""}
              <Part
                w={332}
                h={139}
                y={-49}
                rot="rotateX(90deg)"
                s={{
                  background: "#302332",
                  transformOrigin: "center",
                  border: "3px solid #ce9c56",
                }}
              />
            </Part>
          ))}
          <Part
            w={145}
            x={163}
            y={-147 - 33 * d}
            z={112}
            s={{ ...m, transformStyle: "flat", color: gold }}
          >
            <Scale size={101} />
          </Part>
        </>
      );
    case 4:
      return (
        <>
          <Part w={505} y={98} rot={`rotateX(59deg) rotateZ(${39 + 9 * p}deg)`}>
            {range(3).map((j) => (
              <Part
                key={j}
                w={510 - j * 37}
                z={j * 49}
                s={{ ...m, border: "4px solid " + palette[j] }}
              >
                {j === 2 &&
                  range(5).map((k) => (
                    <Part
                      key={k}
                      w={404 - k * 81}
                      s={{ border: "2px solid " + cyan + "77" }}
                    />
                  ))}
              </Part>
            ))}
          </Part>
          {[-1, 1].map((j) => (
            <Part
              key={j}
              w={112}
              h={191}
              x={j * 189}
              y={48 + j * 60}
              z={j * 72}
              s={m}
            >
              {range(4).map((k) => (
                <Part
                  key={k}
                  w={68}
                  h={10}
                  y={k * 38 - 52}
                  s={glow(palette[k])}
                />
              ))}
            </Part>
          ))}
          <Part
            w={205}
            y={-133 + 18 * p}
            z={138}
            r={112}
            s={{
              ...m,
              ...rim(done ? emerald : coral),
              color: done ? emerald : coral,
            }}
          >
            {done ? <ShieldCheck size={142} /> : <TriangleAlert size={130} />}
          </Part>
          {range(6).map((j) => {
            const u = (t / 32 + j / 6) % 1,
              sign = j % 2 ? 1 : -1;
            return (
              <Part
                key={j}
                w={155}
                h={5}
                x={sign * (415 - u * 278)}
                y={-330 + 153 * u}
                z={120}
                rot={`rotate(${-sign * 29}deg)`}
                s={{ ...glow(j % 2 ? coral : c), opacity: sin(PI * u) }}
              />
            );
          })}
          {range(2).map((j) => (
            <Part
              key={j}
              w={220 + 132 * ((t / 36 + j / 2) % 1)}
              r={200}
              y={-132}
              z={137}
              s={{
                ...rim(j ? cyan : violet),
                opacity: 1 - ((t / 36 + j / 2) % 1),
              }}
            />
          ))}
        </>
      );
    default: {
      const code =
        "> text.prüfen()\n\n  Namen     ✓\n  Zahlen    ✓\n  Quellen   ✓\n\n> Vergleich fertig ✓";
      return (
        <Part w={620} h={440} y={-69} rot="rotateY(-10deg)" s={m}>
          {range(3).map((j) => (
            <Part
              key={j}
              w={19}
              x={j * 35 - 262}
              y={-178}
              s={{ background: [coral, gold, emerald][j] }}
            />
          ))}
          <Part
            w={520}
            h={310}
            z={10}
            s={{
              transformStyle: "flat",
              whiteSpace: "pre",
              display: "block",
              font: "bold 31px/1.43 monospace",
              color: emerald,
            }}
          >
            {done
              ? code
              : code
                  .split("> Vergleich")[0]
                  .slice(0, Math.max(0, Math.floor((t - 30) * 0.46)))}
            <span style={{ color: cyan }}>{sin(t / 4) > 0 ? "▌" : ""}</span>
          </Part>
          {[CodeXml, FileText, Check].map((Icon, j) => {
            const u = curve((age + 1 - j * 3) / 14);
            return (
              <Part
                key={j}
                w={171}
                h={199}
                z={50 + j * 22}
                x={u * (j - 1) * 181}
                y={250 + 37 * Math.abs(j - 1)}
                rot={`rotateZ(${(j - 1) * 19 * u}deg)`}
                s={{
                  ...metal([cyan, violet, gold][j]),
                  transformStyle: "flat",
                  color: [cyan, violet, gold][j],
                  opacity: u,
                }}
              >
                <Icon size={90} />
              </Part>
            );
          })}
        </Part>
      );
    }
  }
}
export const openingFrame = 21;
export function CinemaStage({ i, t }: { i: number; t: number }) {
  const c = lights[i],
    open = curve((t - openingFrame + 1) / 13),
    exit = curve((t - 252) / 18),
    f = t / 36,
    m = metal(c);
  return (
    <>
      <div
        style={{
          position: "absolute",
          top: 810,
          left: 540,
          width: 0,
          height: 0,
          transform: `perspective(1200px) scale(.93) translateZ(${-165 + 133 * curve(t / 24) + 53 * sin(t / 34) - 270 * exit}px) rotateX(${-5 + 4 * sin(f)}deg) rotateY(${-14 + 16 * open + 11 * cos(f)}deg)`,
        }}
      >
        <Part
          w={740}
          rot={`scale(${0.29 + 0.71 * open - 0.15 * exit}) rotateY(${(1 - open) * 32}deg)`}
          s={{ opacity: curve((t - openingFrame + 1) / 10) * (1 - exit) }}
        >
          <InteractionCamera t={t} start={openingFrame}>
            <Scene i={i} t={t} />
            {i !== 0 && <TapAction i={i} t={t} />}
          </InteractionCamera>
          <Part
            w={143}
            r={81}
            x={269 + 12 * cos(f)}
            y={-280 + 14 * sin(f)}
            z={112}
            rot={`rotateY(${17 * sin(f)}deg) rotateZ(9deg)`}
            s={{ ...m, transformStyle: "flat" }}
          >
            <Logo i={i} size={85} />
          </Part>
        </Part>
        {open < 1 && (
          <Part
            w={525}
            h={714}
            z={62}
            x={-110 * open}
            r={46}
            rot={`rotateY(${-126 * open + 9 * sin(f)}deg) rotateZ(${-5 + 3 * sin(f)}deg)`}
            s={{
              ...m,
              transformOrigin: "left center",
              opacity: 1 - curve((open - 0.63) / 0.37),
              background: `linear-gradient(125deg,#54545b 0%,#191921 19%,#0a0a11 51%,${c}55)`,
            }}
          >
            <Part w={481} h={669} s={{ border: "2px solid " + c + "80" }} />
            <Part
              x={-224}
              w={7}
              h={595}
              s={{
                background:
                  "linear-gradient(transparent," + c + ",transparent)",
              }}
            />
            <Part
              w={345}
              h={105}
              y={-232}
              z={23}
              s={{ fontSize: 103, color: c, letterSpacing: -5 }}
            >
              0{i + 1}
            </Part>
            <Part w={280} y={10} z={46} s={{ transformStyle: "flat" }}>
              <Logo i={i} size={231} />
            </Part>
            <Part
              w={414}
              h={88}
              y={232}
              z={24}
              s={{ fontSize: 58, letterSpacing: -2 }}
            >
              {names[i]}
            </Part>
          </Part>
        )}
      </div>
    </>
  );
}
