import {
  Laptop,
  MousePointer2,
  Mic,
  Cpu,
  Server,
  ChartNoAxesCombined,
  Dna,
  Microscope,
  Aperture,
  Film,
  Volume2,
  CodeXml,
  ShieldCheck,
  Globe,
  BrainCircuit,
  Download,
  Scale,
  FileDiff,
  ListChecks,
  Radar,
  Video,
  Image,
  FileText,
  Lightbulb,
  Palette,
  Workflow,
  Mail,
  Clock,
  Check,
  Scan,
  Coins,
  MoveRight,
  Languages,
  Music,
  Stars,
  Plus,
  Minus,
  ArrowDown,
  Search,
  Camera,
  PenTool,
  Send,
  Settings,
  Database,
  Braces,
  Lock,
  Link,
  AudioLines,
  MousePointerClick,
  Eye,
  FlaskConical,
  Focus,
  Users,
  Boxes,
  Play,
  type LucideIcon,
} from "lucide-react";
import { Orbit, Layers, Medal } from "lucide-react";
import type { Motif } from "../data/motifs";
type Model = Motif;
const models: Record<Model, [LucideIcon, LucideIcon, LucideIcon, string]> = {
  "gold-medal": [Medal, Stars, Check, "pulse"],
  "glass-layers": [Layers, Plus, PenTool, "slide"],
  "multimodal-orbit": [Orbit, Eye, Image, "nodes"],
  "laptop-screen": [Laptop, Braces, MousePointerClick, "scan"],
  "cursor-click": [MousePointer2, Plus, Check, "pulse"],
  "voice-mic": [Mic, Music, AudioLines, "wave"],
  "api-chip": [Cpu, Braces, Link, "nodes"],
  "server-stacks": [Server, Database, Boxes, "scan"],
  "coins-chart": [ChartNoAxesCombined, Coins, Plus, "bars"],
  "dna-helix": [Dna, FlaskConical, Search, "helix"],
  "lab-microscope": [Microscope, Dna, FlaskConical, "pulse"],
  "video-lens": [Aperture, Focus, Play, "spin"],
  "film-strip": [Film, Play, Music, "slide"],
  "audio-speaker": [Volume2, Music, AudioLines, "wave"],
  "code-prism": [CodeXml, Braces, Settings, "nodes"],
  "shield-guard": [ShieldCheck, Lock, Check, "pulse"],
  "globe-languages": [Globe, Languages, Users, "spin"],
  "neural-network": [BrainCircuit, Cpu, Link, "nodes"],
  "download-box": [Download, Boxes, ArrowDown, "fall"],
  "scale-balance": [Scale, Minus, Plus, "balance"],
  "diff-scan": [FileDiff, Minus, Plus, "scan"],
  checklist: [ListChecks, Clock, Check, "fall"],
  "search-radar": [Radar, Search, Scan, "radar"],
  "camera-motion": [Video, Focus, MoveRight, "slide"],
  "photo-frame": [Image, Camera, Eye, "scan"],
  "document-page": [FileText, Search, Check, "fall"],
  "idea-bulb": [Lightbulb, Stars, Plus, "pulse"],
  "design-palette": [Palette, PenTool, Stars, "spin"],
  "workflow-nodes": [Workflow, Settings, Check, "nodes"],
  "mail-inbox": [Mail, Send, ArrowDown, "slide"],
};
const { sin, cos, PI } = Math;
const list = (n: number) => Array.from({ length: n }, (_, i) => i);
export function Hologram({ kind, t }: { kind: Model; t: number }) {
  const [Shape, A, B, effect] = models[kind];
  const colors = ["#62ecff", "#ae91ff", "#5fffc6", "#ffce60"];
  const k = Object.keys(models).indexOf(kind);
  const color = colors[k % 4],
    second = colors[(k + 1) % 4];
  const f = t / 15,
    angle = (2 * PI * t) / 90;
  const x = effect === "slide" ? 48 * sin(f) : 0;
  const y = effect === "fall" ? 30 * sin(f * 2) : 12 * cos(f);
  const turn =
    effect === "spin"
      ? t * 0.65
      : effect === "balance"
        ? 14 * sin(f)
        : 4 * sin(f);
  const scale = effect === "pulse" ? 1 + 0.08 * sin(f * 2) : 1;
  return (
    <div
      style={{
        position: "absolute",
        left: 485,
        top: 295,
        transform: "scale(.52)",
        width: 600,
        height: 600,
        perspective: 1250,
      }}
    >
      <svg
        width="800"
        height="800"
        viewBox="-400 -400 800 800"
        style={{
          position: "absolute",
          left: -100,
          top: -100,
          overflow: "visible",
        }}
      >
        <defs>
          <radialGradient id={`aura-${kind}`}>
            <stop stopColor={color} stopOpacity=".33" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle r="375" fill={`url(#aura-${kind})`} />
        {effect === "radar" && (
          <path
            d="M0 0L260 0A260 260 0 0 0 184 -184Z"
            fill={color}
            opacity=".35"
            transform={`rotate(${4 * t})`}
          />
        )}
        {list(36).map((i) => {
          const a = (i * PI) / 18 + angle * 0.4,
            r = 260 * sin(i * 3 + f);
          const bar = ["bars", "wave", "helix"].includes(effect);
          const h = (effect === "helix" ? 110 : 62) * sin(i * 0.46 + f * 2);
          return bar ? (
            <line
              key={i}
              x1={i * 17 - 300}
              x2={i * 17 - 300}
              y1={-h}
              y2={h}
              stroke={i % 2 ? color : second}
              opacity=".55"
              strokeWidth="7"
              strokeLinecap="round"
            />
          ) : effect !== "nodes" ? null : (
            <g key={i}>
              {effect === "nodes" && (
                <line
                  x1={r * cos(a)}
                  y1={r * sin(a)}
                  x2={r * cos(a + 1.4)}
                  y2={r * sin(a + 1.4)}
                  stroke={second}
                  opacity=".4"
                />
              )}
              <circle
                cx={r * cos(a)}
                cy={r * sin(a)}
                r={4 + 3 * sin(i + f)}
                fill={i % 2 ? second : color}
              />
            </g>
          );
        })}
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformStyle: "preserve-3d",
          transform: `translate(${x}px,${y}px) rotateX(${-9 + 8 * sin(f)}deg) rotateY(${24 * cos(f + k)}deg) rotateZ(${turn}deg) scale(${scale})`,
        }}
      >
        {list(15).map((i) => (
          <Shape
            key={i}
            size={370}
            strokeWidth={1.7}
            color={
              i === 14
                ? "#fff5cd"
                : i === 13
                  ? "#ffcd57"
                  : i === 0
                    ? color
                    : "#844514"
            }
            style={{
              overflow: "visible",
              position: "absolute",
              left: 115,
              top: 115,
              transform: `translateZ(${i * 2.5}px)`,
              filter:
                i === 0
                  ? `drop-shadow(0 0 22px ${color})`
                  : i === 14
                    ? "drop-shadow(0 0 7px #ffae21)"
                    : "none",
            }}
          />
        ))}
      </div>
      {effect === "scan" && (
        <div
          style={{
            position: "absolute",
            left: 95,
            width: 410,
            height: 4,
            top: 300 + 160 * sin(f),
            background: "white",
            boxShadow: `0 0 16px 6px ${color}`,
          }}
        />
      )}
      {[A, B].map((Icon, i) => {
        const a = 0.44 * sin(f + k) + i * PI;
        const c = i ? second : color;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 238 + 327 * cos(a),
              top: 238 + 304 * sin(a),
              width: 124,
              height: 124,
              borderRadius: 34,
              display: "grid",
              placeItems: "center",
              color: c,
              background: "linear-gradient(145deg,#465263,#101420 44%,#191823)",
              border: "3px solid " + c,
              boxShadow: `inset 0 2px 6px #fff6,0 8px 0 #694217,0 0 32px ${c}66`,
              transform: `rotateY(${25 * sin(f + i)}deg) rotateX(10deg)`,
            }}
          >
            <Icon
              size={74}
              style={{ overflow: "visible", filter: "drop-shadow(0 0 6px currentColor)" }}
            />
          </div>
        );
      })}
    </div>
  );
}
