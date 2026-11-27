"use client";

import { useParams } from "next/navigation";
import ApiPanel from "@/features/layout/ApiPanel";
import { useGetArtistDashboardQuery, useGetArtistFollowerChartQuery } from "@/redux/services/artistDashboardApi";

export default function ArtistDashboardPage() {
  const { artistname } = useParams<{ artistname: string }>();
  const dashboard = useGetArtistDashboardQuery(artistname);
  const chart = useGetArtistFollowerChartQuery(artistname);
  const data = dashboard.currentData;
  return <ApiPanel title={data?.artistname ?? "آمار هنرمند"} loading={dashboard.isFetching}
    error={dashboard.isError} retry={dashboard.refetch}>
    {data && <>
      <dl className="grid gap-4 sm:grid-cols-2">
        {Object.entries({
          "شنونده ماهانه": data.monthly_listeners, "دنبال‌کننده": data.followers,
          "کل پخش‌ها": data.total_streams, "ساعت شنیدن": data.watch_time_hours,
          "درآمد تخمینی بر اساس پخش": data.revenue,
        }).map(([label, value]) => <div key={label} className="rounded-xl bg-neutral-900 p-4">
          <dt>{label}</dt><dd>{value.toLocaleString("fa-IR")}</dd>
        </div>)}
      </dl>
      <h2>آهنگ‌های برتر</h2>
      {data.top_songs.length ? <ul>{data.top_songs.map(song =>
        <li key={song.id}>{song.title} · {song.play_count.toLocaleString("fa-IR")}</li>)}</ul> : <p>آهنگی ثبت نشده است.</p>}
    </>}
    <h2>دنبال‌کنندگان جدید به تفکیک روز</h2>
    {chart.isFetching ? <p role="status">در حال دریافت…</p> : chart.isError ?
      <button onClick={() => chart.refetch()}>تلاش دوباره برای دریافت آمار دنبال‌کنندگان</button> :
      chart.currentData?.length ? <ul>{chart.currentData.map(day =>
        <li key={day.date}><time dateTime={day.date}>{day.date}</time> · {day.followers.toLocaleString("fa-IR")}</li>)}</ul> :
      <p>داده‌ای ثبت نشده است.</p>}
  </ApiPanel>;
}
