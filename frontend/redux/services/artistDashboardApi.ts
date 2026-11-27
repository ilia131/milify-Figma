import { apiSlice } from "./apiSlice";

interface ArtistDashboard {
  artistname: string;
  monthly_listeners: number;
  followers: number;
  total_streams: number;
  watch_time_hours: number;
  revenue: number;
  top_songs: { id: number; title: string | null; play_count: number }[];
}

const dashboardApi = apiSlice.injectEndpoints({
  endpoints: builder => ({
    getArtistDashboard: builder.query<ArtistDashboard, string>({
      query: name => `dashboard/${encodeURIComponent(name)}/`,
    }),
    getArtistFollowerChart: builder.query<{ date: string; followers: number }[], string>({
      query: name => `dashboard/${encodeURIComponent(name)}/followers-chart/`,
    }),
  }),
});

export const { useGetArtistDashboardQuery, useGetArtistFollowerChartQuery } = dashboardApi;
