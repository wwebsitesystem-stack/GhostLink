# GhostLink

> **GhostLink is shut down.** Cove has officially shut this site down.
> Our new site is [Textnexus.dev](https://textnexus.dev).

This repository is the retired GhostLink site. Every page shows the shutdown
notice and sends visitors to [textnexus.dev](https://textnexus.dev).

- `index.html` and `404.html` hold the shutdown notice.
- `functions/_middleware.js` serves the same notice at the edge for every path
  except `sw.js`.
- `sw.js` retires the old proxy service worker and clears its caches.
- Every other HTML page is a small redirect to the root notice.
