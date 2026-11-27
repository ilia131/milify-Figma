"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import ArtistDetail from "@/app/artist/[artistname]/ArtistDetail";
import TrackDetail from "@/app/track/[unique_id]/TrackDetail";
import PlaylistDetail from "@/app/library/playlist/[unique_id]/PlaylistDetail";
import AlbumDetail from "@/app/album/[artistname]/[album_name]/AlbumDetail";

export default function EntityFrame({ slug }: { slug: string }) {
  const query = useSearchParams();
  const id = query.get("id")?.trim();
  const artist = query.get("artist")?.trim();
  const title = query.get("title")?.trim();

  if (slug === "playlist" && id) return <PlaylistDetail key={id} id={encodeURIComponent(id)} />;
  if (slug.startsWith("now-playing") && id) return <TrackDetail key={id} id={encodeURIComponent(id)} />;
  if (slug === "artist" && artist) return <ArtistDetail key={artist} name={artist} />;
  if (slug === "album" && artist && title) return <AlbumDetail key={JSON.stringify([artist, title])} artistName={encodeURIComponent(artist)} title={encodeURIComponent(title)} />;

  return <section dir="rtl" className="grid gap-4 p-6">
    <h1 className="text-xl font-bold">جزئیات موسیقی</h1>
    <p>برای دیدن جزئیات، یک مورد از کتابخانه یا کاوش انتخاب کنید.</p>
    <Link className="underline" href={slug === "playlist" ? "/library" : "/explore"}>انتخاب مورد</Link>
  </section>;
}
