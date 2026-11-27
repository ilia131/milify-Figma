import type { ReactNode } from "react";

export default function ApiPanel({ title, loading, error, retry, children }: {
  title: string;
  loading: boolean;
  error: boolean;
  retry: () => void;
  children: ReactNode;
}) {
  return <section dir="rtl" className="mx-auto grid w-full max-w-5xl gap-5 p-4 md:p-8">
    <h1 className="text-2xl font-bold">{title}</h1>
    {loading ? <p role="status">در حال دریافت اطلاعات…</p> : error ?
      <div role="alert"><p>دریافت اطلاعات ناموفق بود.</p><button className="underline" onClick={retry}>تلاش دوباره</button></div> : children}
  </section>;
}
