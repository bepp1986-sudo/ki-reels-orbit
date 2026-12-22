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
import { starts } from "../timing";
import {
  MailWarning,
  Search,
  Ellipsis,
  Calendar,
  Bell,
  CircleCheck,
  MousePointer2,
  MailOpen,
  Clock,
  Copy,
  Send,
  Check,
  ChevronDown,
  Mail,
  Grid3X3,
  Settings,
  X,
  Plus,
  Mic,
  ArrowUp,
  PencilLine,
  Inbox,
  PanelLeft,
  ThumbsUp,
  ThumbsDown,
  Share2,
} from "lucide-react";
export function Logo({ i, size }: { i: number; size: number }) {
  const Icon = [MailWarning, Search, Ellipsis, Calendar, Bell, CircleCheck][i];
  return <Icon color={gold} size={size} />;
}
const row: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 26,
  textAlign: "left",
};
const tile: CSSProperties = {
  ...row,
  background: "#ffffff0c",
  border: "2px solid #ffffff20",
  borderRadius: 26,
  padding: 28,
};
const titles = [
  "Keine Antwort",
  "Microsoft Copilot",
  "Offene Mails",
  "Die drei Punkte",
  "Prompt planen",
  "Jeden Freitag",
  "Liste im Postfach",
  "Wie viele Mails?",
];
const prompt =
  "Liste unbeantwortete Mails der letzten 7 Tage auf und markiere sie gelb.";
const copilot = <Img src={staticFile("brands/copilot.svg")} width={70} />;
export function LiveVisualStage({ frame }: { frame: number }) {
  const i = starts.filter((x) => frame >= x).length - 1;
  const t = (180 * (frame - starts[i])) / (starts[i + 1] - starts[i]);
  const appear = (delay: number) => ({
    opacity: enter(t - delay),
    transform: "translateY(" + (1 - enter(t - delay)) * 55 + "px)",
  });
  const pointer = (x: number, y: number, at: number) =>
    layer(
      x + 140 * (1 - p(t - at + 45, 45)),
      y + 210 * (1 - p(t - at + 45, 45)),
      <MousePointer2 size={100} fill="white" color="#20190e" />,
      "scale(" + (1 - 0.2 * Math.sin(Math.PI * p(t - at + 6, 12))) + ")",
      { opacity: enter(t - at + 55) },
    );
  const chosen = t >= 100;
  const body =
    i < 7 ? (
      <AppWindow scene={i} t={t} />
    ) : (
      <>
        <MailOpen size={136} color={gold} />
        {["1: Unter 5", "2: Über 10"].map((label, j) => (
          <div
            key={label}
            style={{
              ...tile,
              ...appear(j * 18),
              marginTop: 36,
              padding: 50,
              fontSize: 58,
              background: chosen && !j ? metal : "#ffffff0b",
              color: chosen && !j ? ink : "white",
              transform:
                chosen && !j
                  ? "scale(" + pulse(t - 93) + ")"
                  : appear(j * 18).transform,
            }}
          >
            {label}
            {chosen && !j ? (
              <Check size={70} style={{ marginLeft: "auto" }} />
            ) : null}
          </div>
        ))}
        {pointer(690, 310, 100)}
      </>
    );
  return (
    <>
      {layer(540, 276, "0" + (i + 1) + "   /   08", "", {
        fontSize: 34,
        letterSpacing: 8,
        color: gold,
      })}
      {layer(540, 390, titles[i], "", { fontSize: 82 })}
      {layer(
        540,
        930,
        body,
        "scale(" + (i === 1 ? 0.76 + 0.24 * enter(t) : 1) + ")",
        {
          ...box,
          border: "3px solid " + gold,
          width: 920,
          boxSizing: "border-box",
          padding: i === 7 ? 48 : 0,
          fontSize: 44,
          background: "linear-gradient(140deg,#382c16,#14120e 70%)",
          overflow: "hidden",
        },
      )}
      {layer(
        540,
        1420,
        <div style={{ ...row, gap: 12 }}>
          {titles.map((title, j) => (
            <div
              key={title}
              style={{
                width: 98,
                height: 9,
                borderRadius: 8,
                background: "#49402a",
              }}
            >
              <div
                style={{
                  height: "100%",
                  background: gold,
                  borderRadius: 8,
                  width: (j < i ? 100 : j === i ? t / 1.8 : 0) + "%",
                }}
              />
            </div>
          ))}
        </div>,
      )}
    </>
  );
}
const flex: CSSProperties = { display: "flex", alignItems: "center", gap: 20 };
const line = "2px solid #e6e8ed",
  blue = "#0f6cbd";
const shadow = "0 12px 42px #20345a38,0 2px 6px #0001";
const mark = (size: number) => (
  <Img src={staticFile("brands/copilot.svg")} width={size} />
);
function Click({ x, y, t }: { x: number; y: number; t: number }) {
  const r = p(t, 26),
    travel = 1 - enter(t + 24);
  return (
    <div
      style={{
        position: "absolute",
        left: x + travel * 115,
        top: y + travel * 126,
        opacity: enter(t + 34) * (1 - p(t - 22)),
        pointerEvents: "none",
      }}
    >
      {layer(0, 0, null, "", {
        width: r * 190,
        height: r * 190,
        borderRadius: "50%",
        border: "9px solid #ffb000",
        background: "#ffcc4355",
        opacity: t >= 0 ? 1 - r : 0,
      })}
      <MousePointer2
        size={78}
        color="white"
        fill="#17191d"
        strokeWidth={1.4}
        style={{
          transform:
            "translate(-14px,-14px) scale(" +
            (1 - 0.2 * Math.sin(Math.PI * p(t + 5, 10))) +
            ")",
          filter: "drop-shadow(0 3px 4px #0005)",
        }}
      />
    </div>
  );
}
function AppWindow({ scene: s, t }: { scene: number; t: number }) {
  const outlook = s === 0 || s === 6;
  const focus = s === 3 ? (1 - Math.cos(Math.PI * p(t - 10, 85))) / 2 : 0;
  const scheduled = t >= 85,
    notify = t >= 144;
  const reveal = (delay: number) => ({
    opacity: enter(t - delay),
    transform: "translateY(" + 30 * (1 - enter(t - delay)) + "px)",
  });
  const list = ["Lena Weber", "Jonas Klein", "Mia Fischer"].map((name, j) => (
    <div
      key={name}
      style={{
        ...flex,
        ...reveal(s === 2 ? 122 + j * 9 : s === 0 ? j * 9 : -30),
        borderBottom: line,
        height: 119,
        background:
          s >= 2 && s <= 4 && (s !== 2 || t >= 164) ? "#fff4b7" : "white",
        padding: "0 26px",
      }}
    >
      <span
        style={{
          width: 69,
          height: 69,
          borderRadius: 50,
          background: ["#fce1c3", "#d7ecff", "#e5daf9"][j],
          display: "grid",
          placeItems: "center",
          fontSize: 27,
        }}
      >
        {["LW", "JK", "MF"][j]}
      </span>
      <div style={{ flex: 1 }}>
        <b>{name}</b>
        <div style={{ color: "#565961", fontSize: 28, marginTop: 5 }}>
          {
            [
              "Angebot für das neue Quartal",
              "Termin für die Präsentation",
              "Freigabe der Unterlagen",
            ][j]
          }
        </div>
      </div>
      <div style={{ fontSize: 24, color: "#616161", textAlign: "right" }}>
        {["Mo", "Di", "Mi"][j]} · {["08:42", "13:25", "10:18"][j]}
        <div
          style={{
            ...flex,
            gap: 9,
            marginTop: 7,
            color: "#b32b24",
            justifyContent: "flex-end",
          }}
        >
          <span
            style={{
              width: 15,
              height: 15,
              borderRadius: 9,
              background: "#d13438",
            }}
          />
          Offen
        </div>
      </div>
    </div>
  ));
  const input = (
    <div
      style={{
        padding: 28,
        borderRadius: 32,
        background: "white",
        border: "2px solid #c6cbd8",
        boxShadow: shadow,
        height: 178,
      }}
    >
      <div style={{ ...flex, color: "#696969" }}>
        <span
          style={{
            width: 3,
            height: 42,
            background: blue,
            opacity: t % 30 < 17 ? 1 : 0,
          }}
        />
        Nachricht an Copilot
      </div>
      <div style={{ ...flex, marginTop: 42 }}>
        <Plus size={40} />
        <span style={{ flex: 1 }} />
        <Mic size={36} />
        <ArrowUp
          size={40}
          style={{ padding: 10, borderRadius: 50, background: "#eee" }}
        />
      </div>
    </div>
  );
  return (
    <div
      style={{
        position: "relative",
        height: 810,
        background: "white",
        fontFamily: '"Segoe UI",Arial,sans-serif',
        fontSize: 33,
        color: "#242424",
        fontWeight: 400,
        textAlign: "left",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          filter: focus ? "blur(" + focus * 7 + "px)" : "none",
          transform: "scale(" + (1 + 0.06 * focus) + ")",
          transformOrigin: "92% 38%",
          height: "100%",
          background: outlook
            ? "white"
            : "linear-gradient(155deg,#eff5ff,white 52%,#f4f0ff)",
        }}
      >
        <div
          style={{
            ...flex,
            height: 94,
            padding: "0 32px",
            background: outlook ? blue : "#ffffffd9",
            color: outlook ? "white" : "#252525",
            borderBottom: line,
          }}
        >
          {outlook ? (
            <>
              <Grid3X3 size={39} />
              <b>Outlook</b>
              <div
                style={{
                  ...flex,
                  flex: 1,
                  margin: "0 26px",
                  padding: "11px 22px",
                  borderRadius: 10,
                  background: "#e7f2fc",
                  color: "#385676",
                  fontSize: 27,
                }}
              >
                <Search size={30} />
                Suchen
              </div>
              <Settings size={35} />
              <span
                style={{
                  fontSize: 24,
                  border: "2px solid white",
                  padding: 10,
                  borderRadius: 40,
                }}
              >
                JD
              </span>
            </>
          ) : (
            <>
              <PanelLeft size={35} />
              {mark(50)}
              <b>Microsoft 365 Copilot</b>
              <span style={{ flex: 1 }} />
              <PencilLine size={35} />
              <Ellipsis size={42} />
            </>
          )}
        </div>
        {outlook ? (
          <div style={{ display: "flex" }}>
            <div
              style={{
                ...flex,
                flexDirection: "column",
                width: 92,
                height: 720,
                background: "#f1f3f6",
                paddingTop: 30,
                gap: 38,
                color: "#5a6572",
              }}
            >
              <Mail size={43} color={blue} />
              <Calendar size={40} />
              <Check size={42} />
              {mark(42)}
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  ...flex,
                  padding: "0 28px",
                  height: 104,
                  borderBottom: line,
                }}
              >
                {s === 0 ? (
                  <Send color={blue} size={38} />
                ) : (
                  <Inbox color={blue} size={38} />
                )}
                <b style={{ fontSize: 39, flex: 1 }}>
                  {s === 0 ? "Gesendete Elemente" : "Posteingang"}
                </b>
                <span style={{ ...flex, fontSize: 26 }}>
                  Filter <ChevronDown />
                </span>
              </div>
              {s === 0 ? (
                <>
                  <div
                    style={{
                      ...flex,
                      background: "#fff5ed",
                      height: 148,
                      padding: "0 30px",
                      color: "#a63217",
                    }}
                  >
                    <MailWarning size={56} />
                    <b style={{ fontSize: 69 }}>
                      {Math.round(32 * p(t, 48))} %
                    </b>{" "}
                    ohne Antwort
                  </div>
                  {list}
                </>
              ) : (
                <>
                  <div
                    style={{
                      ...flex,
                      padding: 28,
                      background: "#eff9ef",
                      color: "#107c41",
                    }}
                  >
                    <CircleCheck size={45} />
                    <b>Geplanter Prompt aktiv</b>
                  </div>
                  <div
                    style={{
                      ...reveal(42),
                      background: "#e8f3ff",
                      borderLeft: "9px solid " + blue,
                      padding: 32,
                    }}
                  >
                    <div style={flex}>
                      {copilot}
                      <b style={{ flex: 1, color: blue }}>Microsoft Copilot</b>
                      09:00
                    </div>
                    <h3 style={{ margin: "28px 0 15px" }}>
                      Deine Nachhak-Liste
                    </h3>
                    3 Mails warten auf eine Antwort.
                  </div>
                  <div style={{ padding: 30, fontSize: 27, color: "#555" }}>
                    Gestern
                  </div>
                  {list[0]}
                </>
              )}
            </div>
          </div>
        ) : s === 1 ? (
          <div style={{ padding: "95px 52px", textAlign: "center" }}>
            {mark(146)}
            <div
              style={{ fontSize: 49, fontWeight: 600, margin: "24px 0 75px" }}
            >
              Wie kann ich helfen?
            </div>
            <div style={{ textAlign: "left" }}>{input}</div>
          </div>
        ) : s === 5 ? (
          <div
            style={{
              margin: "30px 42px",
              padding: "30px 42px",
              background: "white",
              boxShadow: shadow,
              borderRadius: 26,
            }}
          >
            <div style={flex}>
              <b style={{ flex: 1, fontSize: 43 }}>Prompt planen</b>
              <X size={35} />
            </div>
            <div
              style={{
                margin: "24px 0",
                padding: 20,
                background: "#f5f5f5",
                borderRadius: 14,
                fontSize: 29,
              }}
            >
              {prompt}
            </div>
            <b style={{ fontSize: 28 }}>Wöchentlich wiederholen</b>
            <div
              style={{ ...flex, position: "relative", margin: "14px 0 34px" }}
            >
              <Click x={590} y={45} t={t - 85} />
              {[
                scheduled ? "Freitag" : "Wochentag",
                scheduled ? "09:00" : "– – : – –",
              ].map((v, j) => (
                <div
                  key={j}
                  style={{
                    ...flex,
                    flex: 1,
                    border: "2px solid #aaa",
                    borderBottom: scheduled
                      ? "5px solid " + blue
                      : "5px solid #aaa",
                    borderRadius: 10,
                    padding: 20,
                  }}
                >
                  {j ? <Clock size={34} /> : <Calendar size={34} />}
                  <span style={{ flex: 1 }}>{v}</span>
                  <ChevronDown />
                </div>
              ))}
            </div>
            <div style={{ ...flex, borderTop: line, paddingTop: 30 }}>
              <Mail size={38} />
              <span style={{ flex: 1 }}>E-Mail erhalten</span>
              <div
                style={{
                  width: 94,
                  position: "relative",
                  padding: 6,
                  borderRadius: 45,
                  background: notify ? "#107c41" : "#888",
                }}
              >
                <Click x={52} y={25} t={t - 144} />
                <div
                  style={{
                    width: 40,
                    height: 40,
                    background: "white",
                    borderRadius: 50,
                    marginLeft: 54 * p(t - 144, 10),
                  }}
                />
              </div>
            </div>
            <div
              style={{
                ...flex,
                marginTop: 42,
                justifyContent: "flex-end",
                fontSize: 29,
              }}
            >
              Abbrechen{" "}
              <b
                style={{
                  padding: "16px 27px",
                  background: blue,
                  color: "white",
                  borderRadius: 10,
                }}
              >
                Speichern
              </b>
            </div>
          </div>
        ) : (
          <>
            <div
              style={{
                margin: "28px 36px 18px 125px",
                background: "#e4edfc",
                padding: 24,
                borderRadius: "28px 28px 6px 28px",
                height: 84,
                fontSize: 31,
                lineHeight: 1.26,
              }}
            >
              {prompt.slice(
                0,
                s === 2 ? Math.floor(prompt.length * p(t - 22, 96)) : undefined,
              )}
              {s === 2 && t < 118 ? "|" : ""}
            </div>
            <div style={{ margin: "0 34px", ...reveal(s === 2 ? 112 : -30) }}>
              <div style={{ ...flex, height: 70 }}>
                {mark(56)}
                <b style={{ flex: 1 }}>Copilot</b>
                <Copy size={33} />
                <ThumbsUp size={32} />
                <ThumbsDown size={32} />
                <Ellipsis size={58} />
              </div>
              <div style={{ margin: "16px 0 4px" }}>
                Diese <b>3 Mails</b> sind noch offen.
              </div>
              {list}
            </div>
          </>
        )}
      </div>
      {s === 3 && (
        <>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "#0c1538",
              opacity: focus * 0.45,
            }}
          />
          {layer(
            850 - focus * 393,
            308 + focus * 97,
            <Ellipsis size={62} />,
            "scale(" + (1 + focus * 3.1) + ")",
            {
              background: "#fff",
              display: "flex",
              padding: 10,
              borderRadius: 20,
              boxShadow: "0 0 0 3px " + gold + ",0 0 36px #ffc443",
            },
          )}
          <Click x={475} y={432} t={t - 192} />
        </>
      )}
      {s === 4 && t < 87 && <Click x={843} y={310} t={t - 68} />}
      {s === 4 && (
        <>
          <div
            style={{
              ...reveal(68),
              position: "absolute",
              right: 44,
              top: 339,
              width: 615,
              padding: 12,
              background: "white",
              borderRadius: 20,
              boxShadow: shadow,
              border: line,
            }}
          >
            {[Copy, Calendar, Share2].map((Icon, j) => (
              <div
                key={j}
                style={{
                  ...flex,
                  height: 108,
                  padding: "0 25px",
                  background: j === 1 && t > 108 ? "#e1effe" : "white",
                  borderRadius: 12,
                  fontWeight: j === 1 ? 600 : 400,
                }}
              >
                <Icon size={38} color={j === 1 ? blue : "#333"} />
                {["Kopieren", "Diesen Prompt planen", "Teilen"][j]}
              </div>
            ))}
          </div>
          <Click x={722} y={519} t={t - 146} />
        </>
      )}
    </div>
  );
}
