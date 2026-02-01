import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { FormattedDate } from "@/components/content/FormattedDate";
import { ArticleCard } from "@/components/content/ArticleCard";
import { RichText } from "@/components/content/RichText";
import type { Article, Digest, DigestSection } from "@/lib/types";

type DigestViewProps = {
  digest: Digest;
};

/** Section may be item.section (Contentstack modular block) or item itself (group array). */
function getSection(item: { section?: DigestSection } | DigestSection): DigestSection | null {
  if (!item || typeof item !== "object") return null;
  const section = (item as { section?: DigestSection }).section ?? (item as DigestSection);
  return section && typeof section === "object" ? section : null;
}

/** Ensure we have an article with at least uid for linking (handles array ref or missing slug/uid). */
function toDisplayArticle(raw: unknown): Article | null {
  if (raw == null) return null;
  let obj: Record<string, unknown> | null = null;
  if (Array.isArray(raw) && raw.length > 0) {
    const first = raw[0];
    obj = typeof first === "object" && first != null ? (first as Record<string, unknown>) : { uid: raw[0] };
  } else if (typeof raw === "object" && raw !== null) {
    obj = raw as Record<string, unknown>;
  }
  if (!obj) return null;
  const uid = (obj.uid as string) ?? (obj.entry && typeof obj.entry === "object" && (obj.entry as Record<string, unknown>).uid as string);
  if (!uid || typeof uid !== "string") return null;
  const slug = (obj.slug as string) ?? (obj.entry && typeof obj.entry === "object" && (obj.entry as Record<string, unknown>).slug as string);
  const title = (obj.title as string) ?? (obj.entry && typeof obj.entry === "object" && (obj.entry as Record<string, unknown>).title as string) ?? "Article";
  const article: Article = { uid, title } as Article;
  if (slug != null) article.slug = slug;
  return article;
}

export function DigestView({ digest }: DigestViewProps) {
  const sections = digest.sections ?? [];
  const digestHref = `/digest/${digest.slug ?? digest.uid}`;

  return (
    <article className="container max-w-4xl mx-auto px-4 py-8">
      <Card>
        <CardHeader className="space-y-2">
          <CardTitle className="text-2xl md:text-3xl">
            <Link href={digestHref} className="hover:underline focus:underline">
              {digest.title}
            </Link>
          </CardTitle>
          {digest.description && (
            <p className="text-muted-foreground">{digest.description}</p>
          )}
          <FormattedDate date={digest.date} className="text-sm text-muted-foreground" />
        </CardHeader>
        {sections.length > 0 && (
          <CardContent className="space-y-8">
            {sections.map((item, index) => {
              const section = getSection(item);
              if (!section) return null;
              const raw = section.article;
              const article = (raw && typeof raw === "object" && "uid" in raw && (raw as Article).uid != null)
                ? (raw as Article)
                : toDisplayArticle(raw);
              const canLinkArticle = article && (article.slug != null || article.uid != null);
              const articleBlock = canLinkArticle && article ? (
                <ArticleCard article={article} />
              ) : raw ? (
                <p className="text-muted-foreground text-sm">Article unavailable (missing slug/uid).</p>
              ) : (
                <RichText html={undefined} className="prose prose-sm" />
              );
              return (
                <div key={section._metadata?.uid ?? index}>
                  {index > 0 && <Separator className="my-8" />}
                  {section.title && (
                    <h2 className="text-lg font-semibold mb-4">{section.title}</h2>
                  )}
                  {articleBlock}
                </div>
              );
            })}
          </CardContent>
        )}
      </Card>
      <div className="container max-w-4xl mx-auto px-4 py-6 flex flex-wrap items-center gap-4">
        <Button variant="outline" asChild>
          <Link href="/">Back to home</Link>
        </Button>
        <span className="text-sm text-muted-foreground">More digests coming daily.</span>
      </div>
    </article>
  );
}
