import Link from "next/link";
import { DUMMY_CATEGORIES } from "@/data/dummy";
import type { Category } from "@/lib/types";

type BrowseCategoriesProps = Readonly<{
  /** Categories from CMS; if empty, dummy links are used */
  categories?: Category[];
  title?: string;
}>;

export function BrowseCategories({
  categories = [],
  title = "Browse by category",
}: BrowseCategoriesProps) {
  const items = categories.length > 0 ? categories : DUMMY_CATEGORIES;

  return (
    <section className="container max-w-4xl mx-auto px-4 py-10 border-t border-border">
      <h2 className="text-xl font-semibold mb-4 text-foreground">{title}</h2>
      <nav className="flex flex-wrap gap-3">
        {items.map((cat) => {
          const slug = (cat as Category).slug ?? (cat as { slug?: string }).slug ?? cat.uid;
          const label = (cat as Category).title ?? (cat as { title: string }).title;
          return (
            <Link
              key={cat.uid}
              href={`/category/${slug}`}
              className="inline-flex items-center rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-card-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </section>
  );
}
