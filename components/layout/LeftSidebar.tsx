import Link from "next/link";
import {
  DUMMY_TRENDING,
  DUMMY_EDITORS_PICKS,
  DUMMY_QUOTE,
} from "@/data/dummy";

const sectionHeader =
  "text-xs font-semibold uppercase tracking-widest text-muted-foreground px-4 py-3 border-l-4 border-primary bg-muted/30 rounded-tr-md";
const sectionCard = "flex-shrink-0 mx-3 mt-3 rounded-lg border border-border bg-card overflow-hidden shadow-sm first:mt-0";
const linkItem =
  "flex-shrink-0 px-4 py-2.5 text-sm text-foreground hover:bg-accent hover:text-accent-foreground border-t border-border/60 transition-colors line-clamp-2 first:border-t-0";

function FeedList({
  items,
  ariaLabel,
}: Readonly<{
  items: ReadonlyArray<{ title: string; href: string }>;
  ariaLabel: string;
}>) {
  return (
    <nav className="flex flex-col overflow-hidden" aria-label={ariaLabel}>
      {items.map((item) => (
        <Link key={`${item.href}-${item.title}`} href={item.href} className={linkItem}>
          {item.title}
        </Link>
      ))}
    </nav>
  );
}

export function LeftSidebar() {
  return (
    <aside
      className="flex-shrink-0 w-56 lg:w-64 h-full border-r border-border bg-muted/10 flex flex-col overflow-hidden py-3"
      aria-label="Left sidebar"
    >
      <section className={sectionCard} aria-label="Trending Now">
        <h2 className={sectionHeader}>Trending Now</h2>
        <FeedList items={DUMMY_TRENDING} ariaLabel="Trending stories" />
      </section>

      <section className={sectionCard} aria-label="Editors' Picks">
        <h2 className={sectionHeader}>Editors&apos; Picks</h2>
        <FeedList items={DUMMY_EDITORS_PICKS} ariaLabel="Editors pick stories" />
      </section>

      <section className={sectionCard} aria-label="Quote of the Day">
        <h2 className={sectionHeader}>Quote of the Day</h2>
        <div className="p-4 pt-2 border-t border-border/60">
          <blockquote className="text-sm text-foreground italic">
            &ldquo;{DUMMY_QUOTE.text}&rdquo;
          </blockquote>
          <cite className="mt-1 block text-xs text-muted-foreground not-italic">
            — {DUMMY_QUOTE.author}
          </cite>
        </div>
      </section>

      <section className={sectionCard} aria-label="Newsletter">
        <h2 className={sectionHeader}>Subscribe</h2>
        <div className="p-4 pt-2 space-y-3 border-t border-border/60">
          <p className="text-xs text-muted-foreground">
            Get the daily digest in your inbox.
          </p>
          <input
            type="email"
            placeholder="Your email"
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            readOnly
            aria-label="Email for newsletter"
          />
          <button
            type="button"
            className="w-full rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Subscribe
          </button>
        </div>
      </section>
    </aside>
  );
}
