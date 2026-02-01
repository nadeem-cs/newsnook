import { notFound } from "next/navigation";
import { getArticle, getArticleByUid, isPreview } from "@/lib/contentstack";
import { getVariantAliasFromSearchParams } from "@/lib/personalize";
import { ArticleView } from "@/components/article/ArticleView";
import { getDummyArticleBySlug } from "@/data/dummy";
import Preview from "@/components/Preview";
import type { Metadata } from "next";

/** Contentstack entry UIDs start with "blt"; slug is URL-friendly. */
function looksLikeUid(param: string): boolean {
  return /^blt[a-z0-9]+$/i.test(param);
}

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({
  params,
  searchParams,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const paramsResolved = await searchParams;
  const variantAlias = getVariantAliasFromSearchParams(paramsResolved);
  const article = looksLikeUid(slug)
    ? await getArticleByUid(slug, variantAlias)
    : await getArticle(slug, variantAlias);
  const dummy = !article ? getDummyArticleBySlug(slug) : null;
  const meta = article ?? dummy;
  if (!meta) return { title: "Article Not Found" };
  return {
    title: meta.title,
    description: meta.description ?? undefined,
  };
}

export default async function ArticlePage({ params, searchParams }: ArticlePageProps) {
  if (isPreview) {
    return <Preview path={`/article/${(await params).slug}`} />;
  }

  const { slug } = await params;
  const paramsResolved = await searchParams;
  const variantAlias = getVariantAliasFromSearchParams(paramsResolved);
  const article = looksLikeUid(slug)
    ? await getArticleByUid(slug, variantAlias)
    : await getArticle(slug, variantAlias);
  const dummy = !article ? getDummyArticleBySlug(slug) : null;
  const toRender = article ?? dummy;

  if (!toRender) {
    notFound();
  }

  return <ArticleView article={toRender} />;
}
