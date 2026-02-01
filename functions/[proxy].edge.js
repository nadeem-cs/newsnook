/**
 * Launch Edge Proxy – Personalize init, URL rewrite, cookies, cache-control.
 * Deploy this as an Edge Function in Contentstack Launch.
 */
import Personalize from "@contentstack/personalize-edge-sdk";

const projectUid = process.env.NEXT_PUBLIC_CONTENTSTACK_PERSONALIZE_PROJECT_UID;
const edgeApiUrl = process.env.NEXT_PUBLIC_CONTENTSTACK_EDGE_API_URL;

export async function onRequest(context) {
  const { request, next } = context;
  if (edgeApiUrl) {
    Personalize.setEdgeApiUrl(edgeApiUrl);
  }
  const sdk = await Personalize.init(projectUid, { request });
  const response = await next();
  sdk.addStateToResponse(response);
  response.headers.set("cache-control", "no-store");
  return response;
}
