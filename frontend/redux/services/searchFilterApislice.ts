import { apiSlice } from './apiSlice';

export const SearchApiSlice = apiSlice.injectEndpoints({
  endpoints: builder => ({
    getSearch: builder.query({
        query: (query: string | { q: string; genre: string }) => ({
          url: "/search/",
          params: typeof query === "string" ? { q: query } : query,
        }),
      }),
  }),
});

export const { useGetSearchQuery } = SearchApiSlice;