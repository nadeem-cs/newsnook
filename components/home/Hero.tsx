import Link from "next/link";

type HeroProps = Readonly<{
  /** Optional CTA label; if not set, no CTA button is shown */
  ctaLabel?: string;
  ctaHref?: string;
}>;

export function Hero({ ctaLabel = "Today's digest", ctaHref = "/" }: HeroProps) {
  return (
    <section
      className="w-full py-16 px-4 text-center"
      style={{
        background: "var(--hero-bg)",
        color: "var(--hero-foreground)",
      }}
    >
      <div className="container max-w-4xl mx-auto space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
          Your daily news digest
        </h1>
        <p className="text-lg opacity-90 max-w-2xl mx-auto">
          Curated stories in one place. Catch up on what matters.
        </p>
        {ctaLabel && ctaHref && (
          <div className="pt-2">
            <Link
              href={ctaHref}
              className="inline-flex items-center justify-center rounded-md text-sm font-medium h-10 px-6 bg-white text-[var(--hero-bg)] hover:bg-white/90 transition-colors"
            >
              {ctaLabel}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
