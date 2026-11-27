import Link from "next/link";
import { designHref, frames } from "@/features/figma/routes";

export const metadata = {
  title: "صفحات طراحی میلی‌فای",
  robots: { index: false, follow: false },
};

export default function DesignIndex() {
  return (
    <main dir="rtl" className="mx-auto max-w-6xl px-5 py-10 text-white">
      <h1 className="mb-6 text-2xl font-bold">صفحات طراحی میلی‌فای</h1>
      <ol className="grid list-inside list-decimal gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {frames.map((frame) => (
          <li key={frame.id} className="rounded-lg border border-white/10 p-3">
            <Link href={designHref(frame.slug)} prefetch={false} className="focus-visible:outline-2 hover:text-[#6ce450]">
              {frame.name.split(" | ")[0]}
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
