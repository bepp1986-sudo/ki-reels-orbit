import { AbsoluteFill } from "remotion";
const { sin, PI } = Math;
const ramp = (x: number) => {
  const u = Math.max(0, Math.min(1, x));
  return u * u * (3 - 2 * u);
};
export const clickFrame = 150;
const actions = [
  ["Foto prüfen", "Verdeckt"],
  ["Verriegeln", "Verriegelt"],
  ["Team auswählen", "Team bestätigt"],
  ["Rechte prüfen", "Rechte geprüft"],
  ["Ablauf testen", "Test bestanden"],
  ["Vergleichen", "Vergleich fertig"],
];

export function InteractionCamera({
  t,
  start,
  children,
}: {
  t: number;
  start: number;
  children: React.ReactNode;
}) {
  const travel = Math.max(0, Math.min(1, (t - start) / (269 - start)));
  return (
    <AbsoluteFill
      style={{
        transformStyle: "preserve-3d",
        transform: `perspective(1600px) scale(${1 + 0.12 * travel}) rotateY(${-5 + 10 * travel}deg)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
}

export function TapAction({ i, t }: { i: number; t: number }) {
  const age = t - clickFrame;
  const done = age >= 0;
  const approach = 1 - ramp((age + 48) / 48);
  const ripple = ramp(age / 21);
  const color = done ? "#56fac0" : "#ffcf65";
  const width = i === 0 ? 264 : 378;
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width,
        height: 68,
        transform: `translate(-50%,-50%) translate3d(0,${i === 0 ? 254 : 334}px,${i === 0 ? 32 : 100}px) scale(${1 - 0.06 * Math.exp(-((age / 3) ** 2))})`,
        display: "grid",
        placeItems: "center",
        fontSize: 29,
        borderRadius: 34,
        background: done
          ? "linear-gradient(#164d40,#07241f)"
          : "linear-gradient(#ffe49c,#eda632)",
        color: done ? color : "#241606",
        border: "2px solid " + color,
        boxShadow: `0 5px 0 #513712,0 0 ${done ? 32 : 14}px ${color}66`,
      }}
    >
      {actions[i][Number(done)]}
      {done ? " ✓" : ""}
      <div
        style={{
          position: "absolute",
          right: 20,
          bottom: 9,
          width: 32,
          height: 32,
          opacity: ramp((age + 48) / 9) * (1 - ramp(age / 10)),
          transform: `translate(${approach * 136}px,${approach * 84 - 50 * sin(PI * approach)}px) scale(${1 - 0.4 * ramp((age + 4) / 4)})`,
          borderRadius: "50%",
          border: "4px solid white",
          background: "#ffbd36aa",
          boxShadow:
            "0 2px 3px #714000,0 0 16px 5px #ffbd36,inset 0 0 8px white",
        }}
      />
      {done && age < 21 && (
        <div
          style={{
            position: "absolute",
            right: 12,
            bottom: 1,
            width: 48,
            height: 48,
            borderRadius: "50%",
            border: "3px solid #fff4bf",
            opacity: 1 - ripple,
            transform: `scale(${1 + 3 * ripple})`,
            background: `rgba(255,215,100,${1 - ramp(age / 6)})`,
            boxShadow: "0 0 22px 6px #ffc543,inset 0 0 12px #fff",
          }}
        />
      )}
    </div>
  );
}
