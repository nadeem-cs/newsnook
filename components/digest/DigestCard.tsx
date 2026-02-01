import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FormattedDate } from "@/components/content/FormattedDate";
import { cn } from "@/lib/utils";
import type { Digest } from "@/lib/types";

type DigestCardProps = {
  digest: Digest;
};

/**
 * Teaser card for the home page. Shows digest title, date, and a link to the digest page
 * where all articles are listed. Do not use for the full digest view.
 */
export function DigestCard({ digest }: DigestCardProps) {
  const href = `/digest/${digest.slug ?? digest.uid}`;
  const sectionCount = digest.sections?.length ?? 0;

  return (
    <Link href={href} className="block transition hover:opacity-95">
      <Card className="overflow-hidden">
        <CardHeader className="space-y-2">
          <CardTitle className="text-2xl md:text-3xl">{digest.title}</CardTitle>
          {digest.description && (
            <p className="text-muted-foreground line-clamp-2">{digest.description}</p>
          )}
          <FormattedDate date={digest.date} className="text-sm text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <span
            className={cn(
              "inline-flex items-center justify-center rounded-md text-sm font-medium",
              "h-9 px-4 bg-primary text-primary-foreground shadow-sm"
            )}
          >
            View all articles{sectionCount > 0 ? ` (${sectionCount})` : ""}
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}
