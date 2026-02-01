import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container max-w-4xl mx-auto px-4 py-8 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <span className="text-muted-foreground">
            © {new Date().getFullYear()} NewsNook. Your daily news digest.
          </span>
          <nav className="flex items-center gap-6" aria-label="Footer navigation">
            <Link
              href="/"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Home
            </Link>
            <Link
              href="/category/technology"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Categories
            </Link>
            <a
              href="https://www.contentstack.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Powered by Contentstack
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
