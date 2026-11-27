import LiveMusicFrames from "./LiveMusicFrames";
import CatalogFrame from "./CatalogFrame";
import EntityFrame from "./EntityFrame";
import { Suspense } from "react";
import ExploreCatalog from "@/features/explore/ExploreCatalog";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { notFound, redirect } from "next/navigation";
import { DesignLayer, type Layer } from "./DesignLayer";
import { DesignViewport } from "./DesignViewport";
import { frames, usesPrimaryShell } from "./routes";
import MilifyMainLayout from "@/features/layout/MilifyMainLayout";
import "./scene.css";

const functionalRoutes: Record<string, string> = {
  library: "/library",
  notifications: "/notifications",
  "header-notifications": "/notifications",
  profile: "/profile",
  security: "/settings/change-password",
  "account-menu": "/settings",
  trends: "/trending",
  "recently-played": "/recently-played",
  subscription: "/browse/trackpacks",
  premium: "/browse/trackpacks",
  shorts: "/shorts",
  "shorts-mobile": "/shorts",
};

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
  if (["home", "home-mobile", "top-charts", "moods", "artist-about", "artist-tracks", "artist-shorts", "shorts-player"].includes(slug)) {
    return <MilifyMainLayout><Suspense fallback={<p role="status">در حال بارگیری…</p>}><LiveMusicFrames slug={slug} /></Suspense></MilifyMainLayout>;
  }
  if (["categories", "categories-alt", "popular-artists"].includes(slug)) {
    return <MilifyMainLayout><CatalogFrame artists={slug === "popular-artists"} /></MilifyMainLayout>;
  }
  if (["artist", "album", "now-playing", "now-playing-mobile-overlay", "now-playing-mobile-lyrics", "playlist"].includes(slug)) {
    return <MilifyMainLayout><Suspense fallback={<p role="status">در حال بارگیری…</p>}><EntityFrame slug={slug} /></Suspense></MilifyMainLayout>;
  }
  if (functionalRoutes[slug]) redirect(functionalRoutes[slug]);
  if (slug === "explore" || slug === "explore-mobile") return <MilifyMainLayout><Suspense fallback={<p>در حال دریافت…</p>}><ExploreCatalog /></Suspense></MilifyMainLayout>;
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
