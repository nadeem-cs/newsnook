import Link from "next/link";
import { getCategories } from "@/lib/contentstack";
import { HeaderNav } from "./HeaderNav";

export async function Header() {
  let categories: Awaited<ReturnType<typeof getCategories>> = [];
  try {
    categories = await getCategories();
  } catch {
    // Categories content type may not exist yet
  }

  return (
    <header className="flex-shrink-0 h-14 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-full max-w-4xl mx-auto items-center justify-between px-4">
        <Link
          href="/"
          className="font-semibold text-lg text-foreground hover:text-primary transition-colors"
        >
          NewsNook
        </Link>
        <HeaderNav categories={categories} />
      </div>
    </header>
  );
}
