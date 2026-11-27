"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  ChartNoAxesColumnIncreasing,
  Compass,
  Home,
  Library,
  Menu,
  Mic2,
  Podcast,
  Radio,
  Search,
  Store,
  UserRound,
  X,
} from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { designHref, frameHref, integratedFrame } from "@/features/figma/routes";
import "./milify-main-layout.css";

const navigation = [
  { label: "خانه", frame: "home", icon: Home },
  { label: "کاوش موسیقی", frame: "explore", icon: Compass },
  { label: "برترین‌ها", frame: "top-charts", icon: ChartNoAxesColumnIncreasing },
  { label: "پادکست‌ها", frame: null, icon: Podcast },
  { label: "کتابخانه من", frame: "library", icon: Library },
  { label: "هنرمندان", frame: "popular-artists", icon: Mic2 },
  { label: "فروشگاه آرتیست‌ها", frame: "store", icon: Store },
  { label: "کنسرت‌ها و اجرای زنده", frame: "live", icon: Radio },
];

function LogoLockup({ compact = false }: { compact?: boolean }) {
  return (
    <Link href={frameHref("home")} className={`milify-brand ${compact ? "milify-brand--compact" : ""}`}>
      <span className="milify-brand__mark">
        <Image src="/Icons/milify-192.png" alt="" width={36} height={36} priority />
      </span>
      <span className="milify-brand__copy">
        <strong>میلی‌فای</strong>
        <small>بیش از شنیدن موسیقی</small>
      </span>
    </Link>
  );
}

function LiveBadge() {
  return <span className="milify-live"><span /> LIVE</span>;
}

function PrimarySidebar({ collapsed, onNavigate }: { collapsed?: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <aside className={`milify-sidebar ${collapsed ? "milify-sidebar--collapsed" : ""}`} aria-label="منوی اصلی">
      <div className="milify-sidebar__brand">
        <LiveBadge />
        <LogoLockup compact={collapsed} />
      </div>
      <nav className="milify-navigation">
        {navigation.map(({ label, frame, icon: Icon }) => {
          const href = frame ? frameHref(frame) : undefined;
          const active = Boolean(href && (pathname === href || integratedFrame(pathname) === frame || pathname === designHref(frame!) || pathname === designHref(`${frame}-mobile`)));
          const className = `milify-navigation__item ${active ? "is-active" : ""} ${!href ? "is-unavailable" : ""}`;
          const contents = <><Icon size={20} strokeWidth={1.8} /><span>{label}</span></>;
          return href
            ? <Link key={label} href={href} onClick={onNavigate} className={className} aria-current={active ? "page" : undefined} title={collapsed ? label : undefined}>{contents}</Link>
            : <span key={label} className={className} aria-disabled="true" title="این فریم در Inventory فعلی Figma وجود ندارد">{contents}</span>;
        })}
      </nav>
      <div className="milify-sidebar__footer">
        <span className="milify-sidebar__footer-dot" />
        <span>موسیقی، فراتر از شنیدن</span>
      </div>
    </aside>
  );
}

export default function MilifyMainLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [query, setQuery] = useState("");

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = query.trim();
    router.push(value ? `${frameHref("explore")}?q=${encodeURIComponent(value)}` : frameHref("explore"));
  }

  return (
    <div className={`milify-layout ${collapsed ? "milify-layout--collapsed" : ""}`}>
      <div className="milify-desktop-sidebar"><PrimarySidebar collapsed={collapsed} /></div>
      <header className="milify-header">
        <div className="milify-header__left">
          <button type="button" className="milify-icon-button milify-menu-button" aria-label="بازکردن منو" onClick={() => setDrawerOpen(true)}>
            <Menu size={21} />
          </button>
          <button type="button" className="milify-collapse-button milify-icon-button" aria-label={collapsed ? "بازکردن نوار کناری" : "جمع‌کردن نوار کناری"} onClick={() => setCollapsed(!collapsed)}>
            <Menu size={19} />
          </button>
          <LogoLockup compact />
          <LiveBadge />
        </div>
        <form className="milify-search" role="search" onSubmit={search}>
          <Search size={19} aria-hidden="true" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="جست‌وجوی آهنگ، هنرمند، پادکست یا یادکست" aria-label="جست‌وجو" />
          {query && <button type="button" aria-label="پاک‌کردن جست‌وجو" onClick={() => setQuery("")}><X size={16} /></button>}
        </form>
        <div className="milify-header__actions">
          <Link href={frameHref("header-notifications")} className="milify-icon-button" aria-label="اعلان‌ها"><Bell size={20} /><i /></Link>
          <Link href={frameHref("profile")} className="milify-profile-link"><span className="milify-avatar"><UserRound size={18} /></span><span>پروفایل</span></Link>
        </div>
      </header>
      <main className="milify-main">{children}</main>
      {drawerOpen && <div className="milify-drawer-backdrop" onClick={() => setDrawerOpen(false)}>
        <div className="milify-drawer" onClick={(event) => event.stopPropagation()}>
          <div className="milify-drawer__top"><LogoLockup /><button className="milify-icon-button" aria-label="بستن منو" onClick={() => setDrawerOpen(false)}><X size={20} /></button></div>
          <PrimarySidebar onNavigate={() => setDrawerOpen(false)} />
        </div>
      </div>}
    </div>
  );
}
