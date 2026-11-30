"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useAppSelector } from "@/redux/hook";
import {
  type SubscriptionPlan, useGetMySubscriptionQuery, useGetSubscriptionPlansQuery, usePurchaseSubscriptionMutation,
} from "@/redux/services/subscriptionApiSlice";
import {
  openMusicCheckout, useGetMusicPaymentAvailabilityQuery, useStartMusicPaymentMutation,
} from "@/redux/services/musicPaymentsApi";
import { getApiError } from "@/utils/apiError";

export default function Trackpacks() {
  const { isAuthenticated, initialLoadFinished } = useAppSelector(state => state.auth);
  const plans = useGetSubscriptionPlansQuery();
  const membership = useGetMySubscriptionQuery(undefined, { skip: !isAuthenticated });
  const gateway = useGetMusicPaymentAvailabilityQuery();
  const [purchase, wallet] = usePurchaseSubscriptionMutation();
  const [start, bank] = useStartMusicPaymentMutation();
  const keys = useRef(new Map<string, string>());
  const busy = useRef(false);
  const [message, setMessage] = useState("");

  async function pay(plan: SubscriptionPlan, method: "wallet" | "bank") {
    if (busy.current) return;
    const purpose = plan.listening_capacity === null ? "VIP_SUBSCRIPTION"
      : plan.listening_capacity === 2 ? "DUO_SUBSCRIPTION"
      : plan.listening_capacity === 6 ? "FAMILY_SUBSCRIPTION" : null;
    if (!purpose) return;
    busy.current = true;
    setMessage("");
    try {
      if (method === "wallet") {
        const result = await purchase({ plan_id: plan.id }).unwrap();
        setMessage(result.status === "success" ? "اشتراک فعال شد." : "درخواست در انتظار پرداخت است.");
      } else {
        const request_key = keys.current.get(plan.id) ?? crypto.randomUUID();
        keys.current.set(plan.id, request_key);
        const result = await start({ purpose, request_key, plan_id: plan.id }).unwrap();
        if (result.checkout) openMusicCheckout(result.checkout);
        else setMessage("برای پیگیری، سابقهٔ پرداخت را باز کنید.");
      }
    } catch (error) {
      setMessage(getApiError(error, "پرداخت انجام نشد. دوباره تلاش کنید."));
    } finally {
      busy.current = false;
    }
  }

  const memberships = membership.data?.subscriptions ?? (membership.data?.subscription ? [membership.data.subscription] : []);
  return <main dir="rtl" className="min-h-screen px-4 py-16 pb-36 text-white">
    <div className="mx-auto max-w-xl space-y-8">
      <header className="text-center">
        <h1 className="text-4xl font-extrabold">اشتراک میلی‌فای</h1>
        <nav className="mt-4 flex flex-wrap justify-center gap-4 text-sm">
          <Link href="/wallet">کیف پول</Link>
          <Link href="/payments/result">سابقهٔ پرداخت</Link>
          <Link href="/listening-rooms">اتاق‌های شنیدن گروهی</Link>
        </nav>
      </header>
      {plans.isLoading && <p role="status">در حال دریافت پلن‌ها…</p>}
      {plans.isError && <button onClick={() => plans.refetch()}>دریافت پلن‌ها ناموفق بود. تلاش دوباره</button>}
      {plans.data?.length === 0 && <p>پلن فعالی وجود ندارد.</p>}
      {membership.isError && <button onClick={() => membership.refetch()}>تلاش دوباره برای دریافت وضعیت اشتراک</button>}
      {memberships.map(item => <section key={item.id} className="rounded-2xl border border-green-500/20 bg-green-500/5 p-4">
        <h2>{item.plan.name}</h2>
        <p>{item.is_active ? "فعال" : item.status === "PENDING" ? "در انتظار پرداخت" : "غیرفعال"}</p>
        {item.expires_at && <p>پایان اعتبار {new Date(item.expires_at).toLocaleDateString("fa-IR")}</p>}
      </section>)}
      {plans.data?.map(plan => <article key={plan.id} className="rounded-3xl bg-gradient-to-br from-green-400 via-emerald-500 to-green-700 p-0.5">
        <div className="space-y-4 rounded-3xl bg-neutral-950 p-5">
          <h2 className="text-xl font-bold">{plan.name}</h2>
          <p>{Number(plan.price).toLocaleString("fa-IR")} تومان · {plan.duration_days.toLocaleString("fa-IR")} روز · {(plan.listening_capacity ?? 1).toLocaleString("fa-IR")} نفر</p>
          {plan.description && <p>{plan.description}</p>}
          {isAuthenticated ? <div className="flex flex-wrap gap-3">
            {plan.listening_capacity === null && <button disabled={wallet.isLoading || bank.isLoading} className="rounded-full border px-4 py-2 disabled:opacity-50" onClick={() => pay(plan, "wallet")}>خرید با کیف پول</button>}
            {gateway.data?.enabled && <button disabled={wallet.isLoading || bank.isLoading} className="rounded-full bg-green-500 px-4 py-2 text-black disabled:opacity-50" onClick={() => pay(plan, "bank")}>پرداخت با زیبال</button>}
          </div> : initialLoadFinished && <Link href="/auth/login" className="underline">ورود برای خرید</Link>}
        </div>
      </article>)}
      {gateway.isError && <button onClick={() => gateway.refetch()}>تلاش دوباره برای بررسی درگاه</button>}
      {gateway.data?.enabled === false && <p>درگاه بانکی در دسترس نیست.</p>}
      {message && <p role="status">{message}</p>}
    </div>
  </main>;
}
