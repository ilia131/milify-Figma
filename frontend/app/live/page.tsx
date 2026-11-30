import Link from "next/link";

export default function LivePage() {
  return <main dir="rtl" className="mx-auto grid max-w-2xl gap-4 p-6">
    <h1 className="text-2xl font-bold">اجرای زندهٔ میلی‌فای</h1>
    <p>سرویس اجرای زنده در آینده در stream.milify.ir در دسترس خواهد بود.</p>
    <Link className="underline" href="/home">بازگشت به موسیقی</Link>
  </main>;
}
