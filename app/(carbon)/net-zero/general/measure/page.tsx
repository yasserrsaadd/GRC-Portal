// Server page wrapper - reads Next.js page props and forwards `target` to a client component
import MeasureViewClient from "./MeasureViewClient";

type SearchParams = {
  [key: string]: string | string[] | undefined;
};

export default async function Page({
  searchParams,
}: {
  params?: Promise<Record<string, any>>;
  searchParams?: Promise<SearchParams>;
}) {
  const resolvedSearchParams = await searchParams;
  const raw = resolvedSearchParams?.target;
  const target = Array.isArray(raw) ? raw?.[0] : raw;

  return <MeasureViewClient target={target as string | undefined} />;
}