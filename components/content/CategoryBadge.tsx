import Link from "next/link";
import { badgeVariants } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Category } from "@/lib/types";

type CategoryBadgeProps = {
  category: Category | null | undefined;
  variant?: "default" | "secondary" | "destructive" | "outline";
};

export function CategoryBadge({ category, variant = "secondary" }: CategoryBadgeProps) {
  if (!category?.slug) return null;
  return (
    <Link
      href={`/category/${category.slug}`}
      className={cn(badgeVariants({ variant }))}
    >
      {category.title ?? category.uid}
    </Link>
  );
}
