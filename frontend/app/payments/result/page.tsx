"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import ApiPanel from "@/features/layout/ApiPanel";
import { useAppSelector } from "@/redux/hook";
import {
  openMusicCheckout, useGetMusicPaymentQuery, useGetMusicPaymentsQuery, useVerifyMusicPaymentMutation,
} from "@/redux/services/musicPaymentsApi";
import { isPaymentId } from "@/utils/paymentReturn";
import { getApiError } from "@/utils/apiError";

const labels = {
  PENDING: "در انتظار پرداخت", REDIRECTED: "در انتظار تأیید درگاه", PAID: "پرداخت تأیید شد",
  FAILED: "پرداخت ناموفق بود", CANCELLED: "پرداخت لغو شد", EXPIRED: "مهلت پرداخت پایان یافت",
};

function Result() {
  const id = useSearchParams().get("payment") ?? "";
  const valid = isPaymentId(id);
  const { isAuthenticated, initialLoadFinished } = useAppSelector(state => state.auth);
  const record = useGetMusicPaymentQuery(id, { skip: !isAuthenticated || !valid, refetchOnMountOrArgChange: true });
  const [page, setPage] = useState(1);
  const list = useGetMusicPaymentsQuery(page, { skip: !isAuthenticated || valid, refetchOnMountOrArgChange: true });
  const [verify, verifying] = useVerifyMusicPaymentMutation();
  const [error, setError] = useState("");
  const pending = record.data?.status === "PENDING" || record.data?.status === "REDIRECTED";
  const current = valid ? record : list;
  return <ApiPanel title="وضعیت پرداخت" loading={!initialLoadFinished || current.isLoading || (!valid && list.isFetching && !list.currentData)} error={current.isError} retry={current.refetch}>
    {!isAuthenticated ? <Link className="underline" href={valid ? `/auth/login?returnToPayment=${id}` : "/auth/login"}>ورود برای مشاهدهٔ پرداخت</Link> : <>
      {record.data && <article className="grid gap-3 rounded-xl bg-neutral-900 p-5">
        <h2 className="font-bold">{labels[record.data.status]}</h2>
        <p>{Number(record.data.amount).toLocaleString("fa-IR")} تومان</p>
        {record.data.ref_id && <p>شماره پیگیری: <bdi>{record.data.ref_id}</bdi></p>}
        {pending && <button className="w-fit rounded-lg bg-green-500 p-2 text-black disabled:opacity-50" disabled={verifying.isLoading}
          onClick={async () => {
            setError("");
            try { await verify(id).unwrap(); } catch (cause) { setError(getApiError(cause, "بررسی درگاه فعلاً در دسترس نیست.")); }
          }}>بررسی مجدد پرداخت</button>}
        {pending && record.data.checkout && <button className="w-fit underline" onClick={() => {
          try { openMusicCheckout(record.data!.checkout!); } catch { setError("آدرس درگاه معتبر نیست."); }
        }}>بازگشت به درگاه</button>}
      </article>}
      {!valid && (list.currentData?.results?.length ? <ul className="grid gap-2">{list.currentData.results.map(item => <li key={item.id}>
        <Link className="block rounded-lg bg-neutral-900 p-3" href={`/payments/result/?payment=${item.id}`}>
          {labels[item.status]} · {Number(item.amount).toLocaleString("fa-IR")} تومان · {new Date(item.created_at).toLocaleString("fa-IR")}
        </Link>
      </li>)}</ul> : <p>پرداختی در دسترس نیست.</p>)}
      {!valid && list.currentData && (list.currentData.previous || list.currentData.next) && <nav className="flex gap-4" aria-label="صفحه‌بندی پرداخت‌ها">
        <button disabled={!list.currentData.previous || list.isFetching} onClick={() => setPage(value => value - 1)}>صفحهٔ قبل</button>
        <span>{page.toLocaleString("fa-IR")}</span>
        <button disabled={!list.currentData.next || list.isFetching} onClick={() => setPage(value => value + 1)}>صفحهٔ بعد</button>
      </nav>}
      {error && <p role="alert">{error}</p>}
      <nav className="flex gap-4"><Link className="underline" href="/wallet">کیف پول</Link><Link className="underline" href="/subscription">اشتراک‌ها</Link>
        {valid && <Link className="underline" href="/payments/result/">سابقهٔ پرداخت</Link>}</nav>
    </>}
  </ApiPanel>;
}

export default function PaymentResultPage() {
  return <Suspense fallback={<p role="status">در حال بارگیری…</p>}><Result /></Suspense>;
}
