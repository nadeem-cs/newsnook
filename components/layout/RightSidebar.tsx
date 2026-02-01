import { Suspense } from "react";
import Link from "next/link";
import {
  DUMMY_MOST_READ,
  DUMMY_WEATHER,
  DUMMY_MARKET,
  DUMMY_EVENTS,
} from "@/data/dummy";
import { DigestByDateSection } from "@/components/layout/DigestByDateSection";
import { NewsletterSubscribeModal } from "@/components/newsletter/NewsletterSubscribeModal";

const sectionHeader =
  "text-xs font-semibold uppercase tracking-widest text-muted-foreground px-4 py-3 border-l-4 border-primary bg-muted/30 rounded-tr-md";
const sectionCard = "flex-shrink-0 mx-3 mt-3 rounded-lg border border-border bg-card overflow-hidden shadow-sm first:mt-0";
const linkItem =
  "flex-shrink-0 px-4 py-2.5 text-sm text-foreground hover:bg-accent hover:text-accent-foreground border-t border-border/60 transition-colors line-clamp-2 first:border-t-0";

function DigestByDateSectionFallback() {
  return (
    <section className={sectionCard} aria-label="Digests by date">
      <h2 className={sectionHeader}>Digests by date</h2>
      <div className="p-3 border-t border-border/60">
        <div className="w-full rounded-md border border-input bg-muted/50 px-3 py-2 text-sm text-muted-foreground h-9 animate-pulse" />
      </div>
    </section>
  );
}

export function RightSidebar() {
  return (
    <aside
      className="flex-shrink-0 w-56 lg:w-72 h-full border-l border-border bg-muted/10 flex flex-col overflow-hidden py-3"
      aria-label="Right sidebar"
    >
      <Suspense fallback={<DigestByDateSectionFallback />}>
        <DigestByDateSection />
      </Suspense>
      <NewsletterSubscribeModal />
      <section className={sectionCard} aria-label="Most Read">
        <h2 className={sectionHeader}>Most Read</h2>
        <nav className="flex flex-col overflow-hidden" aria-label="Most read stories">
          {DUMMY_MOST_READ.map((item) => (
            <Link key={`${item.href}-${item.title}`} href={item.href} className={linkItem}>
              {item.title}
            </Link>
          ))}
        </nav>
      </section>

      <section className={sectionCard} aria-label="Weather">
        <h2 className={sectionHeader}>Weather Snapshot</h2>
        <div className="p-4 pt-2 space-y-1 text-sm border-t border-border/60">
          <p className="font-medium text-foreground">{DUMMY_WEATHER.location}</p>
          <p className="text-2xl font-semibold text-foreground">{DUMMY_WEATHER.temp}</p>
          <p className="text-muted-foreground">{DUMMY_WEATHER.condition}</p>
          <p className="text-xs text-muted-foreground">
            H: {DUMMY_WEATHER.high} L: {DUMMY_WEATHER.low}
          </p>
        </div>
      </section>

      <section className={sectionCard} aria-label="Markets">
        <h2 className={sectionHeader}>Market Snapshot</h2>
        <div className="p-4 pt-2 space-y-2 text-sm border-t border-border/60">
          {DUMMY_MARKET.indices.map((row) => (
            <div key={row.name} className="flex justify-between gap-2">
              <span className="text-muted-foreground truncate">{row.name}</span>
              <span className="text-foreground tabular-nums shrink-0">
                {row.value}
                <span
                  className={
                    row.change.startsWith("+")
                      ? "text-green-600 dark:text-green-400 ml-1"
                      : "text-red-600 dark:text-red-400 ml-1"
                  }
                >
                  {row.change}
                </span>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className={sectionCard} aria-label="Upcoming events">
        <h2 className={sectionHeader}>Upcoming Events</h2>
        <ul className="border-t border-border/60">
          {DUMMY_EVENTS.map((event) => (
            <li
              key={`${event.title}-${event.date}`}
              className="px-4 py-2.5 text-sm border-t border-border/50 first:border-t-0"
            >
              <span className="font-medium text-foreground block line-clamp-2">
                {event.title}
              </span>
              <span className="text-xs text-muted-foreground">
                {event.date}
                {event.time ? ` · ${event.time}` : ""}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
