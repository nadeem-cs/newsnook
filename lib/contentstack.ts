// Importing Contentstack SDK and specific types for region and query operations
import contentstack, { QueryOperation } from "@contentstack/delivery-sdk";

// Importing Contentstack Live Preview utilities and stack SDK 
import ContentstackLivePreview, { IStackSdk } from "@contentstack/live-preview-utils";

// Importing type definitions
import { Page, Article, Category, Digest, DigestSection } from "./types";

// helper functions from private package to retrieve Contentstack endpoints in a convienient way
import { getContentstackEndpoints, getRegionForString } from "@timbenniks/contentstack-endpoints";

export const isPreview = process.env.NEXT_PUBLIC_CONTENTSTACK_PREVIEW === "true";

// Set the region by string value from environment variables
const region = getRegionForString(process.env.NEXT_PUBLIC_CONTENTSTACK_REGION as string)

// object with all endpoints for region.
const endpoints = getContentstackEndpoints(region, true)

export const stack = contentstack.stack({
  // Setting the API key from environment variables
  apiKey: process.env.NEXT_PUBLIC_CONTENTSTACK_API_KEY as string,

  // Setting the delivery token from environment variables
  deliveryToken: process.env.NEXT_PUBLIC_CONTENTSTACK_DELIVERY_TOKEN as string,

  // Setting the environment based on environment variables
  environment: process.env.NEXT_PUBLIC_CONTENTSTACK_ENVIRONMENT as string,

  // Setting the region
  // if the region doesnt exist, fall back to a custom region given by the env vars
  // for internal testing purposes at Contentstack we look for a custom region in the env vars, you do not have to do this.
  region: region ? region : process.env.NEXT_PUBLIC_CONTENTSTACK_REGION as any,

  // Setting the host for content delivery based on the region or environment variables
  // This is done for internal testing purposes at Contentstack, you can omit this if you have set a region above.
  host: process.env.NEXT_PUBLIC_CONTENTSTACK_CONTENT_DELIVERY || endpoints && endpoints.contentDelivery,

  live_preview: {
    // Enabling live preview if specified in environment variables
    enable: process.env.NEXT_PUBLIC_CONTENTSTACK_PREVIEW === 'true',

    // Setting the preview token from environment variables
    preview_token: process.env.NEXT_PUBLIC_CONTENTSTACK_PREVIEW_TOKEN,

    // Setting the host for live preview based on the region
    // for internal testing purposes at Contentstack we look for a custom host in the env vars, you do not have to do this.
    host: process.env.NEXT_PUBLIC_CONTENTSTACK_PREVIEW_HOST || endpoints && endpoints.preview
  }
});

// Initialize live preview functionality
export function initLivePreview() {
  ContentstackLivePreview.init({
    ssr: false, // Disabling server-side rendering for live preview
    enable: process.env.NEXT_PUBLIC_CONTENTSTACK_PREVIEW === 'true', // Enabling live preview if specified in environment variables
    mode: "builder", // Setting the mode to "builder" for visual builder
    stackSdk: stack.config as IStackSdk, // Passing the stack configuration
    stackDetails: {
      apiKey: process.env.NEXT_PUBLIC_CONTENTSTACK_API_KEY as string, // Setting the API key from environment variables
      environment: process.env.NEXT_PUBLIC_CONTENTSTACK_ENVIRONMENT as string, // Setting the environment from environment variables
    },
    clientUrlParams: {
      // Setting the client URL parameters for live preview
      // for internal testing purposes at Contentstack we look for a custom host in the env vars, you do not have to do this.
      host: process.env.NEXT_PUBLIC_CONTENTSTACK_CONTENT_APPLICATION || endpoints && endpoints.application
    },
    editButton: {
      enable: true, // Enabling the edit button for live preview
      exclude: ["outsideLivePreviewPortal"] // Excluding the edit button from the live preview portal
    },
  });
}
// Function to fetch page data based on the URL
export async function getPage(url: string) {
  const result = await stack
    .contentType("page")
    .entry()
    .query()
    .where("url", QueryOperation.EQUALS, url)
    .find<Page>();

  if (result.entries) {
    const entry = result.entries[0];
    if (isPreview) {
      contentstack.Utils.addEditableTags(entry, "page", true);
    }
    return entry;
  }
}

/** Apply variant to Entries when provided (for Personalize). */
function entriesWithVariant(
  contentTypeUid: string,
  variantAlias?: string | null
) {
  const entries = stack.contentType(contentTypeUid).entry();
  if (variantAlias) return entries.variants(variantAlias);
  return entries;
}

export async function getArticle(
  slug: string,
  variantAlias?: string | null
): Promise<Article | undefined> {
  const result = await entriesWithVariant("article", variantAlias)
    .query()
    .where("slug", QueryOperation.EQUALS, slug)
    .find<Article>();
  const entry = result.entries?.[0];
  if (entry && isPreview) {
    contentstack.Utils.addEditableTags(entry, "article", true);
  }
  return entry;
}

export async function getCategory(
  slug: string,
  variantAlias?: string | null
): Promise<Category | undefined> {
  const result = await entriesWithVariant("category", variantAlias)
    .query()
    .where("slug", QueryOperation.EQUALS, slug)
    .find<Category>();
  const entry = result.entries?.[0];
  if (entry && isPreview) {
    contentstack.Utils.addEditableTags(entry, "category", true);
  }
  return entry;
}

/** Include article references inside digest sections (group: sections[].section.article). */
function digestEntriesWithReferences(
  variantAlias?: string | null
) {
  const entries = entriesWithVariant("digest", variantAlias);
  return entries.includeReference("sections.section.article");
}

/** Normalize API response to Article with uid/slug at top level (handles wrapped, array, or alternate keys). */
function normalizeArticle(raw: unknown, fallbackUid?: string): Article | null {
  if (raw == null) return null;
  if (Array.isArray(raw) && raw.length > 0) return normalizeArticle(raw[0], fallbackUid);
  if (typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;
  const entry = (obj.entry != null && typeof obj.entry === "object" ? obj.entry : obj) as Record<string, unknown>;
  const uid = (entry.uid as string) ?? (obj.uid as string) ?? fallbackUid;
  if (!uid) return null;
  const slug = (entry.slug as string) ?? (obj.slug as string);
  const title = (entry.title as string) ?? (obj.title as string) ?? "";
  const normalized: Article = {
    ...(typeof entry === "object" && entry !== null ? entry : obj),
    uid,
    title,
  } as Article;
  if (slug != null) normalized.slug = slug;
  return normalized;
}

/** Fetch a single article by UID (for expanding digest section references or article page when path is UID). */
export async function getArticleByUid(
  uid: string,
  variantAlias?: string | null
): Promise<Article | undefined> {
  try {
    let entryApi = stack.contentType("article").entry(uid);
    if (variantAlias) entryApi = entryApi.variants(variantAlias);
    const entry = await entryApi.fetch<Article>();
    if (!entry) return undefined;
    if (isPreview) {
      contentstack.Utils.addEditableTags(entry, "article", true);
    }
    const article = normalizeArticle(entry, uid);
    return article ?? undefined;
  } catch {
    return undefined;
  }
}

/** Minimal article for fallback when full fetch fails; has uid so link works. */
function minimalArticle(uid: string): Article {
  return { uid, title: "Article" };
}

/** Normalize section from item – Contentstack may return { section: {...} } or the section object directly. */
function getSectionFromItem(item: { section?: DigestSection } | DigestSection): DigestSection | null {
  if (!item || typeof item !== "object") return null;
  const section = (item as { section?: DigestSection }).section ?? (item as DigestSection);
  return section && typeof section === "object" ? section : null;
}

/** Contentstack can return article ref as string, { uid }, or array [{ uid, _content_type_uid }]. Return single ref object or null. */
function getArticleRefSingle(ref: unknown): { uid: string } | Record<string, unknown> | null {
  if (ref == null) return null;
  if (Array.isArray(ref) && ref.length > 0) {
    const first = ref[0];
    if (typeof first === "string") return { uid: first };
    if (first && typeof first === "object") return first as Record<string, unknown>;
    return null;
  }
  if (typeof ref === "string") return { uid: ref };
  if (typeof ref === "object" && ref !== null) return ref as Record<string, unknown>;
  return null;
}

function getRefUid(ref: unknown): string | null {
  const single = getArticleRefSingle(ref);
  if (!single || typeof single !== "object") return null;
  return "uid" in single && typeof single.uid === "string" ? single.uid : null;
}

/** If digest sections have article as UID string/object only, fetch full article and attach. Clones digest so mutations persist (API response may be frozen). */
async function expandDigestSectionArticles(
  digest: Digest | undefined,
  variantAlias?: string | null
): Promise<Digest | undefined> {
  if (!digest?.sections?.length) return digest;
  const sections = digest.sections;
  const hasSectionKey = (item: (typeof sections)[0]) => (item as { section?: DigestSection }).section !== undefined;
  const clonedSections = sections.map((item) => {
    const section = getSectionFromItem(item);
    const sectionCopy: DigestSection = section ? { ...section } : {};
    return hasSectionKey(item) ? ({ section: sectionCopy } as (typeof sections)[0]) : (sectionCopy as (typeof sections)[0]);
  });
  const out: Digest = { ...digest, sections: clonedSections };
  for (let i = 0; i < clonedSections.length; i++) {
    const section = getSectionFromItem(clonedSections[i]);
    if (!section) continue;
    const ref = section.article;
    const refSingle = getArticleRefSingle(ref);
    const uid = getRefUid(ref);
    const alreadyExpanded = refSingle && typeof refSingle === "object" && "title" in refSingle && refSingle.title != null;
    if (alreadyExpanded && refSingle) {
      const normalized = normalizeArticle(refSingle, uid ?? undefined);
      if (normalized) (section as { article?: Article }).article = normalized;
      continue;
    }
    if (uid) {
      const article = await getArticleByUid(uid, variantAlias);
      (section as { article?: Article }).article = article ?? minimalArticle(uid);
    }
  }
  return out;
}

export async function getDigest(
  slug: string,
  variantAlias?: string | null
): Promise<Digest | undefined> {
  const result = await digestEntriesWithReferences(variantAlias)
    .query()
    .where("slug", QueryOperation.EQUALS, slug)
    .find<Digest>();
  let entry = result.entries?.[0];
  entry = await expandDigestSectionArticles(entry, variantAlias);
  if (entry && isPreview) {
    contentstack.Utils.addEditableTags(entry, "digest", true);
  }
  return entry;
}

/** Return YYYY-MM-DD for a digest date (supports "YYYY-MM-DD" or ISO string). */
function digestDateToYYYYMMDD(dateStr: string | undefined): string | null {
  if (!dateStr || typeof dateStr !== "string") return null;
  const trimmed = dateStr.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;
  const d = new Date(trimmed);
  if (Number.isNaN(d.getTime())) return null;
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Get today's date as YYYY-MM-DD (UTC). */
function getTodayUTC(): string {
  const d = new Date();
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/**
 * Fetch all digests for today's date (UTC). Use this for the home page to show every digest scheduled for today.
 * Returns [] on error or when API returns a non-array (e.g. keyed object).
 */
export async function getDigestsForToday(
  variantAlias?: string | null
): Promise<Digest[]> {
  try {
    const today = getTodayUTC();
    const result = await digestEntriesWithReferences(variantAlias)
      .query()
      .orderByDescending("date")
      .limit(31)
      .find<Digest>();
    let entries = result.entries ?? [];
    if (!Array.isArray(entries) && entries != null && typeof entries === "object") {
      entries = Object.values(entries) as Digest[];
    }
    if (!Array.isArray(entries)) return [];
    const forToday = entries.filter((e) => e && digestDateToYYYYMMDD(e.date) === today);
    const digests: Digest[] = [];
    for (const entry of forToday) {
      try {
        let digest = await expandDigestSectionArticles(entry, variantAlias);
        if (digest) {
          if (isPreview) contentstack.Utils.addEditableTags(digest, "digest", true);
          digests.push(digest);
        }
      } catch {
        // skip this digest on expand error
      }
    }
    return digests;
  } catch {
    return [];
  }
}

/**
 * Fetch all digests for a given date (UTC). dateStr must be YYYY-MM-DD.
 * Returns [] on error or invalid date.
 */
export async function getDigestsForDate(
  dateStr: string,
  variantAlias?: string | null
): Promise<Digest[]> {
  const target = digestDateToYYYYMMDD(dateStr);
  if (!target) return [];
  try {
    const result = await digestEntriesWithReferences(variantAlias)
      .query()
      .orderByDescending("date")
      .limit(31)
      .find<Digest>();
    let entries = result.entries ?? [];
    if (!Array.isArray(entries) && entries != null && typeof entries === "object") {
      entries = Object.values(entries) as Digest[];
    }
    if (!Array.isArray(entries)) return [];
    const forDate = entries.filter((e) => e && digestDateToYYYYMMDD(e.date) === target);
    const digests: Digest[] = [];
    for (const entry of forDate) {
      try {
        let digest = await expandDigestSectionArticles(entry, variantAlias);
        if (digest) {
          if (isPreview) contentstack.Utils.addEditableTags(digest, "digest", true);
          digests.push(digest);
        }
      } catch {
        // skip this digest on expand error
      }
    }
    return digests;
  } catch {
    return [];
  }
}

/** Single digest for today (first match). Prefer getDigestsForToday for the home page. */
export async function getDigestForToday(
  variantAlias?: string | null
): Promise<Digest | undefined> {
  const digests = await getDigestsForToday(variantAlias);
  return digests[0];
}

/** Latest digest by date (any day). Prefer getDigestForToday for the home page. */
export async function getLatestDigest(
  variantAlias?: string | null
): Promise<Digest | undefined> {
  const result = await digestEntriesWithReferences(variantAlias)
    .query()
    .orderByDescending("date")
    .limit(1)
    .find<Digest>();
  let entry = result.entries?.[0];
  entry = await expandDigestSectionArticles(entry, variantAlias);
  if (entry && isPreview) {
    contentstack.Utils.addEditableTags(entry, "digest", true);
  }
  return entry;
}

export async function getArticlesByCategory(
  categoryUid: string,
  variantAlias?: string | null
): Promise<Article[]> {
  const result = await entriesWithVariant("article", variantAlias)
    .query()
    .where("category.uid", QueryOperation.EQUALS, categoryUid)
    .find<Article>();
  const entries = result.entries ?? [];
  if (isPreview) {
    entries.forEach((e) => contentstack.Utils.addEditableTags(e, "article", true));
  }
  return entries;
}

export async function getCategories(
  variantAlias?: string | null
): Promise<Category[]> {
  const result = await entriesWithVariant("category", variantAlias)
    .query()
    .find<Category>();
  const entries = result.entries ?? [];
  if (isPreview) {
    entries.forEach((e) => contentstack.Utils.addEditableTags(e, "category", true));
  }
  return entries;
}