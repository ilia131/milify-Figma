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
  "/explore": "explore",
  "/library": "library",
  "/trending": "trends",
  "/auth/login": "login",
  "/auth/register": "register",
  "/auth/favorite-artist": "onboarding",
  "/notifications": "notifications",
  "/profile": "profile",
  "/settings/edit-profile": "profile",
  "/settings/change-password": "security",
  "/artist/discography/:artistname/songs": "artist-tracks",
  "/artist/:artistname": "artist",
  "/album/:artistname/:album_name": "album",
  "/library/playlist/:unique_id": "playlist",
};

export function isDesignPath(pathname: string) {
  if (pathname === designIndex || pathname.startsWith(designIndex + "/")) return true;
  return Object.keys(currentPageDesigns).some((pattern) => {
    const parts = pattern.split("/");
    const segments = pathname.split("/");
    return parts.length === segments.length && parts.every(
      (part, index) => part.startsWith(":") ? Boolean(segments[index]) : part === segments[index],
    );
  });
}

export function designHref(slug: string) {
  return `${designIndex}/${slug}`;
}
