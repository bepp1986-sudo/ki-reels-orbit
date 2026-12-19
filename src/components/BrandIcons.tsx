import {
  SiOpenai,
  SiClaude,
  SiAnthropic,
  SiGooglegemini,
  SiCanva,
  SiGoogle,
  SiPerplexity,
  SiGithubcopilot,
} from "react-icons/si";
import {
  MessagesSquare,
  Sun,
  Sparkles,
  Palette,
  Clapperboard,
  Orbit,
} from "lucide-react";

const brands = new Map(
  Object.entries({
    chatgpt: SiOpenai,
    openai: SiOpenai,
    claude: SiClaude,
    anthropic: SiAnthropic,
    gemini: SiGooglegemini,
    canva: SiCanva,
    veo: SiGoogle,
    google: SiGoogle,
    perplexity: SiPerplexity,
    githubcopilot: SiGithubcopilot,
  }),
);
const generic = new Map(
  Object.entries({
    MessagesSquare,
    Sun,
    Sparkles,
    Palette,
    Clapperboard,
    Orbit,
  }),
);
type Props = { label: string; icon: string; color: string; cover: number };
export function BrandIcon({ label, icon, color, cover }: Props) {
  const Brand =
    brands.get(icon.toLowerCase()) ?? brands.get(label.toLowerCase());
  const Generic = generic.get(icon) ?? Orbit;
  const size = 54 + 61 * cover;
  const style = {
    display: "block",
    filter:
      "drop-shadow(0 0 10px " +
      color +
      "99) drop-shadow(0 0 20px " +
      color +
      "44)",
  };
  return Brand ? (
    <Brand size={size} color={color} style={style} />
  ) : (
    <Generic size={size} color={color} style={style} strokeWidth={2.5} />
  );
}
