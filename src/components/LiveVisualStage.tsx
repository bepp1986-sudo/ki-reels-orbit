import { CSSProperties, ReactNode } from "react";
import {
  BrainCircuit,
  Mic,
  FlaskConical,
  Cpu,
  Monitor,
  Video,
  MousePointer2,
  Volume2,
  Cable,
  Bot,
  ArrowDown,
  Lock,
  LockOpen,
  FileText,
  Coins,
  Hand,
  AudioLines,
} from "lucide-react";
import { resolveBrandLogo } from "./brandLogo";
import data from "../data/episode";
export const gold = "#ffc54d";
const blue = "#65cfff";
export const box: CSSProperties = {
  border: "2px solid #91682b",
  borderRadius: 38,
  background: "linear-gradient(145deg,#322914,#13110d 65%)",
  boxShadow: "inset 0 3px #ffe8ac30,0 10px #48320e,0 25px 48px #0009",
};
const p = (t: number, d = 14) => Math.min(1, Math.max(0, t / d));
export const pulse = (t: number) => 1 + 0.09 * Math.sin(Math.PI * p(t));
const rise = (t: number) => 1 - (1 - p(t, 20)) ** 3;
const list = (n: number, fn: (i: number) => ReactNode) =>
  Array.from({ length: n }, (_, i) => <span key={i}>{fn(i)}</span>);
export function Logo({ i, size = 105 }: { i: number; size?: number }) {
  const logo = resolveBrandLogo(data.cards[i].brand);
  return logo ? (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={logo.color}>
      <path d={logo.path} />
    </svg>
  ) : (
    <BrainCircuit size={size} color={gold} />
  );
}
function A({
  x = 540,
  y,
  w = 950,
  s = {},
  t = "",
  children,
}: {
  x?: number;
  y: number;
  w?: number;
  s?: CSSProperties;
  t?: string;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: x,
        width: w,
        transform: "translate(-50%,-50%) " + t,
        ...s,
      }}
    >
      {children}
    </div>
  );
}
function Stamp({ t, children }: { t: number; children: ReactNode }) {
  return (
    <A
      y={1200}
      t={"rotate(-4deg) scale(" + (1 + 0.8 * (1 - p(t, 7))) + ")"}
      s={{ opacity: p(t, 4) }}
    >
      <span
        style={{
          fontSize: 76,
          color: gold,
          background: "#271d09",
          border: "10px double",
          borderRadius: 22,
          padding: "6px 36px",
          boxShadow: "0 0 50px #ffa60044",
        }}
      >
        {children}
      </span>
    </A>
  );
}
function Wave({
  t,
  color = gold,
  n = 46,
}: {
  t: number;
  color?: string;
  n?: number;
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 7,
        height: 165,
      }}
    >
      {list(n, (i) => (
        <div
          style={{
            width: 10,
            borderRadius: 8,
            height:
              10 +
              138 *
                Math.sin(i * 0.47 - t * 0.16) ** 2 *
                Math.sin(i * 0.14 + t * 0.07) ** 2,
            background: color,
            boxShadow: "0 0 16px " + color + "88",
          }}
        />
      ))}
    </div>
  );
}
function Hook({ t }: { t: number }) {
  return (
    <>
      <A
        y={300}
        s={{
          background: gold,
          color: "#241705",
          fontSize: 42,
          padding: 16,
          letterSpacing: 10,
          overflow: "hidden",
          whiteSpace: "nowrap",
        }}
      >
        <div style={{ transform: "translateX(" + -t * 4 + "px)" }}>
          NEWS ✦ KI-NEWS ✦ KI-NEWS ✦ KI-NEWS ✦ KI-NEWS ✦ KI-NEWS
        </div>
      </A>
      {list(6, (i) => {
        const a = rise(t - i * 6);
        return (
          <A
            x={540 + (i - 2.5) * 151 * a}
            y={300 + 208 * a + 8 * Math.sin(t * 0.1 + i)}
            w={132}
            t={"scale(" + a + ")"}
            s={{ ...box, padding: "22px 0" }}
          >
            <Logo i={i} size={85} />
          </A>
        );
      })}
      <A
        y={845}
        w={830}
        t={"perspective(900px) rotateX(" + (-90 + 90 * rise(t - 31)) + "deg)"}
        s={{
          ...box,
          background: "#fff2d6",
          color: "#211708",
          height: 430,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            background: "#c8881d",
            fontSize: 48,
            padding: 20,
            letterSpacing: 8,
          }}
        >
          DEZEMBER 2026
        </div>
        <div style={{ fontSize: 120 }}>14.–20.</div>
        <A
          y={342}
          x={415}
          w={500}
          t={"rotate(-7deg) scale(" + (1 + 1.4 * (1 - p(t - 68, 7))) + ")"}
          s={{
            opacity: p(t - 68, 4),
            border: "12px double #513810",
            fontSize: 87,
            background: "linear-gradient(#fff5ca,#d69b34,#ffeeb7)",
          }}
        >
          KW 51
        </A>
      </A>
      {[Mic, FlaskConical, Cpu].map((Icon, i) => (
        <A
          key={i}
          w={150}
          x={310 + i * 230}
          y={1215}
          t={"scale(" + rise(t - 58 - i * 7) * pulse(t - 83 - i * 12) + ")"}
        >
          <Icon size={115} color={gold} />
        </A>
      ))}
    </>
  );
}
function Phone({ t }: { t: number }) {
  const stop = t >= 123 && t < 147;
  return (
    <>
      <A
        y={760 + 950 * (1 - rise(t))}
        w={528}
        t={"perspective(1500px) rotateY(" + 10 * Math.sin(t * 0.04) + "deg)"}
        s={{
          ...box,
          height: 865,
          border: "12px solid #d5b77c",
          borderRadius: 86,
          boxShadow: "16px 9px #675233,0 0 90px #ffbf3033",
        }}
      >
        <div
          style={{
            margin: "20px auto 44px",
            background: "black",
            width: 155,
            height: 42,
            borderRadius: 44,
          }}
        />
        <Logo i={0} />
        <div style={{ marginTop: 60 }}>
          {stop ? <Hand size={165} color={gold} /> : <Wave t={t} n={24} />}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-evenly",
            marginTop: 70,
          }}
        >
          {[Video, Monitor].map((Icon, i) => (
            <Icon
              key={i}
              size={140}
              color={blue}
              style={{ transform: "scale(" + rise(t - 105 - i * 47) + ")" }}
            />
          ))}
        </div>
      </A>
      {[Mic, AudioLines, Video].map((Icon, i) => (
        <A
          key={i}
          x={i === 1 ? 850 : 230}
          y={535 + 215 * i}
          w={340}
          t={"scale(" + rise(t - 28 - i * 32) + ")"}
          s={{ ...box, padding: 25, fontSize: 43, color: gold }}
        >
          <Icon size={52} />
          <div>{["HÖREN", "SPRECHEN", "SEHEN"][i]}</div>
        </A>
      ))}
      <Stamp t={t - 197}>GPT-LIVE-1.2</Stamp>
    </>
  );
}
function Gemini({ t }: { t: number }) {
  const count =
    t < 45
      ? 100000 * p(t, 45)
      : t < 105
        ? 100000 + 400000 * p(t - 45, 60)
        : 500000 + 500000 * p(t - 105, 70);
  return (
    <>
      {list(22, (i) => {
        const k = (t * 6 + i * 83) % 490;
        return (
          <A
            x={480 + Math.sin(i * 37) * (440 - k * 0.75)}
            y={338 + k}
            w={100}
            t={"rotate(" + (i * 53 + k * 0.1) + "deg) scale(" + p(k, 80) + ")"}
          >
            <FileText fill="#fff3cd" color="#624e25" size={97} />
          </A>
        );
      })}
      <A
        y={792}
        w={424}
        x={470}
        t={"perspective(950px) rotateX(28deg) rotateZ(-9deg)"}
        s={{
          ...box,
          padding: 54,
          border: "20px dashed " + gold,
          boxShadow: "0 20px #996520,0 0 90px #ffbe4080",
        }}
      >
        <Logo i={1} size={195} />
      </A>
      <A
        x={882}
        y={689}
        w={110}
        s={{ ...box, height: 524, overflow: "hidden" }}
      >
        <div
          style={{
            position: "absolute",
            bottom: 0,
            width: "100%",
            height: 480 - 380 * p(t, 178),
            background: "linear-gradient(#ffdb74,#ac6504)",
          }}
        />
        <Coins size={68} style={{ marginTop: 20 }} />
      </A>
      {list(16, (i) => (
        <A
          x={95 + ((i * 139) % 875)}
          y={782 + ((t * 9 + i * 59) % 526)}
          w={64}
          t={"rotateY(" + (t * 6 + i * 32) + "deg)"}
          s={{
            background: gold,
            borderRadius: "50%",
            height: 64,
            border: "8px double #995808",
            boxShadow: "6px 3px #a97009",
            color: "#86540c",
            fontSize: 34,
          }}
        >
          ✦
        </A>
      ))}
      <A
        y={1160}
        t={"scale(" + pulse(t - 175) + ")"}
        s={{
          ...box,
          fontSize: 100,
          color: gold,
          padding: 16,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {Math.floor(count).toLocaleString("de-DE")}
        <div style={{ fontSize: 44, letterSpacing: 12 }}>TOKENS</div>
      </A>
    </>
  );
}
function Lab({ t }: { t: number }) {
  return (
    <>
      <A
        y={640}
        s={{
          ...box,
          height: 532,
          overflow: "hidden",
          backgroundSize: "48px 48px",
          backgroundImage:
            "linear-gradient(#ffcb5417 1px, transparent 1px),linear-gradient(90deg,#ffcb5417 1px,transparent 1px)",
        }}
      >
        <svg width="940" height="520">
          {Array.from({ length: 34 }, (_, i) => {
            const a = Math.cos(i * 0.32 + t * 0.06) * 115,
              y = 37 + i * 13;
            return (
              <g key={i}>
                <line
                  x1={230 - a}
                  x2={230 + a}
                  y1={y}
                  y2={y}
                  stroke="#ffffff66"
                  strokeWidth={4}
                />
                <circle cx={230 - a} cy={y} r={10} fill={gold} />
                <circle cx={230 + a} cy={y} r={10} fill={blue} />
              </g>
            );
          })}
          {Array.from({ length: 15 }, (_, i) => {
            const x = 675 + 175 * Math.cos(i * 2 + t * 0.025),
              y = 250 + 178 * Math.sin(i * 3 + t * 0.04);
            return (
              <g key={i}>
                <line
                  x1={675}
                  y1={250}
                  x2={x}
                  y2={y}
                  stroke={blue}
                  strokeWidth={3}
                />
                <circle cx={x} cy={y} r={9 + i} fill={i % 2 ? gold : blue} />
              </g>
            );
          })}
        </svg>
        <A
          y={(t * 7) % 530}
          x={475}
          s={{
            height: 5,
            background: gold,
            boxShadow: "0 0 32px 10px #ffbf4366",
          }}
        >
          {null}
        </A>
      </A>
      {list(3, (i) => (
        <A
          x={248 + i * 292}
          y={944}
          w={266}
          t={
            "scale(" +
            rise(t - 18 - i * 20) +
            ") rotate(" +
            (i - 1) * 7 +
            "deg)"
          }
          s={{
            ...box,
            padding: 24,
            fontSize: 30,
            color: Math.floor(t / 24) % 3 === i ? gold : "white",
          }}
        >
          <FileText size={76} />
          <div>Hypothese {i + 1}</div>
        </A>
      ))}
      <A
        y={1195}
        t={"scale(" + rise(t - 112) * pulse(t - 190) + ")"}
        s={{ fontSize: 71, color: gold }}
      >
        BIS ZU {Math.round(1e8 * p(t - 112, 78)).toLocaleString("de-DE")} $
        <div style={{ fontSize: 38, color: "white" }}>Forschungsförderung</div>
      </A>
    </>
  );
}
function Mistral({ t }: { t: number }) {
  const Pad = t >= 73 ? LockOpen : Lock;
  return (
    <>
      <A
        y={977}
        w={830}
        t="perspective(900px) rotateX(56deg)"
        s={{
          ...box,
          height: 365,
          border: "28px solid #906228",
          background: "#080706",
        }}
      >
        {null}
      </A>
      {list(2, (i) => {
        const a = rise(t - 14 - i * 12);
        return (
          <A
            x={540 + (i - 0.5) * 470 * a}
            y={950 - 372 * a + 14 * Math.sin(t * 0.07 + i * 3)}
            w={396}
            t={
              "perspective(1000px) rotateY(" +
              (i ? -14 : 14) +
              "deg) rotateZ(" +
              (i ? 6 : -6) +
              "deg)"
            }
            s={{
              ...box,
              border: "18px dashed #eabc63",
              padding: "48px 0",
              boxShadow: "0 16px #95621d,0 0 56px #ffae2844",
              fontSize: 47,
            }}
          >
            <Logo i={3} size={112} />
            <div>MISTRAL 5</div>
            <div style={{ fontSize: 68, color: gold }}>
              {i ? "FLASH" : "NANO"}
            </div>
          </A>
        );
      })}
      {list(14, (i) => (
        <A
          x={540 + Math.cos(i * 2.7 + t * 0.02) * 397 * rise(t - 73)}
          y={986 + Math.sin(i * 2.7 + t * 0.02) * 155}
          w={55}
          t={"rotate(30deg) skew(-12deg) scale(" + rise(t - 73) + ")"}
          s={{
            height: 55,
            background: "#ffda66",
            boxShadow: "8px 10px #b66f08,0 0 32px #ffb324",
          }}
        >
          {null}
        </A>
      ))}
      <A
        y={972}
        w={212}
        t={"scale(" + pulse(t - 73) + ")"}
        s={{ ...box, padding: 26 }}
      >
        <Pad size={155} color={gold} />
      </A>
      <A y={1240} s={{ fontSize: 40 }}>
        Vorgestellt als Preview
      </A>
    </>
  );
}
function Voice({ t, parallel = false }: { t: number; parallel?: boolean }) {
  const on = parallel || t >= 44;
  return (
    <>
      <A
        y={544}
        t={"scale(" + (parallel ? 1 : rise(t - 8)) + ")"}
        s={{
          ...box,
          height: 370,
          padding: 40,
          textAlign: "left",
          fontSize: 42,
        }}
      >
        {parallel ? "Gespräch" : "Voice-API"}
        <div
          style={{
            float: "right",
            background: on ? gold : "#75674d",
            width: 128,
            borderRadius: 50,
            padding: 8,
          }}
        >
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: "50%",
              background: "#fff",
              marginLeft: on ? 62 : 0,
            }}
          />
        </div>
        {on ? <Wave t={t} color={blue} /> : <Logo i={4} size={165} />}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: gold,
          }}
        >
          {[Mic, Cable, Volume2].map((Icon, i) => (
            <Icon
              key={i}
              size={59}
              style={{ transform: "scale(" + pulse((t - i * 8) % 36) + ")" }}
            />
          ))}
        </div>
      </A>
      {!parallel && (
        <A
          x={587 + 325 * p(t - 10, 34)}
          y={721 - 251 * p(t - 10, 34)}
          w={100}
          t={"scale(" + pulse(t - 44) + ")"}
          s={{ opacity: 1 - p(t - 58) }}
        >
          <MousePointer2 size={100} fill="white" color="#151311" />
        </A>
      )}
      <A y={796} w={100} s={{ color: gold, opacity: rise(t - 42) }}>
        <ArrowDown
          size={88}
          style={{ transform: "translateY(" + Math.sin(t * 0.17) * 10 + "px)" }}
        />
      </A>
      <A
        y={1030}
        t={"scale(" + rise(t - 45) + ")"}
        s={{ ...box, height: 340, padding: 36, fontSize: 42 }}
      >
        {parallel ? "Aufgabe im Hintergrund" : "Muse Realtime Voice"}
        {parallel ? (
          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              marginTop: 30,
            }}
          >
            {list(3, (i) => (
              <div style={{ width: 218 }}>
                <Bot
                  color={gold}
                  size={110}
                  style={{
                    transform:
                      "translateY(" + Math.sin(i + t * 0.2) * 10 + "px)",
                  }}
                />
                <div
                  style={{
                    background: "#584422",
                    borderRadius: 18,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: 16,
                      width: 100 * p(t - 50 - i * 15, 140) + "%",
                      background: gold,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <Wave t={t + 37} />
        )}
      </A>
      {parallel && (
        <A y={1280} s={{ fontSize: 39, color: gold }}>
          Begrenzte US-Preview
        </A>
      )}
    </>
  );
}
function Finale({ t }: { t: number }) {
  return (
    <>
      {list(6, (i) => {
        const a = (i * Math.PI) / 3 + t * 0.018;
        const r = rise(t - i * 4) * (1 - rise(t - 107));
        return (
          <A
            x={540 + 340 * r * Math.cos(a)}
            y={580 + 300 * r * Math.sin(a)}
            w={200}
            t={"scale(" + r + ") rotate(" + 8 * Math.sin(a) + "deg)"}
            s={{ ...box, padding: "35px 0" }}
          >
            <Logo i={i} />
          </A>
        );
      })}
      <A y={580} t={"scale(" + (0.45 + rise(t - 108) * 1.25) + ")"}>
        <Cpu
          color={gold}
          size={295}
          style={{ filter: "drop-shadow(0 0 30px #ffbb3299)" }}
        />
      </A>
      {["GÜNSTIGER", "INTERAKTIVER", "LEISTUNGSFÄHIGER"].map((word, i) => (
        <A
          key={word}
          y={990 + i * 108}
          t={"scale(" + rise(t - 16 - i * 30) * pulse(t - 24 - i * 30) + ")"}
          s={{ color: gold, fontSize: 79 }}
        >
          {word}
        </A>
      ))}
      {list(70, (i) => {
        const k = p(t - 119, 55);
        return (
          <A
            x={540 + Math.sin(i * 47) * k * 650}
            y={580 + Math.cos(i * 47) * k * 700 + 360 * k * k}
            w={13}
            t={"rotate(" + t * i + "deg)"}
            s={{
              height: 28,
              opacity: Math.sin(k * Math.PI),
              background: i % 3 ? gold : "white",
            }}
          >
            {null}
          </A>
        );
      })}
    </>
  );
}
const scenes = [Hook, Phone, Gemini, Lab, Mistral, Voice, Voice, Finale];
const names = [
  "",
  "GPT-LIVE-1.2",
  "GEMINI HELIUM",
  "CLAUDE CONJECTURES",
  "MISTRAL × NVIDIA",
  "MUSE REALTIME VOICE",
  "INKLING INTERACTION",
  "",
];
export function LiveVisualStage({ frame }: { frame: number }) {
  const starts = [36, 186, 456, 666, 906, 1086, 1266, 1506];
  const i = starts.filter((start) => frame >= start).length - 1,
    t = frame - starts[i],
    Scene = scenes[i];
  return (
    <div
      style={{
        position: "absolute",
        inset: "145px 0 550px",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", top: -145, width: 1080 }}>
        {names[i] && (
          <A
            y={239}
            s={{
              fontSize: 65,
              display: "flex",
              gap: 25,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Logo i={i - 1} size={i === 5 ? 90 + 180 * (1 - rise(t)) : 90} />
            {names[i]}
          </A>
        )}
        <Scene t={t} parallel={i === 6} />
        {(i === 4 || i === 6) &&
          t < 12 &&
          list(20, (j) => (
            <A
              x={j * 56}
              y={750}
              w={56}
              s={{
                height: 1250,
                background:
                  "radial-gradient(circle,#1787ff " +
                  Math.max(0, 40 - Math.abs(j - (t - 2) * 3) * 6) +
                  "px,transparent 0) 0 0/56px 56px",
              }}
            >
              {null}
            </A>
          ))}
      </div>
    </div>
  );
}
