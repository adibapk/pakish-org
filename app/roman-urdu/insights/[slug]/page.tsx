import {
  LocalizedInsightPage,
  localizedInsightMetadata,
  localizedInsightStaticParams,
} from "@/components/insights/localized-insights";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return localizedInsightStaticParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return localizedInsightMetadata("rur", slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <LocalizedInsightPage locale="rur" slug={slug} />;
}
