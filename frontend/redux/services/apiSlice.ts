import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RootState } from "@/redux/store";
import { logout, setAuth } from "@/redux/features/authSlice";
import { Mutex } from "async-mutex";
import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query";

interface RefreshResponse {
  access: string;
  refresh: string;
}

const mutex = new Mutex();

const baseQuery = fetchBaseQuery({
  baseUrl: `${(process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "")}/api/`,
  credentials: "include",

  prepareHeaders: (headers, { getState }) => {
    const state = getState() as RootState;

    const token =
      state.auth.accessToken ||
      (typeof window !== "undefined"
        ? localStorage.getItem("access")
        : null);

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    return headers;
  },
});

type RefreshOutcome = { tokens: RefreshResponse } | { rejected: boolean };

async function refreshTokens(): Promise<RefreshOutcome> {
  if (typeof window === "undefined") return { rejected: false };
  const refresh = localStorage.getItem("refresh");
  const response = await fetch("/api/auth/refresh", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "same-origin",
    cache: "no-store",
    body: JSON.stringify({ refresh }),
  });
  if (!response.ok) return { rejected: response.status === 401 };
  const data = (await response.json()) as Partial<RefreshResponse>;
  if (typeof data.access !== "string" || typeof data.refresh !== "string") return { rejected: false };
  return { tokens: { access: data.access, refresh: data.refresh } };
}

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  await mutex.waitForUnlock();
  const startingToken = (api.getState() as RootState).auth.accessToken;
  let result = await baseQuery(args, api, extraOptions);
  const path = (typeof args === "string" ? args : args.url).replace(/^\//, "");
  if (result.error?.status !== 401 || /^(jwt\/|google\/login\/|logout\/)/.test(path)) return result;

  if (mutex.isLocked()) {
    await mutex.waitForUnlock();
    return baseQuery(args, api, extraOptions);
  }

  const release = await mutex.acquire();
  try {
    if ((api.getState() as RootState).auth.accessToken !== startingToken) {
      return baseQuery(args, api, extraOptions);
    }
    const outcome = await refreshTokens();
    if ("tokens" in outcome) {
      api.dispatch(setAuth(outcome.tokens));
      result = await baseQuery(args, api, extraOptions);
    } else if (outcome.rejected) {
      api.dispatch(logout());
    }
  } catch {
    // Keep the session through temporary connectivity failures.
  } finally {
    release();
  }
  return result;
};

export const apiSlice = createApi({
  baseQuery: baseQueryWithReauth,
  endpoints: () => ({}),
  tagTypes: [
    "LikedSongs",
    "Playlists",
    "Playlist",
    "FavoriteArtists",
    "PlayerAds",
    "SubscriptionPlans",
    "MySubscription",
    "Wallet",
    "ArtistSubscription",
    "SongSubscriptionAccess",
    "UserProfile",
    "AdminUsers",
    "AdminArtists",
    "AdminSongs",
    "AdminPlaylists",
    "AdminRevenue",
    "AdminPayments",
    "AdminSubscriptions",
    "AdminAds",
    "Beats",
    "Beat",
    "Producers",
    "Producer",
    "ProducerBeats",
    "MyBeatPurchases",
    "Notifications",
    "ShortVideo",
    "ShortVideoComments",
    "ShortVideoComment",
  ],
});