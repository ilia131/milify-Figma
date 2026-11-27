import index from "./index.json";

export const frames = index;
export const designIndex = "/design";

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
