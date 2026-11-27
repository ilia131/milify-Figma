import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { notFound } from "next/navigation";
import { DesignLayer, type Layer } from "./DesignLayer";
import { DesignViewport } from "./DesignViewport";
import { frames, usesPrimaryShell } from "./routes";
import MilifyMainLayout from "@/features/layout/MilifyMainLayout";
import "./scene.css";

const mobileFrames: Record<string, string> = {
  explore: "explore-mobile",
  home: "home-mobile",
  shorts: "shorts-mobile",
};

async function loadFrame(slug: string) {
  const file = join(process.cwd(), "features", "figma", "frames", slug + ".json");
  return JSON.parse(await readFile(file, "utf8")) as Layer;
}

export default async function DesignPage({ slug }: { slug: string }) {
  const frame = frames.find((item) => item.slug === slug);
  if (!frame) notFound();
  const mobile = frames.find((item) => item.slug === mobileFrames[slug]);
  const [desktopLayer, mobileLayer] = await Promise.all([
    loadFrame(slug),
    mobile && loadFrame(mobile.slug),
  ]);
  const sharedShell = usesPrimaryShell(slug);
  const viewport = <DesignViewport sharedShell={sharedShell} width={frame.width} height={frame.height}
    mobileWidth={mobile?.width} mobileHeight={mobile?.height}
    mobile={mobileLayer && mobile && <DesignLayer layer={mobileLayer} frame={mobile.slug} hideSharedChrome={sharedShell} />}>
    <DesignLayer layer={desktopLayer} frame={slug} hideSharedChrome={sharedShell} />
  </DesignViewport>;
  return sharedShell ? <MilifyMainLayout>{viewport}</MilifyMainLayout> : viewport;
}
