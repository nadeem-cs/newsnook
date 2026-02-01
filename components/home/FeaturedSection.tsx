import { ArticleCard } from "@/components/content/ArticleCard";
import { DUMMY_ARTICLES } from "@/data/dummy";
import type { Article } from "@/lib/types";

type FeaturedSectionProps = Readonly<{
  /** If provided, use these instead of dummy articles (e.g. from CMS) */
  articles?: Article[];
  title?: string;
}>;

export function FeaturedSection({
  articles = DUMMY_ARTICLES,
  title = "Featured reads",
}: FeaturedSectionProps) {
  if (articles.length === 0) return null;

  return (
    <section className="container max-w-4xl mx-auto px-4 py-10">
      <h2 className="text-xl font-semibold mb-6 text-foreground">{title}</h2>
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {articles.slice(0, 3).map((article) => (
          <ArticleCard key={article.uid} article={article} />
        ))}
      </div>
    </section>
  );
}
