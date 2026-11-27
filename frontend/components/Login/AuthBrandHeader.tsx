"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function AuthBrandHeader() {
  const { locale, setLocale } = useLanguage();

  return (
    <header dir="ltr" className="flex h-[90px] items-center justify-between gap-2 px-4 text-white sm:px-6">
      <div className="flex items-center gap-4">
        <Link href="/browse" className="flex items-center gap-1 text-xs leading-4">
          {locale === "fa" ? "بازگشت به خانه" : "Back to home"}
          <ArrowRight size={12} aria-hidden="true" />
        </Link>
        <div className="flex h-[30px] items-center rounded-full border border-white/10 p-1">
          <button type="button" lang="en" aria-pressed={locale === "en"} onClick={() => setLocale("en")} className="h-5 rounded-full px-2 text-xs aria-pressed:bg-white/15">
            EN
          </button>
          <button type="button" lang="fa" aria-pressed={locale === "fa"} onClick={() => setLocale("fa")} className="h-5 rounded-full px-2 text-xs aria-pressed:bg-white/15">
            فا
          </button>
        </div>
      </div>
      <Link href="/browse" className="flex shrink-0 items-center gap-2">
        <span className="flex flex-col text-right">
          <span lang="fa" className="text-xl leading-7 font-bold">مایلی‌فای</span>
          <span className="text-[11px] leading-[14px]">MILIFY SOUND</span>
        </span>
        <Image src="/Icons/milify-192.png" alt="" width={40} height={40} />
      </Link>
    </header>
  );
}
