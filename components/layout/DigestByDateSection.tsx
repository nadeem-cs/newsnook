"use client";

import { useRouter, useSearchParams } from "next/navigation";

function todayYYYYMMDD(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

const sectionHeader =
  "text-xs font-semibold uppercase tracking-widest text-muted-foreground px-4 py-3 border-l-4 border-primary bg-muted/30 rounded-tr-md";
const sectionCard =
  "flex-shrink-0 mx-3 mt-3 rounded-lg border border-border bg-card overflow-hidden shadow-sm first:mt-0";

export function DigestByDateSection() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const digestDateParam = searchParams.get("digestDate");
  const date = digestDateParam && /^\d{4}-\d{2}-\d{2}$/.test(digestDateParam)
    ? digestDateParam
    : todayYYYYMMDD();

  function handleDateChange(newDate: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (newDate === todayYYYYMMDD()) {
      params.delete("digestDate");
    } else {
      params.set("digestDate", newDate);
    }
    const query = params.toString();
    router.push(query ? `/?${query}` : "/");
  }

  return (
    <section className={sectionCard} aria-label="Digests by date">
      <h2 className={sectionHeader}>Digests by date</h2>
      <div className="p-3 border-t border-border/60">
        <label htmlFor="digest-date-picker" className="sr-only">
          Choose date
        </label>
        <input
          id="digest-date-picker"
          type="date"
          value={date}
          onChange={(e) => handleDateChange(e.target.value)}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          aria-label="Choose date to view digests"
        />
      </div>
    </section>
  );
}
