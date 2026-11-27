import index from "./index.json";

export const frames = index;
export const designIndex = "/design";

export const primaryShellFrames = new Set([
  "shorts", "top-charts", "library", "shorts-player", "artist",
  "artist-tracks", "explore", "artist-shorts", "recently-played",
  "categories", "categories-alt", "moods", "notifications", "profile",
  "security", "stream-quality", "trends", "premium", "popular-artists",
  "devices", "product", "invoices", "home", "album", "orders", "live",
  "store", "subscription",
  "artist-about", "playlist", "notification-settings", "fan-club",
  "header-notifications", "security-logs", "now-playing", "account-menu",
  "checkout", "cart", "now-playing-mobile-overlay", "now-playing-mobile-lyrics",
  "explore-mobile", "home-mobile", "shorts-mobile",
]);

export function usesPrimaryShell(slug: string) {
  return primaryShellFrames.has(slug);
}

export const currentPageDesigns: Record<string, string> = {
  "/": "home",
  "/home": "home",
  "/browse": "home",
  // Keep feature routes with distinct API-driven workflows on their native
  // pages. Only routes with a matching Figma screen are rewritten below.
  "/shorts/:uuid": "shorts-player",
  "/top-charts": "top-charts",
  "/auth/login": "login",
  "/auth/register": "register",
  "/auth/otp": "otp",
  "/auth/favorite-artist": "onboarding",
  "/store": "store",
  "/live": "live",
  "/cart": "cart",
  "/checkout": "checkout",
};

// These routes retain their original components and parameters inside the Milify shell.
export const integratedPageDesigns: Record<string, string> = {
  "/wallet": "profile",
  "/ads": "ads",
  "/ads/manage": "ads",
  "/artist-dashboard/:artistname": "artist",
  "/explore": "explore",
  "/shorts": "shorts",
  "/recently-played": "recently-played",
  "/browse/music": "categories",
  "/search/genre/:genrename": "categories",
  "/library": "library",
  "/library/playlist/:unique_id": "playlist",
  "/trending": "trends",
  "/notifications": "notifications",
  "/profile": "profile",
  "/settings": "account-menu",
  "/settings/edit-profile": "profile",
  "/settings/change-password": "security",
  "/artist/discography/:artistname": "artist",
  "/artist/discography/:artistname/songs": "artist-tracks",
  "/artist/:artistname": "artist",
  "/album/:artistname/:album_name": "album",
  "/track/:unique_id": "now-playing",
  "/popular-albums/:artist/:albums": "album",
  "/playlists": "library",
  "/liked-songs": "library",
  "/library/LikedSongs": "library",
  "/library/LikedSongs/AddLikeSongs": "library",
  "/search": "explore",
  "/freshtrack": "home",
  "/browse/trackpacks": "subscription",
  "/beats": "store",
  "/beats/:id": "store",
  "/purchases": "store",
  "/producers": "store",
  "/producers/:uuid": "store",
  "/artist/discography/:artistname/albums": "artist",
};

export function integratedFrame(pathname: string) {
  return Object.entries(integratedPageDesigns).find(([pattern]) => matchesRoute(pattern, pathname))?.[1];
}

function matchesRoute(pattern: string, pathname: string) {
  const parts = pattern.split("/");
  const segments = pathname.split("/");
  return parts.length === segments.length && parts.every(
    (part, index) => part.startsWith(":") ? Boolean(segments[index]) : part === segments[index],
  );
}

export function isDesignPath(pathname: string) {
  if (pathname === designIndex || pathname.startsWith(designIndex + "/")) return true;
  return Object.keys(currentPageDesigns).some(pattern => matchesRoute(pattern, pathname));
}

export function designHref(slug: string) {
  return `${designIndex}/${slug}`;
}


const liveFrameLinks: Record<string, string> = {
  home: "/",
  shorts: "/shorts",
  explore: "/explore",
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
};

export function frameHref(slug: string) {
  return liveFrameLinks[slug] ?? designHref(slug);
}
