import { notFound } from "next/navigation";
import { getDigest } from "@/lib/contentstack";
import { getVariantAliasFromSearchParams } from "@/lib/personalize";
import { DigestView } from "@/components/digest/DigestView";
import { isPreview } from "@/lib/contentstack";
import Preview from "@/components/Preview";

type DigestPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function DigestPage({ params, searchParams }: DigestPageProps) {
  if (isPreview) {
    return <Preview path={`/digest/${(await params).slug}`} />;
  }

  const { slug } = await params;
  const paramsResolved = await searchParams;
  const variantAlias = getVariantAliasFromSearchParams(paramsResolved);
  const digest = await getDigest(slug, variantAlias);

  if (!digest) {
    notFound();
  }

  return <DigestView digest={digest} />;
}
