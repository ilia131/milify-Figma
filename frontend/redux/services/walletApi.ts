import { apiSlice } from "./apiSlice";

type Entry = { id: string; amount: string; transaction_type: string; description: string; created_at: string };
export const walletApi = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getWallet: build.query<{ balance: string; currency: string }, void>({
      query: () => "wallet/", providesTags: ["Wallet"],
    }),
    getWalletTransactions: build.query<{ results: Entry[]; next: string | null; previous: string | null }, number>({
      query: (page) => ({ url: "wallet/transactions/", params: { page } }), providesTags: ["Wallet"],
    }),
    prepareWalletTopUp: build.mutation<{ payment_id: string; status: string; checkout: string | null }, { amount: string; request_key: string }>({
      query: (body) => ({ url: "wallet/top-up/", method: "POST", body }),
    }),
  }),
});
export const { useGetWalletQuery, useGetWalletTransactionsQuery, usePrepareWalletTopUpMutation } = walletApi;
