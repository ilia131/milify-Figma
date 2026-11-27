import { Suspense } from "react";
import ExploreCatalog from "@/features/explore/ExploreCatalog";

export default function ExplorePage() {
  return <Suspense fallback={<p role="status">در حال دریافت…</p>}><ExploreCatalog /></Suspense>;
}
