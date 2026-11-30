"use client";

import Link from "next/link";
import ApiPanel from "@/features/layout/ApiPanel";
import { useAppSelector } from "@/redux/hook";
import { useGetMyArtistSubscriptionsQuery } from "@/redux/services/subscriptionApiSlice";

export default function FanClubPage() {
  const { isAuthenticated, initialLoadFinished } = useAppSelector(state => state.auth);
  const request = useGetMyArtistSubscriptionsQuery(undefined, { skip: !isAuthenticated, refetchOnMountOrArgChange: true });
  return <ApiPanel title="باشگاه هواداران" loading={!initialLoadFinished || request.isLoading} error={request.isError} retry={request.refetch}>
    {!isAuthenticated ? <Link href="/auth/login" className="underline">ورود برای مشاهدهٔ اشتراک‌ها</Link> :
      !request.data?.length ? <p>هنوز اشتراک هنرمندی ندارید. <Link href="/design/popular-artists" className="underline">مشاهدهٔ هنرمندان</Link></p> :
      <ul className="grid gap-3">{request.data.map(item => <li key={item.id} className="rounded-xl bg-neutral-900 p-4">
        <Link href={`/artist/${encodeURIComponent(item.artist)}`} className="font-bold underline">{item.artist}</Link>
        <p>{item.plan} · {item.is_active ? "فعال" : item.status === "ACTIVE" || item.status === "EXPIRED" ? "منقضی" : item.status === "PENDING" ? "در انتظار پرداخت" : "لغوشده"}</p>
        {item.started_at && <p>شروع: {new Date(item.started_at).toLocaleDateString("fa-IR")}</p>}
        {item.expires_at && <p>پایان: {new Date(item.expires_at).toLocaleDateString("fa-IR")}</p>}
      </li>)}</ul>}
  </ApiPanel>;
}
