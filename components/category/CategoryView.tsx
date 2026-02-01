import Link from "next/link";
import { getArticlesByCategory } from "@/lib/contentstack";
import { ArticleCard } from "@/components/content/ArticleCard";
import { FeaturedSection } from "@/components/home/FeaturedSection";
import { Button } from "@/components/ui/button";
import type { Article, Category } from "@/lib/types";

type CategoryViewContentProps = {
  category: Category;
  articles: Article[];
};

/** Sync presentational component – safe to use from Client Components (e.g. Preview). */
export function CategoryViewContent({ category, articles }: CategoryViewContentProps) {
  return (
    <div className="container max-w-4xl mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">{category.title}</h1>
        {category.description && (
          <p className="mt-2 text-muted-foreground">{category.description}</p>
        )}
      </header>
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
        {articles.map((article) => (
          <ArticleCard key={article.uid} article={article} />
        ))}
      </div>
      {articles.length === 0 && (
        <div className="space-y-6">
          <p className="text-muted-foreground">No articles in this category yet.</p>
          <FeaturedSection title="Suggested reads" />
          <Button variant="outline" asChild>
            <Link href="/">Back to home</Link>
          </Button>
        </div>
      )}
    </div>
  );
}

type CategoryViewProps = {
  category: Category;
  variantAlias?: string | null;
};

/** Async Server Component – fetches articles and renders CategoryViewContent. */
export async function CategoryView({ category, variantAlias }: CategoryViewProps) {
  const articles = await getArticlesByCategory(category.uid, variantAlias);
  return <CategoryViewContent category={category} articles={articles} />;
}
