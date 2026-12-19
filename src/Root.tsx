import { Composition, getStaticFiles, staticFile } from "remotion";
import { OrbitReel, step } from "./OrbitReel";
import episode from "./data/episode.json";

export type AvatarProps = { asset: string; loopFrames: number };
async function avatar(): Promise<AvatarProps> {
  const files = getStaticFiles().map((f) => f.name);
  if (!files.includes("avatar-loop.mp4"))
    return {
      asset: files.includes("avatar.png") ? "avatar.png" : "",
      loopFrames: 1,
    };
  const seconds = await new Promise<number>((resolve, reject) => {
    const video = document.createElement("video");
    video.onloadedmetadata = () => resolve(video.duration);
    video.onerror = () => reject(new Error("avatar-loop.mp4 ist nicht lesbar"));
    video.preload = "metadata";
    video.src = staticFile("avatar-loop.mp4");
  });
  return {
    asset: "avatar-loop.mp4",
    loopFrames: Math.max(1, Math.round(seconds * 30)),
  };
}
export const Root = () => (
  <Composition
    id="OrbitReel"
    component={OrbitReel}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={episode.items.length * step}
    defaultProps={{ asset: "", loopFrames: 1 }}
    calculateMetadata={async () => ({ props: await avatar() })}
  />
);
