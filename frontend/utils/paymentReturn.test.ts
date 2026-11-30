import { isPaymentId, paymentResultHref } from "./paymentReturn";

test("retains an owned payment lookup through login using a UUID", () => {
  const id = "45dcfd54-0ce8-4e39-936b-fe0be752e19c";
  expect(isPaymentId(id)).toBe(true);
  expect(paymentResultHref(id)).toBe(`/payments/result?payment=${id}`);
});

test("only permits an internal result route for invalid payment identifiers", () => {
  expect(paymentResultHref("//another.example/")).toBe("/payments/result");
  expect(paymentResultHref("45dcfd54-0ce8-4e39-936b-fe0be752e19c&other=1")).toBe("/payments/result");
});
