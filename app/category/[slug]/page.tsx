import { notFound } from "next/navigation";
import { getCategory } from "@/lib/contentstack";
import { getVariantAliasFromSearchParams } from "@/lib/personalize";
import { CategoryView } from "@/components/category/CategoryView";
import { isPreview } from "@/lib/contentstack";
import Preview from "@/components/Preview";
import type { Metadata } from "next";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({
  params,
  searchParams,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const paramsResolved = await searchParams;
  const variantAlias = getVariantAliasFromSearchParams(paramsResolved);
  const category = await getCategory(slug, variantAlias);
  if (!category) return { title: "Category Not Found" };
  return {
    title: category.title,
    description: category.description ?? undefined,
  };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  if (isPreview) {
    return <Preview path={`/category/${(await params).slug}`} />;
  }

  const { slug } = await params;
  const paramsResolved = await searchParams;
  const variantAlias = getVariantAliasFromSearchParams(paramsResolved);
  const category = await getCategory(slug, variantAlias);

  if (!category) {
    notFound();
  }

  return <CategoryView category={category} variantAlias={variantAlias} />;
}
