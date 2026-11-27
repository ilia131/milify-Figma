"use client";

import ApiPanel from "@/features/layout/ApiPanel";
import { useGetMyProfileQuery } from "@/redux/services/profileApiSlice";

export default function WalletPage() {
  const profile = useGetMyProfileQuery();
  return <ApiPanel title="کیف پول" loading={profile.isLoading} error={profile.isError} retry={profile.refetch}>
    {profile.data?.wallet ? <dl className="rounded-xl bg-neutral-900 p-5">
      <dt>موجودی</dt><dd dir="ltr" className="text-start text-2xl font-bold">{profile.data.wallet.balance}</dd>
    </dl> : <p>کیف پولی برای این حساب ثبت نشده است.</p>}
  </ApiPanel>;
}
