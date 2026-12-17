/**
 * Site-wide redirect.
 *
 * GhostLink is shut down. Cove has officially shut this site down and the new
 * site is textnexus.dev. Every request to this project, including the old
 * personal subdomains, gets a permanent redirect to textnexus.dev.
 *
 * /sw.js passes through to the asset server: returning visitors may still
 * have the old proxy service worker registered, and that file has to load so
 * it can clear its caches and unregister itself.
 */

const SW_PATH = /\/sw\.js$/i;
const TARGET = "https://textnexus.dev/";

export async function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);

  if (SW_PATH.test(url.pathname)) return next();

  return new Response(null, {
    status: 301,
    headers: {
      location: TARGET,
      "cache-control": "no-store",
      "x-ghostlink-status": "redirected"
    }
  });
}
