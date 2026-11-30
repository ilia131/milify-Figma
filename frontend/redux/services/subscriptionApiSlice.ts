import { apiSlice } from "./apiSlice";

export interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  price: string;
  duration_days: number;
  listening_capacity: number | null;
}

export interface Subscription {
  id: string;
  plan: SubscriptionPlan;
  status: string;
  started_at: string | null;
  expires_at: string | null;
  is_active: boolean;
}

interface WalletPurchase {
  status: "success";
  message: string;
  balance: string;
  payment_id: string;
  subscription: Subscription;
}

type PurchaseSubscriptionResponse = WalletPurchase | {
  status: "PENDING";
  payment_id: string;
  subscription_id: string;
  amount: string;
};

interface PurchaseSubscriptionRequest {
  plan_id: string;
}

export const subscriptionApi =
  apiSlice.injectEndpoints({
    endpoints: (builder) => ({

      getMyArtistSubscriptions: builder.query<{
        id: string; artist: string; plan: string; status: string;
        is_active: boolean; started_at: string | null; expires_at: string | null;
      }[], void>({
        query: () => "subscriptions/me/artist-subscriptions/",
        providesTags: ["ArtistSubscription"],
      }),

      getSubscriptionPlans:
        builder.query<
          SubscriptionPlan[],
          void
        >({
          query: () => ({
            url: "subscriptions/plans/",
            method: "GET",
          }),

          providesTags: [
            "SubscriptionPlans",
          ],
        }),

      getMySubscription:
        builder.query<
          {
            has_subscription: boolean;
            subscription: Subscription | null;
            subscriptions?: Subscription[];
          },
          void
        >({
          query: () => ({
            url: "subscriptions/me/",
            method: "GET",
          }),

          providesTags: [
            "MySubscription",
          ],
        }),

      purchaseSubscription:
        builder.mutation<
          PurchaseSubscriptionResponse,
          PurchaseSubscriptionRequest
        >({
          query: (body) => ({
            url: "subscriptions/purchase/",
            method: "POST",
            body,
          }),

          invalidatesTags: [
            "MySubscription", "UserProfile", "Wallet",
          ],
        }),
    }),
  });

export const {
  useGetSubscriptionPlansQuery,
  useGetMyArtistSubscriptionsQuery,
  useGetMySubscriptionQuery,
  usePurchaseSubscriptionMutation,
} = subscriptionApi;