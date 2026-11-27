"use client";

import Link from "next/link";
import { useRouter, useSearchParams, useParams } from "next/navigation";
import ApiPanel from "@/features/layout/ApiPanel";
import AlbumsRows from "@/entities/albums/ui/album-rows";
import ReelsViewer from "@/features/explore/ui/reels-viewer";
import { useArtistDetailQuery, useGetFreshTrackQuery, useGetShortVideoDetailQuery, useGetTredingTrackQuery } from "@/redux/services/artistApislice";
import { useArtistSongPagesInfiniteQuery } from "@/redux/services/artistContentApiSlice";
import { useGetCategoryRecommendationsQuery } from "@/redux/services/songApiSlice";

function TrackList({ fresh }: { fresh: boolean }) {
  const latest = useGetFreshTrackQuery(undefined, { skip: !fresh });
  const trending = useGetTredingTrackQuery(undefined, { skip: fresh });
  const result = fresh ? latest : trending;
  return <ApiPanel title={fresh ? "تازه‌های موسیقی" : "آهنگ‌های ترند"} loading={result.isLoading} error={result.isError} retry={result.refetch}>
    {result.data?.length ? <AlbumsRows songs={result.data} /> : <p>آهنگی برای نمایش وجود ندارد.</p>}
  </ApiPanel>;
}

function Moods() {
  const categories = useGetCategoryRecommendationsQuery();
  const groups = Object.values(categories.data ?? {}).filter(group => group.songs.length);
  return <ApiPanel title="حال‌وهوای موسیقی" loading={categories.isLoading} error={categories.isError} retry={categories.refetch}>
    {!groups.length && <p>پیشنهادی برای نمایش وجود ندارد.</p>}
    {groups.map(group => <section key={group.category} className="rounded-xl bg-neutral-900 p-4">
      <h2 className="mb-3 text-lg font-bold">{group.category}</h2>
      <ul className="grid gap-3 sm:grid-cols-2">{group.songs.map(song => <li key={song.unique_id}>
        <Link className="block rounded bg-neutral-800 p-3" href={"/track/" + encodeURIComponent(song.unique_id)}>{song.title ?? "آهنگ بدون عنوان"}</Link>
      </li>)}</ul>
    </section>)}
  </ApiPanel>;
}

function ArtistContent({ slug, artist }: { slug: string; artist: string }) {
  const tracks = useArtistSongPagesInfiniteQuery(artist, { skip: slug !== "artist-tracks" });
  const profile = useArtistDetailQuery(encodeURIComponent(artist), { skip: slug === "artist-tracks" });
  const songs = tracks.currentData?.pages.flatMap(page => page.results) ?? [];
  if (slug === "artist-tracks") return <ApiPanel title={`آهنگ‌های ${artist}`} loading={tracks.isLoading} error={tracks.isError && !songs.length} retry={tracks.refetch}>
    {songs.length ? <AlbumsRows songs={songs} /> : <p>آهنگی ثبت نشده است.</p>}
    {tracks.hasNextPage && <button disabled={tracks.isFetchingNextPage} onClick={() => void tracks.fetchNextPage()}>
      {tracks.isFetchingNextPage ? "در حال دریافت…" : tracks.isError ? "تلاش دوباره" : "آهنگ‌های بیشتر"}
    </button>}
  </ApiPanel>;
  const shorts = profile.currentData?.shorts ?? [];
  return <ApiPanel title={artist} loading={profile.isLoading} error={profile.isError} retry={profile.refetch}>
    {slug === "artist-about" ? <p className="whitespace-pre-wrap break-words">{profile.currentData?.bio || "زندگی‌نامه‌ای ثبت نشده است."}</p> :
      shorts.length ? <ul className="grid gap-3 sm:grid-cols-2">{shorts.map(short => <li key={short.uuid}>
        <Link className="block rounded-xl bg-neutral-900 p-4" href={"/shorts/" + encodeURIComponent(short.uuid)}>{short.caption || "تماشای ویدئو"}</Link>
      </li>)}</ul> : <p>ویدئویی منتشر نشده است.</p>}
  </ApiPanel>;
}

function ShortsPlayer({ id }: { id: string }) {
  const result = useGetShortVideoDetailQuery(encodeURIComponent(id));
  const router = useRouter();
  return <ApiPanel title="ویدئوهای کوتاه" loading={result.isLoading} error={result.isError} retry={result.refetch}>
    {result.currentData ? <ReelsViewer key={id} videos={[result.currentData]} startIndex={0} onClose={() => router.push("/shorts")} /> :
      <p>ویدئو برای نمایش موجود نیست.</p>}
  </ApiPanel>;
}

export default function LiveMusicFrames({ slug }: { slug: string }) {
  const query = useSearchParams();
  const params = useParams<{ uuid?: string }>();
  const artist = query.get("artist")?.trim();
  const id = query.get("id")?.trim() || params?.uuid;
  if (slug === "home" || slug === "home-mobile") return <TrackList fresh />;
  if (slug === "top-charts") return <TrackList fresh={false} />;
  if (slug === "moods") return <Moods />;
  if (slug === "shorts-player" && id) return <ShortsPlayer id={id} />;
  if (slug.startsWith("artist-") && artist) return <ArtistContent key={artist} slug={slug} artist={artist} />;
  return <section dir="rtl" className="p-6"><p>ابتدا یک مورد را انتخاب کنید.</p>
    <Link className="underline" href={slug === "shorts-player" ? "/shorts" : "/design/popular-artists"}>انتخاب مورد</Link>
  </section>;
}
