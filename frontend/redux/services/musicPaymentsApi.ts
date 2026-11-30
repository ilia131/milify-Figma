import { apiSlice } from "./apiSlice";

export type PaymentStatus = "PENDING" | "REDIRECTED" | "PAID" | "FAILED" | "CANCELLED" | "EXPIRED";
export type MusicPayment = {
  id: string; status: PaymentStatus; purpose: string; amount: string; currency: string;
  ref_id: string | null; created_at: string; checkout: string | null;
};
type PlanPurpose = "VIP_SUBSCRIPTION" | "DUO_SUBSCRIPTION" | "FAMILY_SUBSCRIPTION";
const root = "payments/music/zibal/";

export const musicPaymentsApi = apiSlice.enhanceEndpoints({ addTagTypes: ["MusicPayments"] }).injectEndpoints({
  endpoints: build => ({
    getMusicPaymentAvailability: build.query<{ enabled: boolean }, void>({ query: () => root + "availability/" }),
    getMusicPayments: build.query<{ results: MusicPayment[]; next: string | null; previous: string | null }, number>({
      query: page => ({ url: root + "history/", params: { page } }), providesTags: ["MusicPayments"],
    }),
    startMusicPayment: build.mutation<MusicPayment, { purpose: PlanPurpose; request_key: string; plan_id: string }>({
      query: body => ({ url: root + "request/", method: "POST", body }),
      invalidatesTags: ["MusicPayments", "MySubscription"],
    }),
    getMusicPayment: build.query<MusicPayment, string>({
      query: id => root + encodeURIComponent(id) + "/", providesTags: ["MusicPayments"],
    }),
    verifyMusicPayment: build.mutation<MusicPayment, string>({
      query: id => ({ url: root + encodeURIComponent(id) + "/", method: "POST" }),
      invalidatesTags: ["MusicPayments", "Wallet", "MySubscription", "UserProfile"],
    }),
  }),
});

export function openMusicCheckout(value: string) {
  const url = new URL(value);
  if (url.origin !== "https://gateway.zibal.ir" || !/^\/start\/[1-9][0-9]{0,19}$/.test(url.pathname)
    || url.search || url.hash || url.username || url.password) throw new Error("Invalid payment URL");
  window.location.assign(url.href);
}

export const { useGetMusicPaymentAvailabilityQuery, useGetMusicPaymentsQuery, useStartMusicPaymentMutation,
  useGetMusicPaymentQuery, useVerifyMusicPaymentMutation } = musicPaymentsApi;
