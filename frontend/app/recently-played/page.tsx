"use client";

import AlbumsRows from "@/entities/albums/ui/album-rows";
import { useGetRecentlyPlayedQuery } from "@/redux/services/songApiSlice";

export default function RecentlyPlayedPage() {
  const { data, isLoading, isError, refetch } = useGetRecentlyPlayedQuery(0);
  const songs = data?.map(record => record.song) ?? [];

  return <section dir="rtl" className="grid gap-4 p-4 md:p-8">
    <h1 className="text-2xl font-bold">پخش‌شده‌های اخیر</h1>
    {isLoading ? <p role="status">در حال دریافت تاریخچه…</p> :
      isError ? <button type="button" onClick={() => refetch()}>تلاش دوباره برای دریافت تاریخچه</button> :
      songs.length ? <AlbumsRows songs={songs} /> : <p>هنوز آهنگی در تاریخچهٔ پخش شما ثبت نشده است.</p>}
  </section>;
}
