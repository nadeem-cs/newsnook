import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CategoryBadge } from "@/components/content/CategoryBadge";
import { FormattedDate } from "@/components/content/FormattedDate";
import type { Article } from "@/lib/types";

type ArticleCardProps = {
  article: Article;
};

export function ArticleCard({ article }: ArticleCardProps) {
  const slugOrUid = article.slug ?? article.uid;
  if (slugOrUid == null) return null;
  const href = `/article/${slugOrUid}`;
  const imageUrl = article.image?.url ?? "/images/no-news.png";
  return (
    <Link href={href} className="block transition hover:opacity-90">
      <Card className="overflow-hidden">
        <div
          className={`relative w-full bg-muted ${article.image?.url ? "aspect-video" : "aspect-[3/1]"}`}
        >
          <Image
            src={imageUrl}
            alt={article.image?.title ?? article.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 400px"
          />
        </div>
        <CardHeader className="space-y-1">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CategoryBadge category={article.category} />
            <FormattedDate date={article.publish_details?.time} />
          </div>
          <CardTitle className="line-clamp-2">{article.title}</CardTitle>
        </CardHeader>
        {article.description && (
          <CardContent>
            <CardDescription className="line-clamp-2">
              {article.description}
            </CardDescription>
          </CardContent>
        )}
      </Card>
    </Link>
  );
}
