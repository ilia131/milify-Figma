"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import ApiPanel from "@/features/layout/ApiPanel";
import { useAppSelector } from "@/redux/hook";
import { useGetWalletQuery, useGetWalletTransactionsQuery, usePrepareWalletTopUpMutation } from "@/redux/services/walletApi";
import { openMusicCheckout, useGetMusicPaymentAvailabilityQuery } from "@/redux/services/musicPaymentsApi";
import { getApiError } from "@/utils/apiError";

const format = (value: string) => Number(value).toLocaleString("fa-IR") + " تومان";
const labels: Record<string,string> = { TOP_UP: "شارژ کیف پول", SUBSCRIPTION_PURCHASE: "خرید اشتراک", MERCH_PURCHASE: "خرید کالا",
  TICKET_PURCHASE: "خرید بلیت", REFUND: "بازپرداخت", ADJUSTMENT: "تعدیل", BEAT_PURCHASE: "خرید بیت" };

export default function WalletPage() {
  const { isAuthenticated, initialLoadFinished } = useAppSelector(state => state.auth);
  const options = { skip: !isAuthenticated, refetchOnMountOrArgChange: true };
  const [page, setPage] = useState(1);
  const [message, setMessage] = useState("");
  const key = useRef<{ amount: string; value: string }>(null);
  const busy = useRef(false);
  const balance = useGetWalletQuery(undefined, options);
  const transactions = useGetWalletTransactionsQuery(page, options);
  const gateway = useGetMusicPaymentAvailabilityQuery();
  const [topUp, request] = usePrepareWalletTopUpMutation();

  return <ApiPanel title="کیف پول" loading={!initialLoadFinished || balance.isLoading} error={balance.isError} retry={balance.refetch}>
    {!isAuthenticated ? <Link className="underline" href="/auth/login">ورود به حساب</Link> : <>
      <dl className="rounded-xl bg-neutral-900 p-5"><dt>موجودی</dt><dd className="text-2xl font-bold">{balance.data && format(balance.data.balance)}</dd></dl>
      <form className="grid gap-3 rounded-xl border border-neutral-800 p-4" onSubmit={async event => {
        event.preventDefault();
        if (busy.current) return;
        const amount = String(new FormData(event.currentTarget).get("amount")).trim();
        if (!/^[1-9]\d{0,9}$/.test(amount)) { setMessage("مبلغ صحیح به تومان وارد کنید."); return; }
        if (key.current?.amount !== amount) key.current = { amount, value: crypto.randomUUID() };
        busy.current = true;
        try {
          const result = await topUp({ amount, request_key: key.current.value }).unwrap();
          if (result.checkout) { openMusicCheckout(result.checkout); return; }
          setMessage(result.status === "PENDING" ? "درخواست ثبت شد. لینک پرداخت در دسترس نیست و موجودی افزایش نیافته است." : "وضعیت درخواست را بررسی کنید.");
        } catch (error) { setMessage(getApiError(error, "درخواست شارژ ثبت نشد.")); }
        finally { busy.current = false; }
      }}>
        <p className="text-sm text-neutral-400">{gateway.data?.enabled ? "موجودی فقط پس از تأیید پرداخت افزایش می‌یابد." : "درگاه شارژ فعلاً در دسترس نیست."}</p>
        <label>مبلغ به تومان <input className="rounded bg-neutral-900 p-2" name="amount" required inputMode="numeric" maxLength={10} /></label>
        <button className="w-fit rounded-lg bg-neutral-800 px-4 py-2" disabled={request.isLoading || !gateway.data?.enabled}>شارژ با زیبال</button>
        {message && <p role="status">{message}</p>}
      </form>
      <Link className="underline" href="/payments/result/">سابقه و پیگیری پرداخت‌ها</Link>
      <h2 className="font-bold">گردش کیف پول</h2>
      {transactions.isError ? <p role="alert">گردش کیف پول دریافت نشد. <button className="underline" onClick={transactions.refetch}>تلاش دوباره</button></p> :
        transactions.isFetching ? <p role="status">در حال دریافت تراکنش‌ها…</p> :
        !transactions.currentData?.results.length ? <p>تراکنشی ثبت نشده است.</p> :
        <ul className="grid gap-2">{transactions.currentData.results.map(entry => <li key={entry.id} className="rounded-lg bg-neutral-900 p-3">
          <p>{labels[entry.transaction_type] ?? entry.transaction_type} · {format(entry.amount)}</p>
          <p className="text-sm text-neutral-400">{new Date(entry.created_at).toLocaleString("fa-IR")} {entry.description}</p>
        </li>)}</ul>}
      <nav className="flex gap-3" aria-label="صفحه‌بندی تراکنش‌ها">
        <button disabled={!transactions.currentData?.previous} onClick={() => setPage(page - 1)}>قبلی</button>
        <button disabled={!transactions.currentData?.next} onClick={() => setPage(page + 1)}>بعدی</button>
      </nav>
    </>}
  </ApiPanel>;
}
