"use client";

import { useState, type FormEvent } from "react";
import ApiPanel from "@/features/layout/ApiPanel";
import { useGetMyProfileQuery } from "@/redux/services/profileApiSlice";
import {
  useGetAdminAdsQuery, useGetAdminAdQuery, useGetCampaignsQuery,
  useCreateAdminAdMutation, useUpdateAdminAdMutation, useDeleteAdminAdMutation,
  type Advertisement,
} from "@/redux/services/admin/adminAdsApi";

const fields = [
  ["title", "عنوان", "text"], ["description", "توضیحات", "text"],
  ["target_url", "نشانی مقصد", "url"], ["price", "قیمت", "number"],
  ["duration", "مدت (ثانیه)", "number"],
] as const;
const selects = {
  ad_type: ["IMAGE", "VIDEO"],
  placement: ["HOME", "SEARCH", "PLAYER", "ARTIST", "ALBUM", "DISCOVERY"],
  pricing_model: ["CPM", "CPC", "CPV"],
};

export default function ManageAdsPage() {
  const profile = useGetMyProfileQuery();
  return <ApiPanel title="مدیریت تبلیغات" loading={profile.isLoading} error={profile.isError} retry={profile.refetch}>
    {profile.data?.is_staff ? <StaffAds /> : <p>این بخش برای حساب‌های دارای مجوز مدیریت تبلیغات است.</p>}
  </ApiPanel>;
}

function StaffAds() {
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Advertisement>();
  const [statsId, setStatsId] = useState("");
  const [message, setMessage] = useState("");
  const ads = useGetAdminAdsQuery({ page });
  const stats = useGetAdminAdQuery(statsId, { skip: !statsId });
  const campaigns = useGetCampaignsQuery();
  const [create, creating] = useCreateAdminAdMutation();
  const [update, updating] = useUpdateAdminAdMutation();
  const [remove, removing] = useDeleteAdminAdMutation();
  const busy = creating.isLoading || updating.isLoading || removing.isLoading;
  const inputStyle = "block w-full rounded border border-neutral-600 bg-neutral-900 p-2";

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const body = new FormData(form);
    body.set("is_active", String(body.has("is_active")));
    for (const key of ["image", "video"]) {
      const file = body.get(key);
      if (file instanceof File && !file.size) body.delete(key);
    }
    try {
      if (selected) await update({ id: selected.id, body }).unwrap();
      else await create(body).unwrap();
      form.reset();
      setSelected(undefined);
      setMessage("تبلیغ ذخیره شد.");
    } catch { setMessage("ذخیره ناموفق بود. فیلدها، فایل و مجوز حساب را بررسی کنید."); }
  }

  async function deleteAd(ad: Advertisement) {
    if (!window.confirm(`تبلیغ «${ad.title}» حذف شود؟`)) return;
    try {
      await remove(ad.id).unwrap();
      if (statsId === ad.id) setStatsId("");
      if (selected?.id === ad.id) setSelected(undefined);
      if (page > 1 && ads.currentData?.results.length === 1) setPage(page - 1);
      setMessage("تبلیغ حذف شد.");
    } catch { setMessage("حذف تبلیغ ناموفق بود."); }
  }

  return <>
    <p role="status">{message}</p>
    <form key={selected?.id ?? "new"} onSubmit={save} className="grid gap-3 sm:grid-cols-2">
      <h2 className="sm:col-span-2">{selected ? "ویرایش تبلیغ" : "تبلیغ جدید"}</h2>
      <label>کمپین<select className={inputStyle} required name="campaign" defaultValue={selected?.campaign ?? ""}>
        <option value="">انتخاب کمپین</option>
        {campaigns.data?.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select></label>
      {campaigns.isError && <button type="button" onClick={() => campaigns.refetch()}>دریافت دوبارهٔ کمپین‌ها</button>}
      {fields.map(([name, label, type]) => <label key={name}>{label}
        <input className={inputStyle} name={name} type={type} required={name !== "description"} defaultValue={selected?.[name] ?? (name === "duration" ? 0 : undefined)} {...(type === "number" ? { min: 0, step: name === "price" ? "0.0001" : "1" } : {})} />
      </label>)}
      {Object.entries(selects).map(([name, options]) => <label key={name}>{name === "ad_type" ? "نوع تبلیغ" : name === "placement" ? "محل نمایش" : "مدل هزینه"}
        <select className={inputStyle} name={name} defaultValue={selected?.[name as keyof typeof selects]}>{options.map(value => <option key={value}>{value}</option>)}</select>
      </label>)}
      <label>تصویر<input className={inputStyle} type="file" name="image" accept="image/*" /></label>
      <label>ویدئو<input className={inputStyle} type="file" name="video" accept="video/*" /></label>
      <label><input type="checkbox" name="is_active" defaultChecked={selected?.is_active ?? false} /> فعال</label>
      <button className="underline" disabled={busy || !campaigns.data?.length} type="submit">ذخیره</button>
      {selected && <button type="button" onClick={() => setSelected(undefined)}>لغو ویرایش</button>}
    </form>
    {ads.isFetching ? <p role="status">در حال دریافت تبلیغات…</p> : ads.isError ?
      <button onClick={() => ads.refetch()}>دریافت دوبارهٔ تبلیغات</button> :
      ads.currentData?.results.length ? <ul className="grid gap-3">{ads.currentData.results.map(ad =>
        <li key={ad.id} className="grid gap-2 rounded bg-neutral-900 p-4">
          <strong>{ad.title} · {ad.is_active ? "فعال" : "غیرفعال"}</strong>
          <div className="flex flex-wrap gap-4">
            <button disabled={busy} onClick={() => setSelected(ad)}>ویرایش</button>
            <button disabled={busy} onClick={() => void deleteAd(ad)}>حذف</button>
            <button onClick={() => setStatsId(ad.id)}>آمار تبلیغ</button>
          </div>
        </li>)}</ul> : <p>تبلیغی ثبت نشده است.</p>}
    <nav className="flex gap-4">
      <button disabled={!ads.currentData?.previous} onClick={() => setPage(page - 1)}>قبلی</button>
      <button disabled={!ads.currentData?.next} onClick={() => setPage(page + 1)}>بعدی</button>
    </nav>
    {statsId && (stats.isFetching ? <p role="status">در حال دریافت آمار…</p> : stats.isError ?
      <button onClick={() => stats.refetch()}>دریافت دوباره آمار</button> : stats.currentData && <section>
        <h2>آمار {stats.currentData.advertisement.title}</h2>
        <p>نمایش {stats.currentData.stats.impressions} · کلیک {stats.currentData.stats.clicks} · تکمیل {stats.currentData.stats.completed}</p>
        {stats.currentData.daily_stats.length ? <ul>{stats.currentData.daily_stats.map(day =>
          <li key={day.date}>{day.date} · {day.impressions} نمایش · {day.clicks} کلیک · {day.completed} تکمیل</li>)}</ul> :
          <p>آمار روزانه ثبت نشده است.</p>}
      </section>)}
  </>;
}
