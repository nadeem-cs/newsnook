import { getCategories, getDigestsForToday, getDigestsForDate, isPreview } from "@/lib/contentstack";
import { getVariantAliasFromSearchParams } from "@/lib/personalize";
import { DigestCard } from "@/components/digest/DigestCard";
import { Hero } from "@/components/home/Hero";
import { FeaturedSection } from "@/components/home/FeaturedSection";
import { BrowseCategories } from "@/components/home/BrowseCategories";
import Preview from "@/components/Preview";

type HomeProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function parseDigestDate(param: string | string[] | undefined): string | null {
  if (typeof param !== "string") return null;
  return /^\d{4}-\d{2}-\d{2}$/.test(param.trim()) ? param.trim() : null;
}

export default async function Home({ searchParams }: HomeProps) {
  if (isPreview) {
    return <Preview path="/" />;
  }

  const params = await searchParams;
  const variantAlias = getVariantAliasFromSearchParams(params);
  const digestDate = parseDigestDate(params?.digestDate);

  let digests: Awaited<ReturnType<typeof getDigestsForToday>> = [];
  let categories: Awaited<ReturnType<typeof getCategories>> = [];
  try {
    [digests, categories] = await Promise.all([
      digestDate
        ? getDigestsForDate(digestDate, variantAlias)
        : getDigestsForToday(variantAlias),
      getCategories(variantAlias).catch(() => []),
    ]);
  } catch {
    digests = [];
  }

  const isToday = !digestDate;
  const firstDigestHref = digests.length > 0 ? `/digest/${digests[0].slug ?? digests[0].uid}` : "/";
  const sectionTitle = isToday
    ? "Today's digests"
    : `Digests for ${digestDate}`;
  const emptyMessage = isToday
    ? "No digest for today. Check back tomorrow or browse below."
    : `No digests for ${digestDate}. Try another date or browse below.`;
  let ctaLabel: string | undefined;
  if (digests.length > 0) {
    ctaLabel = isToday ? "Today's digest" : "View digest";
  } else {
    ctaLabel = undefined;
  }

  return (
    <>
      <Hero
        ctaLabel={ctaLabel}
        ctaHref={digests.length > 0 ? firstDigestHref : undefined}
      />
      {digests.length > 0 ? (
        <div className="container max-w-4xl mx-auto px-4 py-8 space-y-6">
          <h2 className="text-xl font-semibold px-4">{sectionTitle}</h2>
          {digests.map((digest) => (
            <DigestCard key={digest.uid} digest={digest} />
          ))}
        </div>
      ) : (
        <>
          <div className="container max-w-4xl mx-auto px-4 py-8">
            <p className="text-muted-foreground">{emptyMessage}</p>
          </div>
          <FeaturedSection />
          <BrowseCategories categories={categories} />
        </>
      )}
    </>
  );
}
