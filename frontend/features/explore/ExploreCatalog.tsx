"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useGetAllGenreQuery } from "@/redux/services/genreApiSlice";
import { useGetSearchQuery } from "@/redux/services/searchFilterApislice";
import { useAppDispatch } from "@/redux/hook";
import { setQueue, type Song } from "@/redux/features/playerSlice";
import type { Artist } from "@/redux/services/artistApislice";

export default function ExploreCatalog() {
  const query = useSearchParams().get("q") || "";
  const [genre, setGenre] = useState("");
  const genres = useGetAllGenreQuery();
  const results = useGetSearchQuery({ q: query, genre });
  const songs: Song[] = results.currentData?.songs.results ?? [];
  const artists: Artist[] = results.currentData?.artists.results ?? [];
  const dispatch = useAppDispatch();
  return <section dir="rtl" className="grid gap-6 p-4 text-white md:p-8">
    <h1 className="text-3xl font-bold">کاوش موسیقی</h1>
    <label>ژانر موسیقی <select className="rounded-lg bg-neutral-800 p-2" value={genre} onChange={e => setGenre(e.target.value)}>
      <option value="">همه ژانرها</option>
      {genres.data?.map(item => <option key={item.id}>{item.name}</option>)}
    </select></label>
    {genres.isError && <button onClick={() => genres.refetch()}>بارگیری دوباره ژانرها</button>}
    {results.isFetching ? <p role="status">در حال دریافت نتایج…</p> : results.isError ?
      <button onClick={() => results.refetch()}>دریافت نتایج ناموفق بود. تلاش دوباره</button> : <>
      <h2>{query ? "آهنگ‌های یافت‌شده" : "آهنگ‌های محبوب"}</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{songs.map((song,index) =>
        <button className="rounded-xl bg-neutral-900 p-4 text-start" key={song.unique_id} onClick={() => dispatch(setQueue({songs,startIndex:index}))}>{song.title}</button>)}</div>
      {!songs.length && <p>آهنگی یافت نشد.</p>}
      <h2>هنرمندان</h2>
      <div className="flex flex-wrap gap-4">{artists.map(artist =>
        <Link key={artist.uuid} href={'/artist/'+encodeURIComponent(artist.artistname)}>{artist.artistname}</Link>)}</div>
      {!artists.length && <p>هنرمندی یافت نشد.</p>}
    </>}
  </section>;
}
