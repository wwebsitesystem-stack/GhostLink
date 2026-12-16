/**
 * Site-wide shutdown notice.
 *
 * GhostLink is shut down. Cove has officially shut this site down and the new
 * site is textnexus.dev. This middleware answers every request at the edge
 * with the shutdown notice, so old deep links, notice pages and app files
 * cannot open the retired app.
 *
 * /sw.js passes through to the asset server: returning visitors may still
 * have the old proxy service worker registered, and that file has to load so
 * it can clear its caches and unregister itself.
 */

const SW_PATH = /\/sw\.js$/i;

function noticePage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cove has officially shut this site down</title>
    <meta name="description" content="Cove has officially shut this site down. Our new site is Textnexus.dev.">
    <meta name="robots" content="noindex, nofollow">
    <meta name="theme-color" content="#000000">
    <meta property="og:title" content="Cove has officially shut this site down">
    <meta property="og:description" content="Our new site is Textnexus.dev.">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="GhostLink">
    <meta name="twitter:card" content="summary">
    <meta name="twitter:title" content="Cove has officially shut this site down">
    <meta name="twitter:description" content="Our new site is Textnexus.dev.">
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2032%2032'%3E%3Crect%20width='32'%20height='32'%20rx='8'%20fill='%23000000'/%3E%3Cg%20fill='none'%20stroke='%236ecbff'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3E%3Crect%20x='6'%20y='8'%20width='20'%20height='16'%20rx='3'/%3E%3Cpath%20d='M6%2013h20'/%3E%3Cpath%20d='M11%2018h6'/%3E%3C/g%3E%3C/svg%3E">
    <style>
        :root {
            --bg: #000000; --surface: #0a0a0a; --border: #262626;
            --text: #ededed; --muted: #a1a1aa;
            --tone: #e2564a; --tone-soft: rgba(226, 86, 74, 0.1); --tone-line: rgba(226, 86, 74, 0.35);
            --accent: #6ecbff; --accent-line: rgba(110, 203, 255, 0.4);
        }
        * { box-sizing: border-box; }
        html, body { min-height: 100%; }
        body {
            margin: 0; background: var(--bg); color: var(--text);
            font-family: Inter, system-ui, -apple-system, "Segoe UI", sans-serif;
            -webkit-font-smoothing: antialiased;
            display: flex; flex-direction: column; position: relative; overflow-x: hidden;
        }
        body::before {
            content: ""; position: fixed; inset: 0; pointer-events: none;
            background:
                radial-gradient(760px 460px at 50% -12%, rgba(110, 203, 255, 0.08), transparent 70%),
                radial-gradient(620px 400px at 88% 108%, rgba(226, 86, 74, 0.09), transparent 72%);
        }
        a { color: inherit; }

        header.top {
            position: relative; display: flex; align-items: center; gap: 11px;
            padding: 18px 22px; border-bottom: 1px solid var(--border);
        }
        .mark {
            width: 32px; height: 32px; border-radius: 9px; border: 1px solid var(--border);
            background: var(--surface); display: grid; place-items: center; color: var(--accent);
        }
        .mark svg { width: 17px; height: 17px; stroke: currentColor; fill: none; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
        .brand { font-size: 13px; font-weight: 600; letter-spacing: -0.01em; }
        .brand small { display: block; font-size: 9.5px; font-weight: 500; color: var(--muted); letter-spacing: 0.14em; text-transform: uppercase; margin-top: 2px; }
        .mode-pill {
            margin-left: auto; display: inline-flex; align-items: center; gap: 7px;
            font-size: 9.5px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase;
            color: var(--tone); background: var(--tone-soft); border: 1px solid var(--tone-line);
            border-radius: 999px; padding: 5px 11px;
        }
        .mode-pill i { width: 6px; height: 6px; border-radius: 999px; background: currentColor; box-shadow: 0 0 8px currentColor; animation: pulse 2.4s ease-in-out infinite; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }

        main {
            position: relative; flex: 1; display: flex; align-items: center; justify-content: center;
            padding: 44px 22px 60px;
        }
        .card { width: 100%; max-width: 560px; }
        .glyph {
            width: 46px; height: 46px; border-radius: 13px; display: grid; place-items: center;
            border: 1px solid var(--tone-line); background: var(--tone-soft); color: var(--tone);
            margin-bottom: 20px;
        }
        .glyph svg { width: 22px; height: 22px; stroke: currentColor; fill: none; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
        h1 { margin: 0 0 14px; font-size: clamp(28px, 4.6vw, 38px); line-height: 1.14; letter-spacing: -0.028em; font-weight: 600; text-wrap: balance; }
        p.lede { margin: 0 0 26px; font-size: 15px; line-height: 1.7; color: var(--muted); max-width: 44ch; }
        p.lede a { color: var(--text); font-weight: 600; text-decoration: underline; text-decoration-color: var(--accent-line); text-underline-offset: 3px; transition: color .15s ease, text-decoration-color .15s ease; }
        p.lede a:hover { color: var(--accent); text-decoration-color: var(--accent); }
        .actions { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 26px; }
        .btn {
            display: inline-flex; align-items: center; gap: 8px; text-decoration: none;
            font-size: 13px; font-weight: 700; border-radius: 11px; padding: 11px 17px;
            border: 1px solid var(--border); background: var(--surface); color: var(--text);
            transition: border-color .15s ease, opacity .15s ease, transform .15s ease;
            font-family: inherit;
        }
        .btn:hover { border-color: #3a3a3a; }
        .btn.primary { background: var(--accent); color: #041018; border-color: var(--accent); box-shadow: 0 10px 30px -12px rgba(110, 203, 255, 0.55); }
        .btn.primary:hover { opacity: 0.92; transform: translateY(-1px); }
        .btn:focus-visible, p.lede a:focus-visible, footer a:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
        .btn svg { width: 15px; height: 15px; stroke: currentColor; fill: none; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }

        footer {
            position: relative; border-top: 1px solid var(--border); padding: 15px 22px;
            font-size: 11px; color: var(--muted); display: flex; gap: 10px; flex-wrap: wrap; align-items: center;
        }
        footer a { color: var(--text); text-decoration: none; }
        footer a:hover { text-decoration: underline; text-underline-offset: 2px; }
        footer .spacer { margin-left: auto; font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 10px; }

        @media (max-width: 520px) {
            header.top { padding: 15px 16px; }
            main { padding: 34px 16px 44px; }
            footer { padding: 14px 16px; }
        }
        @media (prefers-reduced-motion: reduce) {
            .mode-pill i { animation: none; }
            * { transition: none !important; }
        }
    </style>
</head>
<body>
    <header class="top">
        <span class="mark" aria-hidden="true">
            <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18"/><path d="M7 14h5"/></svg>
        </span>
        <span class="brand">GhostLink<small>Proxy browser</small></span>
        <span class="mode-pill"><i></i> Shut down</span>
    </header>

    <main>
        <div class="card">
            <div class="glyph" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M18.4 6.6a9 9 0 1 1-12.8 0"/><path d="M12 2v10"/></svg>
            </div>
            <h1>Cove has officially shut this site down.</h1>
            <p class="lede">Our new site is <a href="https://textnexus.dev">Textnexus.dev</a>.</p>
            <div class="actions">
                <a class="btn primary" href="https://textnexus.dev">
                    Visit Textnexus.dev
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
                </a>
            </div>
        </div>
    </main>

    <footer>
        <span>GhostLink is now closed.</span>
        <a class="spacer" href="https://textnexus.dev">textnexus.dev</a>
    </footer>
</body>
</html>`;
}

export async function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);

  if (SW_PATH.test(url.pathname)) return next();

  const html = noticePage();
  return new Response(request.method === "HEAD" ? null : html, {
    status: 410,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "x-ghostlink-status": "shut-down"
    }
  });
}
