import Image from "next/image";
import { CategoryBadge } from "@/components/content/CategoryBadge";
import { FormattedDate } from "@/components/content/FormattedDate";
import { RichText } from "@/components/content/RichText";
import { ArticleCard } from "@/components/content/ArticleCard";
import { DUMMY_ARTICLES } from "@/data/dummy";
import type { Article } from "@/lib/types";

type ArticleViewProps = Readonly<{
  article: Article;
  /** Optional related articles; if not provided, dummy reads are shown */
  related?: Article[];
}>;

export function ArticleView({ article, related }: ArticleViewProps) {
  const relatedList = (related && related.length > 0) ? related : DUMMY_ARTICLES.slice(0, 2);

  return (
    <article className="container max-w-4xl mx-auto px-4 py-8">
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <CategoryBadge category={article.category} />
          <FormattedDate date={article.publish_details?.time} />
        </div>
        <h1 className="text-3xl font-bold tracking-tight">{article.title}</h1>
        {article.description && (
          <p className="text-lg text-muted-foreground">{article.description}</p>
        )}
      </header>
      <div
        className={`relative w-full mt-6 overflow-hidden rounded-lg bg-muted ${article.image?.url ? "aspect-video" : "aspect-[3/1]"}`}
      >
        <Image
          src={article.image?.url ?? "/images/no-news.png"}
          alt={article.image?.title ?? article.title}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 768px) 100vw, 896px"
        />
      </div>
      {article.body && (
        <div className="mt-8 prose prose-neutral max-w-none">
          <RichText html={article.body} />
        </div>
      )}
      <aside className="mt-12 pt-8 border-t border-border">
        <h2 className="text-xl font-semibold mb-4">Related reads</h2>
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
          {relatedList.map((a) => (
            <ArticleCard key={a.uid} article={a} />
          ))}
        </div>
      </aside>
    </article>
  );
}
