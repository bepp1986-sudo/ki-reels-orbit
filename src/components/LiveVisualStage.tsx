import "@fontsource/playfair-display/800.css";
import type { CSSProperties, ReactNode } from "react";
import { Img, staticFile } from "remotion";
export const gold = "#ffcb5c";
export const box: CSSProperties = {
  border: "2px solid #977332",
  borderRadius: 36,
  boxShadow: "inset 0 2px #ffeeaa38,0 8px #49310d,0 18px 34px #0008",
};
const p = (t: number, d = 16) => Math.min(1, Math.max(0, t / d));
export const pulse = (t: number) => 1 + 0.085 * Math.sin(Math.PI * p(t));
const enter = (t: number) => 1 - (1 - p(t, 24)) ** 3;
const metal = "linear-gradient(145deg,#fff1ad,#e29721 62%,#ffe8a0)";
const ink = "#29180b";
function layer(
  x: number,
  y: number,
  content: ReactNode,
  transform = "",
  style: CSSProperties = {},
) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: "max-content",
        transform: "translate(-50%,-50%) " + transform,
        ...style,
      }}
    >
      {content}
    </div>
  );
}
const repeat = (n: number, fn: (i: number) => ReactNode) =>
  Array.from({ length: n }, (_, i) => <span key={i}>{fn(i)}</span>);
export function Decor({ f }: { f: number }) {
  return (
    <>
      {repeat(76, (i) =>
        layer(
          (i * 379 + 15) % 1080,
          (i * 631 + f * (0.43 + (i % 4) * 0.27)) % 1920,
          i % 7 ? "•" : "✦",
          "",
          {
            fontSize: 10 + (i % 6) * 5,
            color: gold,
            opacity: 0.32 + 0.24 * Math.sin(i + f / 14),
            textShadow: "0 0 14px orange",
          },
        ),
      )}
    </>
  );
}
import {
  Smartphone,
  MessageSquare,
  ChevronLeft,
  Share,
  Cloud,
  Navigation,
  Compass,
  Video,
  Menu,
  Plus,
  Link2,
  ChevronRight,
  StickyNote,
  List,
  Terminal,
  Share2,
  Wallet,
  FileText,
  Hotel,
  Fuel,
  Users,
  Sun,
  Mail,
  Clock,
  MapPin,
  Phone,
  Image as Photo,
} from "lucide-react";
import {
  Zap,
  ShieldCheck,
  SlidersHorizontal,
  CircleAlert,
  CircleCheck,
  Copy,
  MousePointer2,
  Send,
  Check,
  ArrowUp,
} from "lucide-react";
import data from "../data/episode.json";
import {
  Eye,
  ListChecks,
  Sparkles,
  Camera,
  Mic,
  X,
  Crosshair,
  AudioLines,
  BatteryFull,
  Wifi,
} from "lucide-react";
const maskImage = "linear-gradient(to bottom, black 78%, transparent 100%)";
const panel = {
  ...box,
  background: "linear-gradient(145deg,#322919,#100e0b 66%)",
  textAlign: "center",
} as const;
const red = "#ff6558",
  green = "#64e3af";
function mark(s: string) {
  return s.split("*").map((v, i) =>
    i % 2 ? (
      <span key={i} style={{ color: gold }}>
        {v}
      </span>
    ) : (
      v
    ),
  );
}
type IconRenderer = React.ComponentType<{ brand: string; icon: string }>;
function Cards({
  hero,
  t,
  CardIcon,
}: {
  hero: boolean;
  t: number;
  CardIcon: IconRenderer;
}) {
  return (
    <>
      {data.cards
        .slice(0, hero ? 3 : 6)
        .map(({ title, description, brand, icon }, i) => {
          return (
            <div key={title}>
              {layer(
                hero ? 540 + (i - 1) * 339 : 300 + (i % 2) * 480,
                hero
                  ? 830 + Math.abs(i - 1) * 42
                  : 500 + Math.floor(i / 2) * 310,
                <>
                  <CardIcon brand={brand} icon={icon} />
                  <div style={{ fontSize: hero ? 36 : 38, margin: "14px 0" }}>
                    {title}
                  </div>
                  <div
                    style={{
                      fontSize: hero ? 29 : 31,
                      fontWeight: 700,
                      color: "#ded7c9",
                    }}
                  >
                    {mark(description)}
                  </div>
                </>,
                hero
                  ? "rotate(" + (i - 1) * -7 + "deg)"
                  : "scale(" + enter(t - i * 3) + ")",
                {
                  ...panel,
                  width: hero ? 319 : 453,
                  height: hero ? 375 : 285,
                  padding: "30px 14px",
                  borderColor: brand ? gold : "#b18b40",
                },
              )}
            </div>
          );
        })}
    </>
  );
}
export const fps = 30;
export const durationInFrames = Math.ceil(40.4375 * fps);
// Cut in the pauses between spoken sections at 30 fps.
export const starts = [0, 1, 167, 362, 661, 840, 1032];
const designLengths = [1, 280, 280, 280, 280, 260, 179];
export function sceneLength(s: number) {
  return (starts[s + 1] ?? durationInFrames) - starts[s];
}
function sceneTime(f: number, s: number) {
  return ((f - starts[s]) * designLengths[s]) / sceneLength(s);
}

// Additional sentence breaks within the same phone view.
function captionAt(f: number, s: number) {
  switch (s) {
    case 1:
      return "Hör auf, für teure *Planer-Apps* zu zahlen – bau dir deine eigene jetzt in dreißig Sekunden.";
    case 2:
      return f < 260
        ? "Öffne *Claude* kostenlos im Browser oder in der App."
        : "Und beschreibe in einem *einzigen Satz*, was deine App können soll.";
    case 3:
      return f < 543
        ? "Direkt daneben öffnet sich sofort eine echte, *klickbare* App. Ganz ohne eine Zeile Code."
        : "Zum Beispiel eine *Urlaubskasse*, die alle Ausgaben sofort aufteilt.";
    case 4:
      return f < 762
        ? "Fehlt dir noch ein *Regler* oder Button, schreib es einfach dazu."
        : "Die App baut sich *live* vor deinen Augen um.";
    case 5:
      return f < 986
        ? "Danach tippst du oben auf *Teilen*, kopierst den Link und legst ihn auf deinen Startbildschirm."
        : "Wie eine *echte App*.";
    default:
      return "";
  }
}
export function Overlay({ frame: f }: { frame: number }) {
  const s = starts.filter((a) => a <= f).length - 1,
    t = sceneTime(f, s);
  const line = <div style={{ background: gold, width: 213, height: 2 }} />;
  return (
    <>
      {layer(
        540,
        91,
        <>
          {line}
          {data.tag.toUpperCase()}
          {line}
        </>,
        "",
        {
          display: "flex",
          alignItems: "center",
          gap: 38,
          color: gold,
          whiteSpace: "nowrap",
          letterSpacing: 7,
          fontSize: 39,
        },
      )}
      {layer(887, 163, "@updaite_ki", "", { fontSize: 31, color: gold })}
      {!f ? (
        layer(
          540,
          1630,
          <Img
            src={staticFile("avatar.png")}
            style={{ width: 710, maskImage }}
          />,
        )
      ) : s === 6 ? (
        <Comment t={t} />
      ) : (
        <>
          {layer(
            341,
            1600,
            captionAt(f, s)
              .replace(/\[[^\]]*\]/g, "")
              .split("*")
              .map((v, i) =>
                i % 2 ? (
                  <span
                    key={i}
                    style={{
                      display: "inline-block",
                      border: "4px solid " + gold,
                      padding: "0 12px 5px",
                      borderRadius: 17,
                      transform:
                        "scale(" +
                        pulse(
                          t -
                            [
                              0,
                              50,
                              f < 260 ? 17 : 170,
                              f < 543 ? 81 : 191,
                              f < 762 ? 33 : 201,
                              f < 986 ? 42 : 207,
                            ][s],
                        ) +
                        ")",
                    }}
                  >
                    {v}
                  </span>
                ) : (
                  v
                ),
              ),
            "",
            { width: 610, fontSize: 56, lineHeight: 1.32, letterSpacing: -1 },
          )}
        </>
      )}
    </>
  );
}
const row: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 12,
};
const tile: CSSProperties = {
  background: "#ffffff0c",
  border: "2px solid #ffffff25",
  borderRadius: 26,
  padding: 23,
};
const glow = {
  ...tile,
  borderColor: gold,
  boxShadow: "0 0 38px #ffae2038",
  background: "#30240e",
};
const prompt =
  "Baue eine interaktive Urlaubskassen-App für vier Personen mit automatischer Aufteilung";
const add = "Füge einen Trinkgeld-Regler hinzu";
function Keys({ value }: { value: string }) {
  const key = value.slice(-1).toUpperCase();
  return (
    <div style={{ ...row, gap: 4, marginTop: 16 }}>
      {Array.from(
        "QWERTZUIOP".includes(key)
          ? "QWERTZUIOP"
          : "ASDFGHJKL".includes(key)
            ? "ASDFGHJKL"
            : "YXCVBNMÜ- ",
      ).map((k) => (
        <div
          key={k}
          style={{
            padding: "10px 0",
            flex: 1,
            textAlign: "center",
            borderRadius: 8,
            fontSize: 23,
            background: k === key ? gold : "#ffffff19",
            color: k === key ? ink : "white",
          }}
        >
          {k}
        </div>
      ))}
    </div>
  );
}
function Comment({ t }: { t: number }) {
  const value = "APP".slice(0, Math.floor(p(t - 8, 30) * 3));
  return layer(
    335,
    1570,
    <>
      <div style={{ ...tile, ...row, marginTop: 20, fontSize: 45 }}>
        {value + "|"}
        <ArrowUp color={gold} size={46} />
      </div>
      {t < 50 ? (
        <Keys value={value} />
      ) : (
        <div
          style={{
            ...glow,
            ...row,
            marginTop: 24,
            transform: "scale(" + enter(t - 50) + ")",
          }}
        >
          <FileText size={76} color={gold} />
          <div>
            <small style={{ color: gold }}>DM · @updaite_ki</small>
            <br />
            Hier ist deine kostenlose PDF-Anleitung!
          </div>
        </div>
      )}
    </>,
    "",
    { width: 560, fontSize: 32 },
  );
}
const blue = "#0A84FF",
  greenIOS = "#30D158",
  gray = "#8E8E93",
  divider = "1.5px solid #2C2C2E";
const card: CSSProperties = {
  background: "#1C1C1E",
  borderRadius: 20,
  padding: "0 23px",
};
const title: CSSProperties = {
  fontSize: 47,
  fontWeight: 750,
  letterSpacing: -1.6,
};
const center: CSSProperties = { display: "grid", placeItems: "center" };
type Scene = { s: number; t: number };
const money = (n: number) =>
  n.toLocaleString("de-DE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + " €";
function Range({
  name,
  value,
  fraction,
}: {
  name: string;
  value: string;
  fraction: number;
}) {
  return (
    <div style={{ ...card, padding: "14px 24px 26px", marginTop: 18 }}>
      <div style={row}>
        {name}
        <b style={{ color: greenIOS }}>{value}</b>
      </div>
      <div
        style={{
          height: 9,
          borderRadius: 8,
          background: "#48484A",
          marginTop: 23,
        }}
      >
        <div
          style={{
            height: 9,
            borderRadius: 8,
            width: fraction * 100 + "%",
            background: greenIOS,
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              right: -19,
              top: -15,
              width: 39,
              height: 39,
              borderRadius: 40,
              background: "white",
              boxShadow: "0 3px 9px #0009",
            }}
          />
        </div>
      </div>
    </div>
  );
}
function Composer({ value, t }: { value: string; t: number }) {
  return (
    <div
      style={{
        ...row,
        ...card,
        padding: "15px 16px",
        fontSize: 26,
        borderRadius: 35,
        lineHeight: 1.28,
        marginTop: 18,
      }}
    >
      <Plus color={gray} size={34} style={{ flexShrink: 0 }} />
      <div style={{ flex: 1 }}>
        {value || <span style={{ color: gray }}>Nachricht eingeben</span>}
        <span style={{ color: blue }}>|</span>
      </div>
      <div
        style={{
          ...center,
          width: 51,
          height: 51,
          borderRadius: 51,
          background: blue,
          transform: "scale(" + pulse(t) + ")",
        }}
      >
        <ArrowUp size={35} />
      </div>
    </div>
  );
}
function Ledger({ s, t }: Scene) {
  const hero = s === 0,
    editing = s === 4;
  const amount = (n: number, start: number) =>
    s === 3 ? Number(String(n).slice(0, Math.floor(3 * p(t - start, 22)))) : n;
  const hotel = hero ? 280 : amount(640, 49),
    fuel = hero ? 60 : amount(120, 108);
  const tip = editing ? Math.round(p(t - 183, 52) * 10) : s === 5 ? 10 : 0;
  const total = ((hotel + fuel) * (100 + tip)) / 100;
  return (
    <div style={{ padding: "0 28px" }}>
      <div
        style={{
          ...row,
          color: blue,
          fontSize: 25,
          display: hero || editing ? "none" : "flex",
        }}
      >
        <div style={{ ...row, gap: 2 }}>
          <ChevronLeft size={34} />
          Reisen
        </div>
        <Share
          size={35}
          style={{ transform: "scale(" + pulse(s === 5 ? t - 8 : -1) + ")" }}
        />
      </div>
      <div style={{ ...title, margin: "13px 0 20px" }}>Urlaubs-Kasse</div>
      <div
        style={{
          ...row,
          justifyContent: "flex-start",
          marginBottom: hero || editing ? 14 : 26,
        }}
      >
        {["L", "M", "J", "S"].map((a, i) => (
          <div
            key={a}
            style={{
              ...center,
              width: 60,
              height: 60,
              borderRadius: 60,
              border: "3px solid #111215",
              marginLeft: i ? -22 : 0,
              background: ["#6255be", "#ac5074", "#167e90", "#ac672d"][i],
              fontWeight: 700,
              fontSize: 25,
            }}
          >
            {a}
          </div>
        ))}
        <span style={{ color: "#b2b2b8", fontSize: 25 }}>4 Personen</span>
      </div>
      <div style={{ ...row, color: gray, fontSize: 23, margin: "0 8px 11px" }}>
        Ausgaben<span>{money(hotel + fuel)}</span>
      </div>
      <div style={card}>
        {[Hotel, Fuel].map((Icon, i) => (
          <div
            key={i}
            style={{ ...row, height: 91, borderTop: i ? divider : undefined }}
          >
            <div
              style={{
                ...center,
                width: 55,
                height: 55,
                borderRadius: 15,
                background: i ? "#ed8720" : blue,
              }}
            >
              <Icon size={34} />
            </div>
            <div style={{ flex: 1 }}>{i ? "Tanken" : "Hotel"}</div>
            <b style={{ fontWeight: 600 }}>{money(i ? fuel : hotel)}</b>
          </div>
        ))}
      </div>
      {hero && <Range name="Personen" value="4" fraction={0.4} />}
      {(hero || s === 5 || (editing && t >= 155)) && (
        <div
          style={{ transform: "scale(" + enter(editing ? t - 155 : 30) + ")" }}
        >
          <Range name="Trinkgeld" value={tip + " %"} fraction={tip / 20} />
        </div>
      )}
      <div
        style={{
          ...card,
          marginTop: 22,
          padding: "24px",
          background: "linear-gradient(115deg,#18322c,#14231f)",
        }}
      >
        <div style={{ ...row, color: "#b6d2c8", fontSize: 25 }}>
          <CircleCheck color={greenIOS} />
          <span style={{ flex: 1 }}>
            {hero ? "340 €" : money(total)} aufgeteilt
          </span>
        </div>
        <div style={{ ...row, marginTop: 10, fontSize: 29 }}>
          Jeder zahlt:
          <b style={{ fontSize: 39, color: "#63e49c" }}>{money(total / 4)}</b>
        </div>
      </div>
      {editing && (
        <Composer
          value={
            t < 155 ? add.slice(0, Math.floor(add.length * p(t - 15, 118))) : ""
          }
          t={t - 135}
        />
      )}
      {s === 3 && (
        <div
          style={{
            ...card,
            ...row,
            color: blue,
            marginTop: 22,
            height: 78,
            justifyContent: "center",
          }}
        >
          <Plus />
          Ausgabe hinzufügen
        </div>
      )}
    </div>
  );
}
function Keyboard({ value }: { value: string }) {
  const key = value.slice(-1).toUpperCase();
  return (
    <div
      style={{
        padding: "18px 9px 54px",
        background: "#1C1C1E",
        borderTop: divider,
        marginTop: 20,
      }}
    >
      {[
        ..."QWERTZUIOP ASDFGHJKL ⇧YXCVBNM⌫".split(" ").map((r) => [...r]),
        ["123", "Leertaste", "Return"],
      ].map((r, i) => (
        <div
          key={i}
          style={{
            ...row,
            gap: 7,
            marginBottom: 11,
            padding: i === 1 ? "0 22px" : 0,
          }}
        >
          {r.map((k) => (
            <div
              key={k}
              style={{
                ...center,
                flex: k === "Leertaste" ? 3 : 1,
                height: 64,
                background:
                  k === key || (key === " " && k === "Leertaste")
                    ? blue
                    : "#2C2C2E",
                borderRadius: 10,
                fontSize: i === 3 ? 23 : 28,
                boxShadow: "0 2px #000",
              }}
            >
              {k}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
function Chat({ s, t }: Scene) {
  const value =
    s === 2 ? prompt.slice(0, Math.floor(prompt.length * p(t - 25, 184))) : "";
  const sent = t > 224 && s === 2;
  return (
    <>
      <div style={{ ...row, padding: "0 28px", fontWeight: 650 }}>
        <Menu />
        Neuer Chat
        <Plus />
      </div>
      {s === 1
        ? layer(
            300,
            365,
            <>
              <div style={{ fontSize: 27, color: gray }}>
                Zeit für deine App
              </div>
              <div
                style={{ fontSize: 116, letterSpacing: -5, fontWeight: 400 }}
              >
                00:30<span style={{ fontSize: 52 }}>s</span>
              </div>
              <div
                style={{
                  background: "#333338",
                  height: 8,
                  borderRadius: 10,
                  marginTop: 17,
                }}
              >
                <div
                  style={{
                    height: 8,
                    borderRadius: 10,
                    background: gold,
                    width: 100 * p(t - 45, 210) + "%",
                  }}
                />
              </div>
            </>,
            "",
            { textAlign: "center" },
          )
        : layer(
            300,
            238,
            <>
              <Sparkles color={blue} size={60} />
              <div>Was möchtest du bauen?</div>
            </>,
            "",
            { fontSize: 32, textAlign: "center", fontWeight: 650 },
          )}
      <div
        style={{
          position: "absolute",
          bottom: s === 1 ? 68 : 0,
          left: 0,
          right: 0,
        }}
      >
        <div style={{ padding: "0 24px" }}>
          {sent && (
            <div
              style={{ ...card, background: blue, padding: 22, marginLeft: 48 }}
            >
              {value}
            </div>
          )}
          <Composer value={sent ? "" : value} t={t - 211} />
        </div>
        {s === 2 && <Keyboard value={sent ? "" : value} />}
      </div>
      {s === 1 && t < 52 && (
        <div
          style={{
            ...center,
            position: "absolute",
            inset: "70px 0 0",
            background: "#000b",
            opacity: 1 - p(t - 34, 18),
          }}
        >
          <div
            style={{
              ...card,
              width: 505,
              textAlign: "center",
              padding: 38,
              background: "#252528",
              transform: "scale(" + pulse(t - 5) + ")",
            }}
          >
            <div style={{ fontSize: 38, fontWeight: 700 }}>Pro-Abo</div>
            <div style={{ margin: "26px 0" }}>9,99 €/Monat</div>
            <div
              style={{
                background: "white",
                color: "black",
                padding: 19,
                borderRadius: 50,
                fontWeight: 600,
              }}
            >
              Weiter mit Apple Pay
            </div>
            <X
              color="#ff453a"
              size={105}
              strokeWidth={4}
              style={{
                marginTop: 25,
                transform: "scale(" + enter(t * 2) + ")",
              }}
            />
          </div>
        </div>
      )}
    </>
  );
}
const apps = [
  "Wetter",
  "Kalender",
  "Fotos",
  "Karten",
  "Kamera",
  "Uhr",
  "Notizen",
  "Urlaubs-Kasse",
  "Telefon",
  "Mail",
  "Safari",
  "Nachrichten",
];
function Icon({ i }: { i: number }) {
  const colors = [
    "#1366e0,#69d4ff",
    "white,#fafafa",
    "white,#fff",
    "#78df90,#38b975",
    "#d7d9de,#81848a",
    "#111,#020202",
    "#ffcf31 28%,white 28%",
    "#342916,#040403",
    "#68ec73,#06be34",
    "#0864e6,#62dafa",
    "white,#e9e9ee",
    "#72ed73,#04bb37",
  ];
  return (
    <div
      style={{
        ...center,
        width: 108,
        height: 108,
        position: "relative",
        background: "linear-gradient(" + colors[i] + ")",
        borderRadius: 24,
        overflow: "hidden",
        boxShadow: "0 3px 8px #0002",
      }}
    >
      {
        [
          <>
            <Sun
              size={49}
              color="#ffdb48"
              fill="#ffdb48"
              style={{ position: "absolute", left: 15, top: 18 }}
            />
            <Cloud
              size={65}
              fill="white"
              style={{ position: "absolute", bottom: 11, right: 12 }}
            />
          </>,
          <div style={{ fontSize: 21, color: "red", textAlign: "center" }}>
            Di
            <div
              style={{
                fontSize: 61,
                lineHeight: 1,
                color: "black",
                fontWeight: 400,
              }}
            >
              15
            </div>
          </div>,
          repeat(8, (i) => (
            <div
              style={{
                position: "absolute",
                top: 9,
                left: 39,
                width: 30,
                height: 48,
                borderRadius: 40,
                background: "hsla(" + i * 45 + ",90%,55%,.8)",
                transformOrigin: "15px 45px",
                transform: "rotate(" + i * 45 + "deg)",
              }}
            />
          )),
          <>
            <div
              style={{
                position: "absolute",
                width: 150,
                height: 25,
                background: "white",
                transform: "rotate(35deg)",
              }}
            />
            <div
              style={{
                position: "absolute",
                width: 26,
                height: 160,
                background: "#ffc346",
                transform: "rotate(16deg)",
                border: "5px solid white",
              }}
            />
            <Navigation
              size={61}
              fill={blue}
              style={{ position: "relative" }}
            />
          </>,
          <Camera size={70} fill="black" color="#333" />,
          <Clock size={94} fill="white" color="#222" strokeWidth={1.4} />,
          <div
            style={{
              width: 108,
              height: 65,
              marginTop: 32,
              background:
                "repeating-linear-gradient(#fff 0 15px,#ccc 16px 17px)",
            }}
          />,
          <Wallet color={gold} size={65} />,
          <Phone size={69} fill="white" />,
          <Mail size={78} color="white" strokeWidth={2.2} />,
          <Compass size={94} fill={blue} color="white" />,
          <MessageSquare size={70} fill="white" />,
        ][i]
      }
    </div>
  );
}
function Home({ t }: { t: number }) {
  return (
    <>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          rowGap: 44,
          margin: "42px 12px",
        }}
      >
        {apps.slice(0, 8).map((name, i) => (
          <div
            key={name}
            style={{
              ...center,
              position: "relative",
              transform:
                i === 7 ? "scale(" + enter(t) * pulse(t - 16) + ")" : "",
            }}
          >
            <Icon i={i} />
            <div
              style={{
                fontSize: 20,
                letterSpacing: -0.6,
                marginTop: 10,
                textShadow: "0 1px 5px #000",
              }}
            >
              {name}
            </div>
            {i === 7 && (
              <CircleCheck
                size={41}
                fill={greenIOS}
                style={{ position: "absolute", top: -10, right: 4 }}
              />
            )}
          </div>
        ))}
      </div>
      {layer(300, 742, "Suche", "", {
        fontSize: 22,
        background: "#ffffff29",
        padding: "7px 23px",
        borderRadius: 36,
      })}
      <div
        style={{
          ...row,
          position: "absolute",
          bottom: 49,
          left: 16,
          right: 16,
          borderRadius: 52,
          padding: 23,
          background: "#ffffff36",
          border: "1px solid #ffffff36",
          backdropFilter: "blur(25px)",
        }}
      >
        {[8, 9, 10, 11].map((i) => (
          <Icon key={i} i={i} />
        ))}
      </div>
    </>
  );
}
function ShareSheet({ t }: { t: number }) {
  const show = enter(t - 16);
  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#0006",
          opacity: show,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "16px 28px 75px",
          background: "#242426",
          borderRadius: 28,
          transform: "translateY(" + (1 - show) * 100 + "%)",
        }}
      >
        <div
          style={{
            width: 80,
            height: 7,
            borderRadius: 6,
            background: "#59595d",
            margin: "0 auto 30px",
          }}
        />
        <div style={row}>
          <Icon i={7} />
          <div style={{ flex: 1, marginLeft: 8 }}>
            <b>Urlaubs-Kasse</b>
            <div style={{ color: "#aaaab0", fontSize: 24 }}>
              App-Link teilen
            </div>
          </div>
          <X color={gray} />
        </div>
        <div style={{ ...row, margin: "34px 0" }}>
          {[11, 9, 6, 2].map((i) => (
            <div key={i} style={{ textAlign: "center", fontSize: 21 }}>
              <Icon i={i} />
              <div style={{ marginTop: 8 }}>{apps[i]}</div>
            </div>
          ))}
        </div>
        <div
          style={{
            ...card,
            background: "#37373a",
            transform: "scale(" + pulse(t - 74) + ")",
          }}
        >
          <div style={{ ...row, height: 91 }}>
            Link kopieren
            {t >= 84 ? <CircleCheck color={greenIOS} size={44} /> : <Copy />}
          </div>
          <div style={{ ...row, height: 91, borderTop: "1px solid #555" }}>
            Zum Home-Bildschirm
            <Plus />
          </div>
        </div>
      </div>
    </>
  );
}
function Device({ s, t }: Scene) {
  const home = s === 5 && t >= 155;
  const zoom = s === 2 ? p(t, 28) - p(t - 225, 36) : 0;
  return layer(
    540,
    s ? 514 : 630,
    <div
      style={{
        position: "absolute",
        inset: 10,
        borderRadius: 58,
        overflow: "hidden",
        background: home
          ? "radial-gradient(ellipse at 115% 95%,#101632 42%,#655b95 43%,transparent 66%),radial-gradient(ellipse at -20% 5%,#102647 42%,#367599 43%,#1d2242 75%)"
          : "#111215",
        fontFamily:
          '-apple-system, "SF Pro Display", Inter, system-ui, sans-serif',
        fontSize: 29,
        fontWeight: 500,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      <div
        style={{
          ...row,
          height: 79,
          padding: "0 37px 9px 49px",
          fontSize: 26,
          fontWeight: 700,
          marginBottom: 15,
        }}
      >
        9:41
        {layer(
          300,
          35,
          <div
            style={{
              position: "absolute",
              right: 13,
              top: 12,
              width: 17,
              height: 17,
              borderRadius: 20,
              background: "#10101e",
              boxShadow: "inset 2px 2px 6px #26263b",
            }}
          />,
          "",
          { width: 169, height: 42, background: "black", borderRadius: 40 },
        )}
        <div style={{ ...row, gap: 9 }}>
          <div style={{ display: "flex", alignItems: "end", gap: 3 }}>
            {[9, 14, 19, 24].map((h) => (
              <div
                key={h}
                style={{
                  height: h,
                  width: 6,
                  borderRadius: 2,
                  background: "white",
                }}
              />
            ))}
          </div>
          <Wifi size={30} strokeWidth={3} />
          <BatteryFull size={37} />
        </div>
      </div>
      {home ? (
        <Home t={t - 155} />
      ) : s === 1 || s === 2 ? (
        <Chat s={s} t={t} />
      ) : (
        <Ledger s={s} t={t} />
      )}
      {s === 5 && !home && <ShareSheet t={t} />}
      {layer(300, 962, null, "", {
        width: 205,
        height: 8,
        background: "white",
        borderRadius: 10,
      })}
    </div>,
    "scale(" +
      (s ? 1 + 0.13 * zoom : 0.79) +
      ") translateY(" +
      -52 * zoom +
      "px)",
    {
      width: 620,
      height: 1000,
      borderRadius: 68,
      background: "#2A2A2E",
      boxShadow:
        "inset 0 0 0 2px #a5a5aa,inset 0 0 0 5px #424248,inset 0 0 0 11px #030303,0 18px 48px #000b",
    },
  );
}
export function LiveVisualStage({
  frame: f,
  CardIcon,
}: {
  frame: number;
  CardIcon: IconRenderer;
}) {
  const s = starts.filter((a) => a <= f).length - 1,
    t = sceneTime(f, s);
  return (
    <div
      style={{
        position: "absolute",
        inset: "240px 0 600px",
        overflow: "hidden",
      }}
    >
      {!f &&
        layer(
          540,
          105,
          <>
            Eigene App bauen<div style={{ color: gold }}>in 30 Sekunden!</div>
          </>,
          "",
          {
            fontSize: 94,
            letterSpacing: -4,
            textAlign: "center",
            lineHeight: 1.1,
          },
        )}
      {s === 6 ? (
        <div style={{ position: "absolute", top: -240 }}>
          {layer(540, 292, mark(data.outroTitle), "", { fontSize: 59 })}
          <Cards CardIcon={CardIcon} hero={false} t={t} />
        </div>
      ) : (
        <>
          <Device s={s} t={t} />
          {layer(540, 1053, "Fiktives Beispiel", "", {
            background: "#120f09",
            borderRadius: 10,
            padding: "1px 12px",
            fontSize: 25,
            color: "#d2c4ac",
            textShadow: "0 1px 5px black",
          })}
        </>
      )}
    </div>
  );
}
