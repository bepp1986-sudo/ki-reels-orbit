import { KeywordText } from "./components/KeywordText";
import { resolveBrandLogo } from "./components/brandLogo";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import { Img, staticFile } from "remotion";
import {
  Coins,
  Monitor,
  Clapperboard,
  SlidersHorizontal,
  InfinityIcon,
  Bookmark,
  Sparkles,
} from "lucide-react";
const gold = "#FBBF24";
const gray = "#9CA3AF";
const icons = new Map(
  Object.entries({
    Coins,
    Monitor,
    Clapperboard,
    SlidersHorizontal,
    InfinityIcon,
    Sparkles,
  }),
);
const pill = {
  display: "flex",
  alignItems: "center",
  gap: 14,
  border: "1.5px solid #f59e0b52",
  background: "rgba(245,158,11,.08)",
  borderRadius: 60,
  color: gold,
  padding: "10px 22px",
  fontWeight: 700,
};
const heading = {
  position: "absolute",
  top: 230,
  left: 70,
  width: 940,
  textWrap: "balance",
  fontSize: 86,
  lineHeight: 1.06,
  fontWeight: 800,
} as const;

function highlight(text: string, color = gold) {
  return text.split(/\*([^*]+)\*/g).map((part, i) =>
    i % 2 ? (
      <span key={i} style={{ color, whiteSpace: "nowrap" }}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}

type OverviewCard = {
  title: string;
  description: string;
  icon: string;
  brand?: string;
};
const stations: OverviewCard[] = [
  {
    title: "Claude",
    description: "Gratis-Regisseur",
    brand: "claude",
    icon: "Sparkles",
  },
  { title: "129 $ sparen", description: "Ohne Monats-Abo", icon: "Coins" },
  {
    title: "Alibaba KI",
    description: "Lokal am PC",
    brand: "alibabacloud",
    icon: "Monitor",
  },
  { title: "Wan 2.2", description: "Open Source", icon: "Clapperboard" },
  {
    title: "Regie-Pult",
    description: "Szene steuern",
    icon: "SlidersHorizontal",
  },
  { title: "Ohne Limit", description: "Keine Credits", icon: "InfinityIcon" },
];
function Overview({ outro, cards }: { outro: boolean; cards: OverviewCard[] }) {
  const count = cards.length;
  const columns = Math.min(2, count);
  const rows = Math.ceil(count / columns);
  const scale = Math.min(1, 450 / (rows * 156 - 18));
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: outro ? 743 : 878,
        width: columns * 480 - 20,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "18px 20px",
        transform: "translate(-50%,-50%) scale(" + scale + ")",
      }}
    >
      {cards.map((card, i) => {
        const Icon = icons.get(card.icon) ?? Sparkles;
        const logo = resolveBrandLogo(card.brand);
        return (
          <div
            key={i}
            style={{
              width: 460,
              height: 138,
              boxSizing: "border-box",
              position: "relative",
              display: "flex",
              alignItems: "center",
              padding: "0 22px",
              gap: 22,
              borderRadius: 24,
              border: "1.5px solid " + (outro ? "#F59E0B" : "#f59e0b65"),
              background:
                "radial-gradient(ellipse at 12% 10%,#f59e0b21,transparent 70%),#12100B",
              boxShadow: outro
                ? "0 0 24px #f59e0b33"
                : "inset 0 1px 0 #ffffff0a",
            }}
          >
            <span
              style={{
                position: "absolute",
                top: 14,
                right: 18,
                color: gold,
                fontSize: 17,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div
              style={{
                display: "grid",
                placeItems: "center",
                width: 76,
                flexShrink: 0,
                color: logo?.color ?? gold,
                filter: "drop-shadow(0 0 10px " + (logo?.color ?? gold) + "55)",
              }}
            >
              {logo ? (
                <svg
                  width={64}
                  height={64}
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-label={card.title}
                >
                  <path d={logo.path} />
                </svg>
              ) : (
                <Icon size={56} />
              )}
            </div>
            <div style={{ maxWidth: 308 }}>
              <div
                style={{
                  fontSize: Math.min(32, 395 / card.title.length),
                  marginBottom: 8,
                }}
              >
                {card.title}
              </div>
              <div
                style={{
                  fontSize: 21,
                  fontWeight: 600,
                  color: gray,
                  lineHeight: 1.55,
                  textWrap: "balance",
                }}
              >
                <KeywordText text={card.description} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function SaveButton({ ctaPop }: { ctaPop: number }) {
  return (
    <div
      style={{
        ...pill,
        position: "absolute",
        top: 1008,
        left: "50%",
        transform: `translateX(-50%) scale(${0.78 + 0.22 * ctaPop})`,
        width: 690,
        boxSizing: "border-box",
        justifyContent: "center",
        whiteSpace: "nowrap",
        letterSpacing: "-0.01em",
        padding: "22px 54px",
        background: "linear-gradient(135deg,#FBBF24 0%,#F59E0B 100%)",
        borderRadius: 999,
        color: "#090805",
        fontWeight: 800,
        boxShadow: "0 12px 32px rgba(245, 158, 11, 0.45)",
        fontSize: 36,
      }}
    >
      <Bookmark size={34} strokeWidth={2.5} />
      Speichern &amp; folgen
    </div>
  );
}
export function Presenter({
  accent = gold,
  compact = false,
}: {
  accent?: string;
  compact?: boolean;
}) {
  return (
    <div
      style={{
        position: "absolute",
        right: 30,
        bottom: 160,
        width: 535,
        height: 660,
        transformOrigin: "bottom right",
        transform: compact ? "scale(0.76)" : "scale(0.94)",
        background:
          "radial-gradient(ellipse closest-side, " +
          accent +
          "21, transparent)",
        maskImage: "linear-gradient(black 68%,transparent 100%)",
      }}
    >
      <Img
        src={staticFile("avatar.png")}
        style={{
          height: 660,
          width: "100%",
          objectFit: "cover",
          maskImage:
            "linear-gradient(90deg,transparent,black 22%,black 90%,transparent)",
        }}
      />
    </div>
  );
}
export function StoryCover({ outro }: { outro: boolean }) {
  return (
    <>
      <div style={heading}>
        {highlight(
          outro
            ? "Welchen *Film* drehst du?"
            : "KI-Videos mit *Wan 2.2* und *Claude*",
        )}
      </div>
      <Overview outro cards={stations} />
      <SaveButton ctaPop={1} />
    </>
  );
}
