export function isPaymentId(value: string | null): value is string {
  return value !== null && /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(value);
}

export function paymentResultHref(id: string | null) {
  return isPaymentId(id) ? `/payments/result?payment=${id}` : "/payments/result";
}
