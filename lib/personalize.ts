/** Query param name for passing Personalize variant from edge to app. */
export const VARIANT_QUERY_PARAM = "cs_personalize_variant";

/**
 * Reads variant alias from URL search params (e.g. from Launch Edge Proxy).
 */
export function getVariantAliasFromSearchParams(
  searchParams: Record<string, string | string[] | undefined> | null
): string | null {
  if (!searchParams) return null;
  const raw = searchParams[VARIANT_QUERY_PARAM];
  if (typeof raw === "string" && raw) return raw;
  if (Array.isArray(raw) && raw[0]) return raw[0];
  return null;
}
