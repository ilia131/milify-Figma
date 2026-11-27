import type { Metadata } from "next";
import DesignPage from "@/features/figma/DesignPage";
import { frames } from "@/features/figma/routes";

type Props = { params: Promise<{ frame: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return frames.map(({ slug }) => ({ frame: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { frame } = await params;
  return {
    title: frames.find(({ slug }) => slug === frame)?.name,
    robots: { index: false, follow: false },
  };
}

export default async function Page({ params }: Props) {
  const { frame } = await params;
  return <DesignPage slug={frame} />;
}
