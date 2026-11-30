"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hook";
import { stopPlayback } from "@/redux/features/playerSlice";
import ApiPanel from "@/features/layout/ApiPanel";
import { useGetMyProfileQuery } from "@/redux/services/profileApiSlice";
import { useGetMySubscriptionQuery } from "@/redux/services/subscriptionApiSlice";
import {
  useGetRoomsQuery, useGetRoomQuery, useGetRoomParticipantsQuery, useGetRoomSentInvitationsQuery, useGetRoomInvitationsQuery,
  useGetRoomQueueQuery, useGetRoomTrackQuery, useCreateListeningRoomMutation, useChangeListeningRoomMutation,
  roomsApi, type Room,
} from "@/redux/services/listeningRoomsApi";
import { getApiError } from "@/utils/apiError";

const button = "rounded-lg bg-neutral-800 px-3 py-2 disabled:opacity-50";
const panel = "grid gap-3 rounded-xl border border-neutral-800 p-4";
const uuid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

function RoomAudio({ room }: { room: Room }) {
  const media = useRef<HTMLAudioElement>(null);
  const dispatch = useAppDispatch();
  const globalPlaying = useAppSelector(state => state.player.isPlaying);
  const [enabled, setEnabled] = useState(false);
  const [error, setError] = useState(false);
  const song = room.current_song?.unique_id ?? "";
  const track = useGetRoomTrackQuery({ room: room.id, song }, {
    skip: !enabled || globalPlaying || !song, refetchOnMountOrArgChange: true,
  });
  const source = track.currentData?.unique_id === song ? track.currentData.track_url : undefined;

  useEffect(() => {
    const audio = media.current;
    if (!audio || !source || !enabled || globalPlaying) return;
    let active = true;
    function sync() {
      if (!audio) return;
      const elapsed = room.playing ? Math.max(0, Date.now() - new Date(room.updated_at).getTime()) : 0;
      const position = (room.position_ms + elapsed) / 1000;
      if (audio.readyState > 0 && Math.abs(audio.currentTime - position) > 1.5) {
        audio.currentTime = Number.isFinite(audio.duration) ? Math.min(position, audio.duration) : position;
      }
      if (room.playing) void audio.play().catch(() => { if (active) setError(true); });
      else audio.pause();
    }
    sync();
    audio.addEventListener("loadedmetadata", sync);
    return () => { active = false; audio.removeEventListener("loadedmetadata", sync); };
  }, [enabled, globalPlaying, room.playing, room.position_ms, room.updated_at, source]);

  return <>
    <p>{room.current_song?.title ?? "ترکی انتخاب نشده است."} · {room.playing ? "در حال پخش" : "متوقف"}</p>
    <button className={button} type="button" onClick={() => {
      setError(false);
      if (!enabled || globalPlaying) dispatch(stopPlayback());
      if (globalPlaying) setEnabled(true);
      else if (error && media.current) void media.current.play().catch(() => setError(true));
      else setEnabled(!enabled);
    }}>{error ? "تلاش دوباره برای پخش" : enabled && !globalPlaying ? "قطع صدای اتاق در این دستگاه" : "فعال کردن صدای اتاق"}</button>
    {track.isLoading && <p role="status">در حال دریافت فایل پخش…</p>}
    {track.isError && <p role="alert">فایل پخش در دسترس نیست. <button className="underline" onClick={track.refetch}>تلاش دوباره</button></p>}
    {enabled && !globalPlaying && source && <audio ref={media} src={source} preload="metadata" onError={() => setError(true)} />}
  </>;
}

function useRoomSocket(id: string) {
  const dispatch = useAppDispatch();
  const token = useAppSelector(state => state.auth.accessToken);
  const [connected, setConnected] = useState(false);
  useEffect(() => {
    const origin = new URL(process.env.NEXT_PUBLIC_API_URL || window.location.origin);
    if (!["http:", "https:"].includes(origin.protocol)) return;
    origin.protocol = origin.protocol === "https:" ? "wss:" : "ws:";
    origin.pathname = `/ws/listening-rooms/${encodeURIComponent(id)}/`;
    origin.search = "";
    origin.hash = "";
    const socket = new WebSocket(origin);
    let revision: number | undefined;
    socket.onopen = () => setConnected(true);
    socket.onclose = () => setConnected(false);
    socket.onmessage = event => {
      try {
        const data = JSON.parse(String(event.data));
        if (data.type === "room.state" && data.room?.id === id && typeof data.room.revision === "number" && revision !== data.room.revision) {
          revision = data.room.revision;
          dispatch(roomsApi.util.invalidateTags(["ListeningRooms"]));
        }
      } catch { /* Ignore malformed socket events. */ }
    };
    return () => {
      socket.onopen = null;
      socket.onclose = null;
      socket.onmessage = null;
      socket.close();
    };
  }, [dispatch, id, token]);
  return connected;
}

function RoomDetails({ id, user }: { id: string; user?: number | string }) {
  const online = useRoomSocket(id);
  const room = useGetRoomQuery(id, { pollingInterval: online ? 15000 : 3000 });
  const participants = useGetRoomParticipantsQuery(id, { pollingInterval: online ? 15000 : 6000 });
  const queue = useGetRoomQueueQuery(id, { pollingInterval: online ? 15000 : 6000 });
  const [change, mutation] = useChangeListeningRoomMutation();
  const [message, setMessage] = useState("");
  const lock = useRef(false);
  const host = Boolean(room.data && room.data.host === Number(user));
  const sent = useGetRoomSentInvitationsQuery(id, { skip: !host });
  async function run(command: Parameters<typeof change>[0], success = "") {
    if (lock.current) return;
    lock.current = true;
    setMessage("");
    try { await change(command).unwrap(); setMessage(success); }
    catch (error) { setMessage(getApiError(error, "عملیات اتاق انجام نشد.")); }
    finally { lock.current = false; }
  }

  if (room.isError) return <p role="alert">اتاق در دسترس نیست. <button className="underline" onClick={room.refetch}>تلاش دوباره</button></p>;
  if (!room.data) return <p role="status">در حال دریافت اتاق…</p>;
  return <article className={panel}>
    <h2 className="font-bold">اتاق شنیدن گروهی</h2>
    <p>ظرفیت: {participants.data?.length ?? "…"} از {room.data.capacity} نفر</p>
    {participants.isError && <p role="alert">دریافت اعضا ناموفق بود.</p>}
    <ul className="grid gap-2">{participants.data?.map(member => <li key={member.user} className="flex flex-wrap items-center gap-2">
      کاربر {member.user}{member.user === room.data!.host ? " · میزبان" : ""}
      {host && member.user !== room.data!.host && <button className={button} disabled={mutation.isLoading}
        onClick={() => void run({ room: id, path: "remove-participant", user: member.user }, "عضو از اتاق خارج شد.")}>حذف عضو</button>}
    </li>)}</ul>
    <RoomAudio room={room.data} />
    {host && <div className="flex flex-wrap gap-2">
      {([["play", "شروع"], ["pause", "مکث"], ["resume", "ادامه"], ["next", "بعدی"]] as const).map(([action, label]) =>
        <button className={button} key={action} disabled={mutation.isLoading} onClick={() => void run({ room: id, path: "playback", body: { action } })}>{label}</button>)}
    </div>}
    {host && room.data.current_song && <form className="flex flex-wrap items-end gap-2" onSubmit={event => {
      event.preventDefault();
      const seconds = Number(new FormData(event.currentTarget).get("position"));
      const position_ms = Math.round(seconds * 1000);
      if (Number.isSafeInteger(position_ms) && position_ms >= 0 && position_ms <= 2_147_483_647) {
        void run({ room: id, path: "playback", body: { action: "seek", position_ms } });
      }
    }}>
      <label>موقعیت پخش (ثانیه) <input className="rounded bg-neutral-900 p-2" type="number" step="1" min={0} max={2147483} name="position" required /></label>
      <button className={button} disabled={mutation.isLoading}>تغییر موقعیت</button>
    </form>}
    {host && <form className="flex flex-wrap items-end gap-2" onSubmit={event => {
      event.preventDefault();
      const userId = Number(new FormData(event.currentTarget).get("user"));
      if (Number.isSafeInteger(userId) && userId > 0) void run({ room: id, path: "invitations", body: { user: userId } }, "دعوت ثبت شد.");
    }}>
      <label>شناسهٔ عددی عضو <input className="rounded bg-neutral-900 p-2" type="number" min={1} step={1} name="user" required /></label>
      <button className={button} disabled={mutation.isLoading}>دعوت</button>
    </form>}
    {host && <section className="grid gap-2">
      <h3>دعوت‌های ارسال‌شده</h3>
      {sent.isLoading ? <p role="status">در حال دریافت دعوت‌ها…</p> : sent.isError ?
        <button className={button} onClick={sent.refetch}>تلاش دوباره برای دریافت دعوت‌ها</button> :
        !sent.data?.length ? <p>دعوت فعالی وجود ندارد.</p> :
        <ul className="grid gap-2">{sent.data.map(invite => <li className="flex flex-wrap items-center gap-2" key={invite.id}>
          کاربر {invite.invitee} · تا {new Date(invite.expires_at).toLocaleString("fa-IR")}
          <button className={button} disabled={mutation.isLoading}
            onClick={() => void run({ room: id, path: "revoke-invitation", invitation: invite.id }, "دعوت لغو شد.")}>لغو دعوت</button>
        </li>)}</ul>}
    </section>}
    <h3>صف پخش</h3>
    {queue.isError ? <p role="alert">دریافت صف ناموفق بود.</p> : queue.isLoading ? <p role="status">در حال دریافت…</p> :
      !queue.data?.length ? <p>صف خالی است.</p> :
      <ul className="grid gap-2">{queue.data.map(item => <li key={item.id} className="flex flex-wrap items-center gap-2">
        {item.song.title}{(host || item.added_by === Number(user)) && <button className={button} disabled={mutation.isLoading}
          onClick={() => void run({ room: id, path: "remove", item: item.id })}>حذف از صف</button>}
      </li>)}</ul>}
    <form className="flex flex-wrap items-end gap-2" onSubmit={event => {
      event.preventDefault();
      const value = String(new FormData(event.currentTarget).get("song")).trim();
      if (uuid.test(value)) void run({ room: id, path: "queue/add", body: { song: value } }, "ترک به صف اضافه شد.");
      else setMessage("شناسهٔ ترک معتبر نیست.");
    }}>
      <label>شناسهٔ ترک از نشانی صفحهٔ آهنگ <input className="rounded bg-neutral-900 p-2" dir="ltr" name="song" required maxLength={36} /></label>
      <button className={button} disabled={mutation.isLoading}>افزودن به صف</button>
    </form>
    <button className={button} disabled={mutation.isLoading} onClick={() => {
      if (window.confirm(host ? "اتاق برای همه بسته شود؟" : "از اتاق خارج می‌شوید؟")) void run({ room: id, path: host ? "close" : "leave" });
    }}>{host ? "بستن اتاق" : "خروج از اتاق"}</button>
    {message && <p role="status">{message}</p>}
  </article>;
}

export default function ListeningRooms() {
  const { isAuthenticated, initialLoadFinished } = useAppSelector(state => state.auth);
  const options = { skip: !isAuthenticated, pollingInterval: 6000 };
  const rooms = useGetRoomsQuery(undefined, options);
  const invites = useGetRoomInvitationsQuery(undefined, options);
  const profile = useGetMyProfileQuery(undefined, { skip: !isAuthenticated });
  const subscription = useGetMySubscriptionQuery(undefined, { skip: !isAuthenticated });
  const [create, creating] = useCreateListeningRoomMutation();
  const [change, changing] = useChangeListeningRoomMutation();
  const [error, setError] = useState("");
  const hasEntitlement = [subscription.data?.subscription, ...(subscription.data?.subscriptions ?? [])]
    .some(item => item?.is_active && item.plan.listening_capacity != null);

  return <ApiPanel title="اتاق‌های شنیدن گروهی" loading={!initialLoadFinished || rooms.isLoading}
    error={rooms.isError} retry={rooms.refetch}>
    {!isAuthenticated ? <Link className="underline" href="/auth/login">ورود به حساب</Link> : <>
      <p>شناسهٔ حساب برای دعوت: {profile.data?.id ?? "—"}</p>
      <Link href="/subscription" className="underline">مشاهدهٔ پلن و وضعیت اشتراک</Link>
      {subscription.isError && <p role="alert">وضعیت اشتراک دریافت نشد. <button onClick={subscription.refetch}>تلاش دوباره</button></p>}
      {!rooms.data?.length && <><p>اتاق فعالی ندارید.</p>{hasEntitlement &&
        <button className={button} disabled={creating.isLoading} onClick={async () => {
          setError("");
          try { await create().unwrap(); } catch (cause) { setError(getApiError(cause, "ساخت اتاق انجام نشد.")); }
        }}>ساخت اتاق</button>}</>}
      {invites.isError && <p role="alert">دریافت دعوت‌ها ناموفق بود. <button onClick={invites.refetch}>تلاش دوباره</button></p>}
      {!!invites.data?.length && <section className={panel}><h2>دعوت‌های دریافت‌شده</h2>
        {invites.data.map(invite => <button className={button} key={invite.id} disabled={changing.isLoading} onClick={async () => {
          setError("");
          try { await change({ room: invite.room, path: "join", body: { invitation: invite.id } }).unwrap(); }
          catch (cause) { setError(getApiError(cause, "پذیرش دعوت انجام نشد.")); }
        }}>پذیرش دعوت · تا {new Date(invite.expires_at).toLocaleString("fa-IR")}</button>)}
      </section>}
      {rooms.data?.map(room => <RoomDetails key={room.id} id={room.id} user={profile.data?.id} />)}
      {error && <p role="alert">{error}</p>}
    </>}
  </ApiPanel>;
}
