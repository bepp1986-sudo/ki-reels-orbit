import "@fontsource/playfair-display/800.css";
import type { CSSProperties, ReactNode } from "react";
// Speech onsets at 30 fps. The last boundary opens the outro.
export const starts = [39, 311, 505, 586, 630, 866, 963, 1097, 1316];
export const outroStart = starts[8];
// Compress the original choreography to fit shorter spoken phrases.
const speed = [1, 1, 1.15, 3.8, 1, 1.45, 1.95, 1];
export const eventFrame = (scene: number, beat: number) =>
  starts[scene] + Math.round(beat / speed[scene]);
import episode from "../data/episode";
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
function icon(symbol: string, size: number) {
  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: "Noto Color Emoji",
        fontSize: size,
        lineHeight: 1,
        filter: "drop-shadow(0 10px 9px #0004)",
      }}
    >
      {symbol}
    </span>
  );
}
export function Logo({ i, size }: { i: number; size: number }) {
  return icon(["🥩", "🍽️", "🥕", "🍨", "🥤", "🧺"][i], size);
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
      {repeat(2, (i) =>
        layer(
          i ? 993 : 87,
          125 + i * 22,
          <>
            <div
              style={{
                position: "absolute",
                height: 200,
                width: 2,
                background: gold,
                bottom: "100%",
                left: "50%",
              }}
            />
            ❄
          </>,
          "rotate(" + 9 * Math.sin(f / 20 + i) + "deg)",
          {
            borderRadius: "50%",
            width: 86,
            height: 86,
            fontSize: 54,
            color: "#fff0bc",
            border: "2px solid #ecc265",
            background:
              "radial-gradient(circle at 30% 20%,#ffb476,#b11c20 42%,#520705)",
            transformOrigin: "50% -150px",
          },
        ),
      )}
      {f < starts[0] &&
        layer(
          922,
          1440,
          <>
            <div style={{ fontSize: 85, lineHeight: 1 }}>E</div>EDEKA
          </>,
          "",
          {
            color: "#153c88",
            fontSize: 21,
            background: "#ffde00",
            border: "5px solid #153c88",
            padding: "0 9px 5px",
            borderRadius: 9,
          },
        )}
      {layer(330, 1835, "Unabhängiger Einkaufstipp", "", {
        fontSize: 26,
        letterSpacing: 2,
        color: "#d4bd90",
      })}
    </>
  );
}
const paper: CSSProperties = {
  background: "#fff6dd",
  color: ink,
  borderRadius: 24,
  boxShadow: "0 22px 40px #0008",
  padding: 32,
  fontSize: 44,
};
const tag: CSSProperties = {
  background: metal,
  color: ink,
  fontSize: 42,
  borderRadius: 18,
  padding: "16px 38px",
  boxShadow: "0 8px #966017",
};
function savings(t: number) {
  return (
    <>
      {repeat(14, (i) =>
        layer(
          (i * 271 + 55 + i * 63) % 1050,
          (t * 10 + i * 283) % 1560,
          icon("🪙", 65 + (i % 3) * 20),
          "rotate(" + (t * 3 + i * 73) + "deg)",
        ),
      )}
      {layer(
        275,
        590,
        <>
          <div style={{ background: "#a52220", color: "white", padding: 14 }}>
            Dezember
          </div>
          <div style={{ fontSize: 29, padding: 18 }}>Weihnachtswoche</div>
          <div style={{ fontSize: 35, paddingBottom: 24 }}>
            21 22 23 <b style={{ color: "#c02020" }}>24</b> 25 26 27
          </div>
        </>,
        "rotate(-8deg)",
        { ...paper, padding: 0, overflow: "hidden" },
      )}
      {layer(
        735,
        835,
        <>
          <div>KASSENBON</div>
          <hr />
          {repeat(5, (i) => (
            <div
              style={{
                height: 13,
                width: 320 - (i % 3) * 57,
                background: "#d3be99",
                margin: "40px 0",
              }}
            />
          ))}
          <div
            style={{
              height: 74,
              background:
                "repeating-linear-gradient(90deg,#302615 0 5px,transparent 5px 9px,#302615 9px 11px,transparent 11px 18px)",
            }}
          />
        </>,
        "rotate(9deg)",
        paper,
      )}
      {layer(
        745,
        805,
        "SPAREN",
        "rotate(-13deg) scale(" + (1 + 2 * (1 - p(t - 40, 10))) + ")",
        {
          ...tag,
          opacity: p(t - 40, 4),
          fontSize: 70,
          border: "10px double #855211",
        },
      )}
      {layer(
        372 - 900 * (1 - enter(t)),
        1080,
        <>
          {["🥖", "🥦", "🍎"].map((a, i) => (
            <span key={a}>
              {layer(
                190 + i * 118,
                142 + 15 * Math.sin(t / 6 + i),
                icon(a, 165),
              )}
            </span>
          ))}
          {layer(300, 300, icon("🛒", 570))}
        </>,
        "rotate(" + (-5 + 3 * Math.sin(t / 14)) + "deg)",
        { width: 600, height: 600 },
      )}
    </>
  );
}
function meat(t: number) {
  return (
    <>
      {layer(
        540,
        950,
        repeat(3, (i) =>
          layer(
            175 + i * 291,
            210,
            icon(["🥩", "🍗", "🍖"][i], 230),
            "translateY(" + -700 * (1 - enter(t - i * 10)) + "px)",
            {
              background: "linear-gradient(#fff6e3,#bfb291)",
              padding: "44px 15px",
              borderRadius: 35,
              border: "6px solid white",
            },
          ),
        ),
        "",
        {
          ...box,
          width: 930,
          height: 480,
          background: "linear-gradient(170deg,#7e4033,#321817 80%,#946635 80%)",
        },
      )}
      {layer(540, 1120, "✦   Fleischtheke   ✦", "", tag)}
      {layer(
        540,
        586,
        <>
          ★ ★ ★<br />
          Eigene
          <br />
          Metzgerei
        </>,
        "rotate(" +
          6 * Math.sin(t / 22) +
          "deg) scale(" +
          enter(t - 36) * pulse(t - 54) +
          ")",
        {
          ...tag,
          borderRadius: "50%",
          border: "14px double #80520c",
          width: 410,
          height: 410,
          paddingTop: 60,
          fontSize: 52,
        },
      )}
    </>
  );
}
function plate(t: number) {
  return (
    <>
      {layer(540, 895, "", "rotate(9deg)", {
        width: 1000,
        height: 755,
        background:
          "repeating-linear-gradient(90deg,#75191a 0 57px,#852323 57px 114px)",
        border: "6px double #dfad63",
      })}
      {layer(540, 893, icon("🍽️", 900))}
      {repeat(9, (i) => {
        const group = Math.floor(i / 3),
          j = i % 3,
          dt = t - 2 - group * 20;
        return layer(
          [395, 635, 510][group] + (j - 1) * 80,
          [825, 822, 1030][group] + (j % 2) * 87 - 1200 * (1 - enter(dt)),
          group === 1 ? (
            <div
              style={{
                width: 78,
                height: 161,
                borderRadius: 48,
                background:
                  "radial-gradient(#9d4908 1px,transparent 3px) 0 0/10px 11px,linear-gradient(90deg,#ad5109,#ffce62,#c36908)",
                boxShadow: "0 9px 14px #53240077",
              }}
            />
          ) : (
            icon(group ? "🥦" : "🥔", 153)
          ),
          "rotate(" + (j * 19 - 20) + "deg) scale(" + pulse(dt - 21) + ")",
        );
      })}
      {layer(540, 1320, "Kartoffeln  ·  Kroketten  ·  Gemüse", "", {
        ...tag,
        fontSize: 36,
      })}
    </>
  );
}
function basket(t: number) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        transform:
          "scale(" +
          (0.88 + 0.21 * p(t, 165)) +
          ") translateX(" +
          52 * Math.sin(t / 34) +
          "px)",
      }}
    >
      {layer(540, 1020, icon("🧺", 772))}
      {repeat(5, (i) =>
        layer(
          300 + i * 120,
          870 - (i % 2) * 140 - 1250 * (1 - enter(t - 6 - i * 20)),
          icon(["🥕", "🥬", "🍅", "🥦", "🌽"][i], 230),
          "rotate(" + 15 * Math.sin(i + t / 18) + "deg)",
        ),
      )}
      {layer(540, 1090, "●  Frische Zutaten", "rotate(-6deg)", tag)}
      {repeat(28, (i) =>
        layer(
          540 + 420 * Math.cos(i * 13 + t / 50),
          915 + 420 * Math.sin(i * 13 + t / 50),
          "✦",
          "",
          { color: gold, fontSize: 18 + (i % 4) * 11 },
        ),
      )}
    </div>
  );
}
function dessert(t: number) {
  return (
    <>
      {repeat(34, (i) =>
        layer(
          (i * 317) % 1080,
          350 + ((i * 537 + t * 2) % 1090),
          i % 3 ? "❄" : "✦",
          "rotate(" + (i + t) + "deg)",
          { fontSize: 25 + (i % 5) * 11, color: i % 3 ? "#fff9" : "#ffd85d" },
        ),
      )}
      {layer(540, 1250, "", "", { height: 230, width: 68, background: metal })}
      {layer(540, 1360, "", "", {
        height: 52,
        width: 390,
        borderRadius: "50%",
        background: metal,
      })}
      {repeat(3, (i) =>
        layer(
          [379, 690, 540][i],
          [966, 950, 696][i] - 1200 * (1 - enter(t - 2 - 20 * i)),
          repeat(45, (j) =>
            layer(
              175 + Math.cos(j * 7) * Math.sqrt(j) * 23,
              175 + Math.sin(j * 7) * Math.sqrt(j) * 23,
              "",
              "rotate(" + j * 49 + "deg)",
              {
                width: 26,
                height: 10,
                borderRadius: 6,
                background: ["#fff5b9", "#732719", "#dc3649"][j % 3],
              },
            ),
          ),
          "scale(" + pulse(t - 26 - 20 * i) + ")",
          {
            width: 350,
            height: 350,
            borderRadius: "50%",
            background:
              "radial-gradient(circle at 34% 22%,white," +
              ["#ff91ac,#ab2949", "#ffdf98,#c68337", "#aa633f,#4a190c"][i] +
              ")",
            boxShadow: "0 20px 34px #370c0988,inset -12px -18px 24px #39150055",
          },
        ),
      )}
      {layer(580, 510 - 900 * (1 - enter(t - 62)), icon("🍒", 189))}
      {layer(540, 1134, "✦", "", {
        width: 770,
        height: 222,
        borderRadius: "30px 30px 400px 400px",
        background: "linear-gradient(110deg,#751420,#e64238,#771020)",
        border: "10px solid #ffc45b",
        fontSize: 122,
        color: gold,
      })}
    </>
  );
}
function drinks(t: number) {
  return repeat(2, (k) =>
    layer(
      540 + (k ? 1 : -1) * 1200 * (1 - enter(t - k * 14)),
      755 + k * 492,
      <>
        {repeat(3, (j) =>
          layer(
            152 + 211 * j,
            55,
            <div
              style={{
                width: 138,
                height: 310,
                background: k
                  ? "linear-gradient(90deg,#be4b07,#ffca46,#a13a06)"
                  : "linear-gradient(90deg,#358dc0,#caefff,#164995)",
                clipPath:
                  "polygon(30% 0,70% 0,70% 25%,100% 42%,100% 100%,0 100%,0 42%,30% 25%)",
                borderTop: "23px solid #ef4633",
                paddingTop: 116,
              }}
            >
              {icon(k ? "🍊" : "💧", 76)}
            </div>,
            "rotate(0deg) scale(" +
              enter(t - 21 - (j + k * 3) * 12) *
                pulse(t - 38 - (j + k * 3) * 12) +
              ")",
          ),
        )}
        {layer(360, 215, k ? "Orangensaft" : "Mineralwasser", "", {
          ...box,
          width: 720,
          padding: 55,
          fontSize: 51,
          background: k ? "#174d3e" : "#154884",
          borderTop: "26px solid #ffc858",
        })}
      </>,
      "rotate(" + (k ? 4 : -4) + "deg)",
      { width: 720, height: 340 },
    ),
  );
}
function phone(t: number) {
  const page = enter(t - 78) + enter(t - 168);
  return (
    <>
      {layer(
        520,
        922,
        <>
          <div
            style={{
              margin: "12px auto 25px",
              background: "black",
              width: 155,
              height: 32,
              borderRadius: 44,
            }}
          />
          <div
            style={{
              background: "#12498b",
              color: "white",
              padding: 24,
              fontSize: 38,
            }}
          >
            EDEKA Komp · Mehrhoog
          </div>
          <div style={{ padding: 25, fontSize: 50 }}>Wochenprospekt</div>
          <div
            style={{
              transform: "translateX(" + -100 * page + "%)",
              display: "flex",
              opacity: enter(t - 24),
            }}
          >
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ flex: "0 0 100%" }}>
                {[0, 1].map((j) => (
                  <div
                    key={j}
                    style={{
                      margin: "12px 30px",
                      padding: 25,
                      background: "#fff",
                      borderRadius: 28,
                      fontSize: 36,
                    }}
                  >
                    <Logo i={2 * i + j} size={135} />
                    <div style={{ marginTop: 20 }}>
                      {episode.cards[2 * i + j].title}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 26, marginTop: 24 }}>
            Illustration · {Math.round(page) + 1} / 3
          </div>
        </>,
        "rotate(-5deg) scale(" + enter(t) + ")",
        {
          ...paper,
          padding: 0,
          width: 610,
          height: 982,
          overflow: "hidden",
          border: "22px solid #26252a",
          borderRadius: 78,
          outline: "5px solid #bfb9ab",
        },
      )}
      {layer(
        807 - 343 * Math.sin(Math.PI * p((t - 64) % 90, 55)),
        1110 + 35 * Math.cos(t / 13),
        icon("👆", 252),
        "rotate(-28deg) scale(" + enter(t - 14) + ")",
      )}
    </>
  );
}
function location(t: number) {
  return (
    <>
      {layer(540, 916, "", "", { width: 48, height: 725, background: metal })}
      {layer(540, 603, "Mehrhoog", "scale(" + enter(t) * pulse(t - 19) + ")", {
        ...tag,
        fontSize: 121,
        border: "14px solid black",
        outline: "8px solid #ffc629",
        background: "#ffc629",
        padding: "35px 70px",
      })}
      {layer(
        540,
        1050,
        <>
          Bahnhofstraße 47
          <br />
          46499 Hamminkeln
          <hr />
          Montag bis Samstag
          <br />
          7–20 Uhr
        </>,
        "scale(" + enter(t - 22) + ")",
        { ...paper, width: 820, lineHeight: 1.55, fontSize: 50 },
      )}
      {layer(
        540,
        1370,
        "Feiertagsöffnungszeiten beachten.",
        "scale(" + enter(t - 43) + ")",
        { ...tag, fontSize: 37 },
      )}
    </>
  );
}
const scenes = [savings, meat, plate, basket, dessert, drinks, phone, location];
const titles = [
  "Clever sparen",
  "Eigene Metzgerei",
  "Festliche Beilagen",
  "Frisches Gemüse",
  "Süßer Abschluss",
  "Getränke",
  "Prospekt prüfen",
  "Dein Markt",
];
export function LiveVisualStage({ frame }: { frame: number }) {
  const index = starts.findIndex((start) => start > frame) - 1;
  const t = (frame - starts[index]) * speed[index];
  const left = starts[index + 1] - frame;
  const wipe = index === 3 ? 10 : 14;
  return (
    <>
      {layer(540, 277, titles[index], "", {
        fontFamily: "Playfair Display",
        color: "#ffe1a1",
        fontSize: 89,
      })}
      {scenes[index](t)}
      {index === 0 &&
        frame >= 187 &&
        layer(
          540,
          1330,
          "Wochenprospekt prüfen",
          "scale(" + enter(frame - 187) + ")",
          tag,
        )}
      {index < 7 && left <= wipe && (
        <div
          style={{
            position: "absolute",
            inset: -420,
            background:
              "radial-gradient(#5fbdff 22%,transparent 24%) 0 0/40px 40px,#0852b8",
            transform:
              "rotate(-16deg) translateX(" + (0.5 - left / wipe) * 272 + "%)",
          }}
        />
      )}
    </>
  );
}
