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
import { beat } from "../timing";
import {
  Star,
  Filter,
  Copy,
  ShieldCheck,
  CircleCheck,
  Search,
  MousePointer2,
  Menu,
  Ellipsis,
  Plus,
  ArrowUp,
  TriangleAlert,
  X,
  Check,
  ShoppingCart,
  SlidersHorizontal,
  BatteryFull,
  Wifi,
} from "lucide-react";
export function Logo({ i, size }: { i: number; size: number }) {
  if (i === 1)
    return (
      <Img
        src={staticFile("brands/openai.svg")}
        width={size}
        style={{ filter: "brightness(0) invert(1)" }}
      />
    );
  const Icon = [Star, Star, Filter, Copy, ShieldCheck, CircleCheck][i];
  return (
    <Icon
      size={size}
      color={gold}
      fill={i === 0 ? gold : "none"}
      strokeWidth={1.8}
    />
  );
}
const row: CSSProperties = { display: "flex", alignItems: "center", gap: 20 };
const panel: CSSProperties = {
  padding: "21px 34px",
  borderRadius: 28,
  border: "2px solid #e4e6e9",
  marginTop: 24,
  background: "white",
};
const stars = (size: number, n = 5) => (
  <div style={{ ...row, gap: 5 }}>
    {repeat(5, (i) => (
      <Star size={size} color="#ff9900" fill={i < n ? "#ff9900" : "white"} />
    ))}
  </div>
);
const bot = (
  <Img
    src={staticFile("brands/openai.svg")}
    width={56}
    style={{ filter: "brightness(0)" }}
  />
);
function header(shop: boolean) {
  return (
    <div
      style={{
        ...row,
        background: shop ? "#202e3e" : "white",
        color: shop ? "white" : "#171717",
        padding: "20px 36px",
        borderBottom: "2px solid #eee",
        fontSize: 42,
      }}
    >
      <Menu size={42} />
      {shop ? (
        <svg width="220" height="74" viewBox="0 0 220 74">
          <text
            y="47"
            fill="white"
            fontFamily="Arial"
            fontSize="58"
            letterSpacing="-3"
          >
            amazon
          </text>
          <path
            d="M22 54 Q90 86 165 54 M150 54 L169 51 L164 66"
            fill="none"
            stroke="#ffa400"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <>{bot} ChatGPT</>
      )}
      <div style={{ flex: 1 }} />
      {shop ? (
        <>
          <Search size={43} />
          <ShoppingCart size={46} />
        </>
      ) : (
        <Ellipsis size={44} />
      )}
    </div>
  );
}
function composer(value: string) {
  return (
    <div
      style={{
        ...row,
        ...panel,
        marginTop: 32,
        borderRadius: 65,
        padding: 22,
        boxShadow: "0 6px 26px #0001",
        fontSize: 33,
      }}
    >
      <Plus size={46} />
      <div style={{ flex: 1, color: value ? "#111" : "#777" }}>
        {value || "Frag ChatGPT"}
      </div>
      <ArrowUp
        size={44}
        style={{
          background: "#151515",
          color: "white",
          borderRadius: 50,
          padding: 10,
          boxSizing: "content-box",
        }}
      />
    </div>
  );
}
function pointer(x: number, y: number, t: number) {
  return (
    <>
      {layer(
        x,
        y,
        <div
          style={{
            width: 170,
            height: 170,
            borderRadius: "50%",
            border: "10px solid #ffb710",
            boxShadow: "0 0 26px #ffa800",
          }}
        />,
        `scale(${p(t, 22)})`,
        { opacity: 1 - p(t, 22) },
      )}
      {layer(
        x + 30,
        y + 39,
        <MousePointer2
          size={100}
          fill="#141414"
          color="white"
          strokeWidth={1.6}
        />,
        `scale(${1 - 0.17 * Math.sin(Math.PI * p(t, 10))})`,
        { filter: "drop-shadow(0 6px 5px #0005)" },
      )}
    </>
  );
}
const titles = [
  "Zu gut, um wahr zu sein?",
  "Bewertungen kopieren",
  "Doppelte Sätze",
  "Der eigentliche Trick",
  "Nach Sternen filtern",
  "Kritik ergänzen",
  "Lob oder Erfahrung?",
  "Was zählt für dich?",
];
export function LiveVisualStage({ frame: f }: { frame: number }) {
  const i = starts.filter((s) => s <= f).length - 1,
    t = f - starts[i],
    progress = t / (starts[i + 1] - starts[i]);
  const since = (r: number) => f - beat(i, r);
  const type = (s: string, delay = 0) =>
    s.slice(0, Math.max(0, Math.floor((t - delay) * 0.85)));
  const focus = p(t - 24, 32);
  const blur = { filter: `blur(${focus * 3}px)` };
  const shop = i === 0 || i === 1 || i === 4;
  const bubble: CSSProperties = {
    ...panel,
    background: "#f3f3f3",
    border: "none",
    margin: "0 0 36px auto",
    width: "fit-content",
    maxWidth: 720,
    fontWeight: 600,
  };
  let body: ReactNode;
  switch (i) {
    case 0:
      body = (
        <>
          <div style={blur}>Trinkflasche aus Edelstahl · 750 ml</div>
          <div style={{ fontSize: 54, margin: "25px 0" }}>
            Kundenrezensionen
          </div>
          <div style={row}>{stars(65)} 4,5 von 5</div>
          <div style={{ color: "#60666d", marginTop: 14, fontWeight: 600 }}>
            1.284 weltweite Bewertungen
          </div>
          <div style={{ ...panel, ...blur }}>
            {stars(36)}
            <div style={{ marginTop: 14 }}>Absolut perfekt!</div>
            <div style={{ fontWeight: 600 }}>Klare Kaufempfehlung.</div>
          </div>
          <div
            style={{
              ...row,
              ...panel,
              background: "#fff3d4",
              border: "3px solid #ffbc29",
              fontSize: 64,
              color: "#853808",
              justifyContent: "center",
              transform: `scale(${1 + 0.05 * focus})`,
            }}
          >
            <TriangleAlert size={70} />
            {Math.round(42 * enter(t - 20))} % Verdacht
          </div>
        </>
      );
      break;
    case 1: {
      const drag = p(since(0.28), beat(i, 0.75) - beat(i, 0.28));
      body = (
        <>
          <div style={{ fontSize: 44 }}>Kundenrezensionen</div>
          {[
            "Absolut perfekt!",
            "Klare Kaufempfehlung.",
            "Absolut perfekt!",
          ].map((s, j) => (
            <div
              key={j}
              style={{
                ...row,
                ...panel,
                padding: 22,
                background: t > 14 + j * 11 && drag < 1 ? "#ffedab" : "white",
              }}
            >
              {stars(30)}
              {s}
            </div>
          ))}
          <div style={{ ...row, marginTop: 50 }}>{bot} ChatGPT</div>
          {composer(
            drag === 1
              ? type("10 Bewertungen prüfen", beat(i, 0.75) - starts[i])
              : "",
          )}
          {drag > 0 &&
            drag < 1 &&
            layer(
              420,
              290 + drag * 450,
              <div style={{ ...panel, background: gold }}>10 Bewertungen</div>,
              "rotate(-6deg)",
            )}
          {pointer(
            560 - 160 * drag,
            320 + 440 * drag,
            drag === 1 ? since(0.75) : since(0.28),
          )}
        </>
      );
      break;
    }
    case 2:
    case 5: {
      const defect = i === 5;
      body = (
        <>
          <div style={bubble}>
            {type(
              defect
                ? "Auch die 3 Sterne prüfen"
                : "Prüfe diese 10 Bewertungen",
            )}
          </div>
          <div style={row}>
            {bot}
            {type(defect ? "Konkreter Mangel" : "Gleicher Wortlaut", 28)}
          </div>
          {(defect
            ? ["Deckel tropft im Rucksack"]
            : ["Absolut perfekt!", "Absolut perfekt!"]
          ).map((s, j) => (
            <div
              key={j}
              style={{ ...panel, opacity: p(t - 35 - j * 18), fontSize: 45 }}
            >
              <div style={{ fontSize: 27, color: "#63666a", marginBottom: 12 }}>
                {defect ? stars(34, 3) : "Bewertung " + (j ? 8 : 2)}
              </div>
              <span
                style={{
                  background: `linear-gradient(90deg,#ffe57b ${p(t - 46 - j * 15, 20) * 100}%,transparent 0)`,
                }}
              >
                {s}
              </span>
            </div>
          ))}
          {defect && (
            <div style={{ marginTop: 30 }}>
              {type("Hinweis auf eine undichte Flasche.", 72)}
            </div>
          )}
          {composer("")}
          {!defect &&
            layer(
              705,
              400 + 120 * Math.sin(t / 24),
              <Search
                size={175}
                strokeWidth={2.6}
                fill="#ffdd6038"
                color="#272729"
              />,
              "",
              { opacity: focus },
            )}
          {defect && pointer(730, 185, since(0.32))}
        </>
      );
      break;
    }
    case 4:
      body = (
        <>
          <div style={{ fontSize: 53 }}>Kundenrezensionen</div>
          <div style={{ ...row, margin: "18px 0" }}>{stars(50)} 4,5 von 5</div>
          <div style={{ fontWeight: 600, color: "#60666d", marginBottom: 30 }}>
            1.284 weltweite Bewertungen
          </div>
          {[72, 10, 14, 3, 1].map((v, j) => (
            <div
              key={j}
              style={{
                ...row,
                height: 106,
                padding: "0 24px",
                position: "relative",
                color: "#14647a",
                ...(j === 2
                  ? {
                      zIndex: 2,
                      background: "#fff6da",
                      border: "4px solid #ffb523",
                      borderRadius: 20,
                      transform: `scale(${1 + 0.065 * focus})`,
                      boxShadow: "0 8px 26px #0002",
                    }
                  : blur),
              }}
            >
              {5 - j} {j === 4 ? "Stern" : "Sterne"}
              <div
                style={{
                  flex: 1,
                  height: 43,
                  border: "2px solid #999",
                  borderRadius: 10,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: v * enter(t) + "%",
                    height: "100%",
                    background: "#ff9c00",
                  }}
                />
              </div>
              {v} %
              {j === 2 && (
                <div style={{ position: "absolute", inset: 0 }}>
                  {pointer(
                    560 + 120 * (1 - focus),
                    55 + 140 * (1 - focus),
                    since(0.63),
                  )}
                </div>
              )}
            </div>
          ))}
        </>
      );
      break;
    default:
      const poll = i === 7;
      body = (
        <>
          <div style={row}>
            {poll ? <SlidersHorizontal size={50} /> : bot}
            {type(poll ? "Deine Wahl" : "Bewertungen im Vergleich")}
          </div>
          {[0, 1].map((j) => {
            const selected = poll && j && since(0.56) >= 0;
            const Icon = j ? Check : X;
            const color = j ? "#08764a" : "#be3228";
            return (
              <div
                key={j}
                style={{
                  ...panel,
                  padding: "42px 32px",
                  marginTop: 38,
                  opacity: p(t - 10 - j * 24),
                  transform: `translateY(${35 * (1 - enter(t - 10 - j * 24))}px)`,
                  background: poll
                    ? selected
                      ? "#fff1c6"
                      : "white"
                    : j
                      ? "#eefbf5"
                      : "#fff2f0",
                  borderColor: selected ? "#ffb20e" : "#ddd",
                }}
              >
                <div
                  style={{
                    ...row,
                    fontSize: 46,
                    color: poll ? "#171717" : color,
                  }}
                >
                  {poll ? (
                    <>
                      {j + 1}: {j ? "Echte Kritik" : "5-Sterne-Schnitt"}
                    </>
                  ) : (
                    <>
                      <Icon
                        size={60}
                        color="white"
                        style={{
                          background: color,
                          padding: 9,
                          borderRadius: 50,
                        }}
                      />
                      {j ? "Echter Alltagstest" : "Werbe-Lob"}
                    </>
                  )}
                </div>
                <div style={{ fontWeight: 600, marginTop: 22 }}>
                  {poll
                    ? stars(50, j ? 3 : 5)
                    : type(
                        j
                          ? "„Deckel tropft im Rucksack“"
                          : "„Absolut perfekt!“",
                        20 + j * 25,
                      )}
                </div>
              </div>
            );
          })}
          {poll && pointer(670, 535 - 245 * (1 - p(t - 10, 38)), since(0.56))}
        </>
      );
  }
  return (
    <>
      {layer(
        540,
        249,
        <>
          <div
            style={{
              position: "absolute",
              height: 5,
              width: 840,
              background: "#70521d",
            }}
          />
          <div
            style={{
              position: "absolute",
              height: 5,
              width: 120 * Math.min(7, i + progress),
              background: gold,
            }}
          />
          {repeat(8, (j) =>
            layer(j * 120, 2, j + 1, "", {
              display: "grid",
              placeItems: "center",
              height: 64,
              width: 64,
              fontSize: 30,
              borderRadius: 40,
              border: "3px solid " + gold,
              color: j <= i ? ink : gold,
              background: j <= i ? gold : "#161106",
              boxShadow: i === j ? "0 0 36px #ffbd29" : "none",
            }),
          )}
        </>,
        "",
        { width: 840 },
      )}
      {layer(540, 365, titles[i], "", { fontSize: 67, letterSpacing: -2 })}
      {i === 3
        ? layer(
            540,
            914,
            <>
              <Filter
                size={276}
                fill={gold}
                color={gold}
                style={{ filter: "drop-shadow(0 0 65px #ffaf20aa)" }}
              />
              <div
                style={{
                  ...row,
                  background: metal,
                  color: ink,
                  fontSize: 94,
                  padding: "42px 74px",
                  borderRadius: 120,
                  marginTop: 65,
                  boxShadow: "0 0 100px #ffbd2966",
                }}
              >
                <Star size={96} fill={ink} />3 Sterne
              </div>
              {pointer(515, 475, since(0.6))}
            </>,
            `scale(${1 + 0.05 * progress + 0.08 * Math.sin(t / 12)})`,
          )
        : layer(
            540,
            939,
            <>
              {header(shop)}
              <div style={{ padding: "28px 40px" }}>{body}</div>
            </>,
            `scale(${1 + 0.05 * progress})`,
            {
              width: 912,
              background: "white",
              border: "6px solid " + gold,
              borderRadius: 48,
              overflow: "hidden",
              boxShadow: "0 26px 70px #0009,0 0 40px #ffcb5c28",
              textAlign: "left",
              fontSize: 37,
              lineHeight: 1.35,
              color: "#15191d",
              letterSpacing: -0.8,
            },
          )}
    </>
  );
}
