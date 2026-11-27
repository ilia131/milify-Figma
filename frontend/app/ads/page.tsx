"use client";

import ApiPanel from "@/features/layout/ApiPanel";
import { useGetActiveAdsQuery } from "@/redux/services/adsApiSlice";

export default function AdsPage() {
  const ads = useGetActiveAdsQuery();
  return <ApiPanel title="تبلیغات فعال" loading={ads.isLoading} error={ads.isError} retry={ads.refetch}>
    {ads.data?.length ? <ul className="grid gap-4 sm:grid-cols-2">{ads.data.map(ad =>
      <li className="break-words rounded-xl bg-neutral-900 p-5" key={ad.id}>
        <h2 className="font-bold">{ad.title}</h2>
        <p>{ad.description}</p><p>{ad.advertiser}</p>
      </li>)}</ul> : <p>تبلیغ فعالی برای نمایش وجود ندارد.</p>}
  </ApiPanel>;
}
