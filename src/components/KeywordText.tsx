import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export function KeywordText({ text, age }: { text: string; age?: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = age ?? frame;
  const compact = age === undefined;
  const ease = (start: number, length: number) =>
    compact || local >= start + length
      ? 1
      : local <= start
        ? 0
        : spring({
            frame: local - start,
            fps,
            durationInFrames: length,
            config: { damping: 27, stiffness: 180, overshootClamping: true },
          });
  const rise = ease(0, 7),
    settle = ease(7, 5);
  const scale = 0.75 + 0.31 * rise - 0.06 * settle;
  const drift = compact ? 0 : 1.9 * Math.sin(local / 13) * settle;
  const sweep = interpolate(local % 90, [0, 42], [145, -45], {
    extrapolateRight: "clamp",
  });
  return (
    <>
      {text.split(/\*([^*]+)\*/g).map((part, i) =>
        i % 2 === 0 ? (
          part
        ) : (
          <span
            key={i}
            style={{
              display: "inline-block",
              whiteSpace: "nowrap",
              fontWeight: 800,
              position: "relative",
              padding: compact ? "2px 6px" : "0.04em 0.27em",
              borderRadius: ".38em",
              lineHeight: 1.16,
              color: "#FDE68A",
              textShadow: "0 0 18px rgba(251, 191, 36, 0.85)",
              border: "1.5px solid rgba(251, 191, 36, 0.85)",
              backgroundColor: "rgba(245, 158, 11, 0.16)",
              backgroundImage:
                "linear-gradient(112deg,transparent 39%,#fff5cc40 49%,transparent 59%)",
              backgroundSize: "260% 100%",
              backgroundRepeat: "no-repeat",
              backgroundPosition: sweep + "% 50%",
              boxShadow:
                "0 5px 0 rgba(180, 83, 9, 0.65), 0 10px 24px rgba(245, 158, 11, 0.45)",
              opacity: rise,
              transform:
                "perspective(500px) translateY(" +
                (drift + 8 * (1 - rise)) +
                "px) rotateX(" +
                30 * (1 - rise) +
                "deg) scale(" +
                scale +
                ")",
            }}
          >
            {part}
          </span>
        ),
      )}
    </>
  );
}
