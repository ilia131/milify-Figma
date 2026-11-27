"use client";

import AlbumHero from "@/entities/albums/ui/album-hero";
import AlbumsRows from "@/entities/albums/ui/album-rows";

import { useGetAlbumDetailQuery } from "@/redux/services/artistApislice";
import { useParams } from "next/navigation";

export default function AlbumDetail({ artistName, title }: { artistName?: string; title?: string } = {}) {
  const params = useParams();

  const artist = artistName ?? (params.artistname as string);
  const albums = title ?? (params.album_name as string);

  const {
    data: detailPA,
    isLoading,
    isError,
    refetch,
  } = useGetAlbumDetailQuery(
    {
      artist,
      albums,
    },
    {
      skip: !artist || !albums,
    }
  );

  if (isLoading) return <p role="status">در حال دریافت آلبوم…</p>;
  if (isError) return <button type="button" onClick={() => refetch()}>دریافت دوبارهٔ آلبوم</button>;
  if (!detailPA) return <p>آلبومی برای نمایش وجود ندارد.</p>;

  return (
    <div className="grid pb-50 overflow-hidden">
      <AlbumHero image={detailPA.cover ?? "p.svg"} />

      <AlbumsRows songs={detailPA.tracks ?? []} />
    </div>
  );
}
