import type { Article, Category } from "@/lib/types";

/** Dummy articles for featured / related sections when no CMS content exists */
export const DUMMY_ARTICLES: Article[] = [
  {
    uid: "dummy-1",
    slug: "getting-started-with-your-digest",
    title: "Getting started with your digest",
    description:
      "Learn how to get the most out of your daily digest and customize your reading experience.",
    publish_details: { environment: "", locale: "en-us", time: new Date().toISOString(), user: "" },
  },
  {
    uid: "dummy-2",
    slug: "top-stories-this-week",
    title: "Top stories this week",
    description:
      "A roundup of the most read and shared stories across technology, business, and culture.",
    publish_details: { environment: "", locale: "en-us", time: new Date().toISOString(), user: "" },
  },
  {
    uid: "dummy-3",
    slug: "how-we-curate-your-news",
    title: "How we curate your news",
    description:
      "Our editors pick the stories that matter so you spend less time scrolling and more time reading.",
    publish_details: { environment: "", locale: "en-us", time: new Date().toISOString(), user: "" },
  },
];

/** Dummy category links for "Browse by category" when CMS categories are empty */
export const DUMMY_CATEGORIES: Pick<Category, "uid" | "title" | "slug">[] = [
  { uid: "tech", title: "Technology", slug: "technology" },
  { uid: "business", title: "Business", slug: "business" },
  { uid: "culture", title: "Culture", slug: "culture" },
];

/** Trending / Most Read list item (headline + link) */
export type DummyFeedItem = Readonly<{ title: string; href: string }>;

/** Trending Now – left sidebar (dummy) */
export const DUMMY_TRENDING: DummyFeedItem[] = [
  { title: "AI regulation talks reach key milestone", href: "/article/getting-started-with-your-digest" },
  { title: "Markets rally on Fed rate decision", href: "/article/top-stories-this-week" },
  { title: "New climate pact signed by 40 nations", href: "/article/how-we-curate-your-news" },
  { title: "Tech giants report record earnings", href: "/article/getting-started-with-your-digest" },
  { title: "Healthcare reform bill passes first vote", href: "/article/top-stories-this-week" },
];

/** Most Read – right sidebar (dummy) */
export const DUMMY_MOST_READ: DummyFeedItem[] = [
  { title: "Getting started with your digest", href: "/article/getting-started-with-your-digest" },
  { title: "Top stories this week", href: "/article/top-stories-this-week" },
  { title: "How we curate your news", href: "/article/how-we-curate-your-news" },
];

/** Quote of the Day (dummy) */
export const DUMMY_QUOTE = {
  text: "The only way to do great work is to love what you do.",
  author: "Steve Jobs",
} as const;

/** Editors' Picks – left sidebar (dummy) */
export const DUMMY_EDITORS_PICKS: DummyFeedItem[] = [
  { title: "The future of remote work in 2025", href: "/article/getting-started-with-your-digest" },
  { title: "Sustainable tech: what's next", href: "/article/top-stories-this-week" },
  { title: "Breakthrough in renewable energy", href: "/article/how-we-curate-your-news" },
];

/** Weather Snapshot – right sidebar (dummy) */
export const DUMMY_WEATHER = {
  location: "New York",
  temp: "72°F",
  condition: "Partly cloudy",
  high: "76°",
  low: "65°",
} as const;

/** Market Snapshot – right sidebar (dummy) */
export const DUMMY_MARKET = {
  indices: [
    { name: "S&P 500", value: "5,234.18", change: "+0.42%" },
    { name: "NASDAQ", value: "16,432.10", change: "+0.28%" },
    { name: "DOW", value: "39,876.23", change: "-0.15%" },
  ],
} as const;

/** Upcoming Events – right sidebar (dummy) */
export const DUMMY_EVENTS: ReadonlyArray<{ title: string; date: string; time?: string }> = [
  { title: "Tech Summit 2025", date: "Feb 15", time: "9:00 AM" },
  { title: "Earnings call: Acme Corp", date: "Feb 18", time: "4:00 PM" },
  { title: "Federal Reserve meeting", date: "Feb 22" },
];

const DUMMY_SLUGS = new Set(DUMMY_ARTICLES.map((a) => a.slug).filter(Boolean) as string[]);

export function getDummyArticleBySlug(slug: string): Article | null {
  if (!DUMMY_SLUGS.has(slug)) return null;
  return DUMMY_ARTICLES.find((a) => a.slug === slug) ?? null;
}
