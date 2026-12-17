# GhostLink

> **GhostLink is shut down.** Cove has officially shut this site down.
> Our new site is [Textnexus.dev](https://textnexus.dev).

This repository is the retired GhostLink site. Every request, including the
old personal subdomains, now redirects to [textnexus.dev](https://textnexus.dev).

- `functions/_middleware.js` sends the redirect at the edge for every path
  except `sw.js`.
- `sw.js` retires the old proxy service worker and clears its caches.
