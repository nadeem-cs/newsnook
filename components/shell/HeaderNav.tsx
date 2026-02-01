"use client";

import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import type { Category } from "@/lib/types";

type HeaderNavProps = {
  readonly categories: ReadonlyArray<Category>;
};

/** Fixed-height scrollable categories dropdown for the header. */
const DROPDOWN_MAX_HEIGHT = "min(16rem, 60vh)";

export function HeaderNav({ categories }: HeaderNavProps) {
  return (
    <nav className="flex items-center gap-4 text-sm">
      <Link
        href="/"
        className="text-muted-foreground transition-colors hover:text-primary"
      >
        Home
      </Link>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-foreground"
          >
            Categories
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <div
            className="overflow-y-auto py-1"
            style={{ maxHeight: DROPDOWN_MAX_HEIGHT }}
          >
            {categories.length === 0 ? (
              <span className="px-2 py-1.5 text-sm text-muted-foreground">
                No categories
              </span>
            ) : (
              categories.map((cat) => (
                <DropdownMenuItem key={cat.uid} asChild>
                  <Link href={`/category/${cat.slug ?? cat.uid}`}>
                    {cat.title}
                  </Link>
                </DropdownMenuItem>
              ))
            )}
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </nav>
  );
}
