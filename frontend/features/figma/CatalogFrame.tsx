"use client";

import Link from "next/link";
import ApiPanel from "@/features/layout/ApiPanel";
import { useGetBigCardArtistsQuery } from "@/redux/services/artistApislice";
import { useGetAllGenreQuery } from "@/redux/services/genreApiSlice";

export default function CatalogFrame({ artists }: { artists: boolean }) {
  const popular = useGetBigCardArtistsQuery(undefined, { skip: !artists });
  const genres = useGetAllGenreQuery(undefined, { skip: artists });
  const request = artists ? popular : genres;
  const entries = artists ? popular.data?.map(item => ({
    id: item.id,
    name: item.artistname,
    href: "/design/artist?" + new URLSearchParams({ artist: item.artistname }),
  })) : genres.data?.map(item => ({
    id: item.id,
    name: item.name,
    href: "/search/genre/" + encodeURIComponent(item.name),
  }));

  return <ApiPanel title={artists ? "هنرمندان محبوب" : "ژانرهای موسیقی"} loading={request.isLoading}
    error={request.isError} retry={request.refetch}>
    {entries?.length ? <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{entries.map(item =>
      <li key={item.id}><Link className="block break-words rounded-xl bg-neutral-900 p-4 hover:bg-neutral-800" href={item.href}>{item.name}</Link></li>
    )}</ul> : <p>موردی برای نمایش وجود ندارد.</p>}
  </ApiPanel>;
}
