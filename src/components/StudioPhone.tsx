import type { CSSProperties, ReactNode } from "react";
import { Signal, Wifi, BatteryFull, Delete, Smile, Mic } from "lucide-react";
const flex: CSSProperties = { display: "flex", alignItems: "center", gap: 12 };
const row: CSSProperties = { ...flex, justifyContent: "space-between" };
function centered(top: number, style: CSSProperties, children?: ReactNode) {
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top,
        transform: "translate(-50%,-50%)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
export function IOSKeyboard({ activeKey }: { activeKey?: string }) {
  return (
    <div
      style={{
        padding: "17px 6px 45px",
        background: "#333437",
        borderRadius: "22px 22px 0 0",
        fontSize: 26,
      }}
    >
      {["QWERTZUIOP", "ASDFGHJKL", "⇧YXCVBNM⌫", "123|Leerzeichen|Return"].map(
        (r, i) => (
          <div
            key={i}
            style={{
              ...flex,
              gap: 6,
              margin: i === 1 ? "10px 24px" : "10px 0",
            }}
          >
            {(i === 3 ? r.split("|") : [...r]).map((k) => (
              <div
                key={k}
                style={{
                  flex: k === "Leerzeichen" ? 3 : 1,
                  textAlign: "center",
                  background:
                    k === activeKey
                      ? "#eee"
                      : i === 3 || "⇧⌫".includes(k)
                        ? "#525357"
                        : "#75767a",
                  color: k === activeKey ? "black" : "white",
                  borderRadius: 8,
                  lineHeight: "54px",
                  boxShadow: "0 2px #151515",
                  fontSize: i === 3 ? 20 : 26,
                }}
              >
                {k === "⌫" ? <Delete /> : k}
              </div>
            ))}
          </div>
        ),
      )}
      <div style={{ ...row, padding: "8px 26px 0" }}>
        <Smile size={32} />
        <Mic size={32} />
      </div>
    </div>
  );
}
export function StudioPhone({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        position: "relative",
        width: "max-content",
        borderRadius: 92,
        padding: 6,
        background:
          "linear-gradient(115deg,#fff,#867d73 7%,#474442 34%,#fdf6e6 52%,#73695d 73%,#ddd)",
        boxShadow: "0 0 0 2px #b4a898,0 0 65px #ffbd421a",
      }}
    >
      {[206, 320, 423, 354].map((top, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top,
            left: i === 3 ? "calc(100% - 3px)" : -6,
            width: 9,
            height: [53, 84, 84, 126][i],
            borderRadius: 5,
            background: "linear-gradient(#999,#433d37 8%,#ad9e8d 90%,#333)",
          }}
        />
      ))}
      <div
        style={{
          position: "relative",
          background: "#181818",
          color: "white",
          fontFamily: "Arial,sans-serif",
          fontSize: 28,
          fontWeight: 500,
          overflow: "hidden",
          borderRadius: 70,
          width: 520,
          height: 1034,
          border: "13px solid #050505",
        }}
      >
        <div
          style={{
            ...row,
            padding: "16px 34px 14px 52px",
            height: 42,
            fontWeight: 700,
            fontSize: 26,
            position: "relative",
            zIndex: 2,
          }}
        >
          9:41
          <div style={{ ...flex, gap: 6 }}>
            <Signal />
            <Wifi />
            <BatteryFull size={32} />
          </div>
          {centered(
            30,
            { width: 152, height: 42, borderRadius: 44, background: "black" },
            <div
              style={{
                marginLeft: 116,
                marginTop: 11,
                width: 18,
                height: 18,
                borderRadius: 18,
                background: "radial-gradient(#283149,#06070a 65%)",
              }}
            />,
          )}
        </div>
        {children}
        {centered(996, {
          width: 183,
          height: 7,
          borderRadius: 9,
          background: "white",
        })}
      </div>
    </div>
  );
}
