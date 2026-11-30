"use client";

import { useState } from "react";
import {
  useDeletePushSubscriptionMutation,
  useGetPushConfigurationQuery,
  useSubscribeToPushMutation,
} from "@/redux/services/notificationsApi";
import { getApiError } from "@/utils/apiError";

export default function PushPreferences() {
  const configuration = useGetPushConfigurationQuery();
  const [subscribe] = useSubscribeToPushMutation();
  const [remove] = useDeletePushSubscriptionMutation();
  const [working, setWorking] = useState(false);
  const [feedback, setFeedback] = useState("");

  async function update(enable: boolean) {
    setWorking(true);
    setFeedback("");
    try {
      if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) {
        setFeedback("مرورگر شما از این قابلیت پشتیبانی نمی‌کند.");
        return;
      }
      if (enable && await Notification.requestPermission() !== "granted") {
        setFeedback("اجازهٔ اعلان در تنظیمات مرورگر داده نشده است.");
        return;
      }
      const registration = await navigator.serviceWorker.getRegistration();
      if (!registration?.active) {
        setFeedback("سرویس اعلان در حال راه‌اندازی است. دوباره امتحان کنید.");
        return;
      }
      const current = await registration.pushManager.getSubscription();
      if (enable && configuration.data?.public_key) {
        const key = configuration.data.public_key.replace(/-/g, "+").replace(/_/g, "/");
        const subscription = current ?? await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: Uint8Array.from(atob(key.padEnd(Math.ceil(key.length / 4) * 4, "=")), c => c.charCodeAt(0)),
        });
        const { keys } = subscription.toJSON();
        if (!keys?.p256dh || !keys.auth) throw new Error("Missing subscription keys");
        try {
          await subscribe({ endpoint: subscription.endpoint, p256dh: keys.p256dh, auth: keys.auth }).unwrap();
        } catch (error) {
          if (!current) await subscription.unsubscribe();
          throw error;
        }
        setFeedback("اعلان مرورگر فعال شد.");
      } else if (!enable) {
        const saved = configuration.data?.subscriptions.find(item => item.endpoint === current?.endpoint);
        if (saved) await remove(saved.id).unwrap();
        if (current) await current.unsubscribe();
        setFeedback("اعلان این مرورگر خاموش شد.");
      }
    } catch (error) {
      setFeedback(getApiError(error, "تنظیم اعلان مرورگر انجام نشد."));
    } finally {
      setWorking(false);
    }
  }

  return <section className="my-5 grid gap-2 rounded-xl border border-white/10 p-4" aria-label="اعلان مرورگر">
    <h2 className="font-semibold">اعلان مرورگر</h2>
    {configuration.isLoading && <p role="status">در حال بررسی سرویس اعلان…</p>}
    {configuration.isError && <button className="w-fit underline" onClick={() => configuration.refetch()}>تلاش دوباره</button>}
    {configuration.data?.enabled === false && <p>سرویس اعلان مرورگر در دسترس نیست.</p>}
    <div className="flex flex-wrap gap-3">
      {configuration.data?.enabled && <button className="rounded-lg border px-3 py-2 disabled:opacity-50" disabled={working} onClick={() => update(true)}>فعال‌سازی</button>}
      {!!configuration.data?.subscriptions.length && <button className="rounded-lg border px-3 py-2 disabled:opacity-50" disabled={working} onClick={() => update(false)}>خاموش‌کردن اعلان این مرورگر</button>}
    </div>
    {feedback && <p role="status">{feedback}</p>}
  </section>;
}
