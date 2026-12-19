# Security Policy

This is a static, dependency-free offline-capable PWA served over HTTPS by GitHub Pages. It has no backend, database, login, forms, cookies, or third-party scripts.

## Reporting a vulnerability

Please **do not** open a public issue. Report privately via
[GitHub Security Advisories](https://github.com/BentoExploit/nfc-social-ac/security/advisories/new).
You'll get a response as soon as possible.

## Hardening in place

- **Strict Content-Security-Policy** (`default-src 'none'`, self-only `script-src`, `style-src`, `font-src`, `manifest-src`, `worker-src 'self'`, `connect-src 'self'`; no inline JS, no `eval`)
- **Trusted Types enforced** (`require-trusted-types-for 'script'`, `trusted-types nfc-sw-policy`) — a single strict policy allowing only the exact literal `./sw.js` for `createScriptURL` (Service Worker registration), while all HTML/script DOM XSS sinks (`innerHTML`, `outerHTML`, `insertAdjacentHTML`, etc.) remain blocked
- **Hardened same-origin PWA Service Worker** (`sw.js`) — precaches only local static assets and self-hosted fonts; `fetch` handler strictly intercepts `GET` requests matching `self.location.origin` and caches only `basic` same-origin responses (never proxies or caches cross-origin traffic)
- **Clickjacking frame guard** — runtime frame-busting protection (GitHub Pages cannot send `frame-ancestors` headers)
- **Self-hosted fonts (`fonts/*.woff2`)** — zero third-party network requests, trackers, analytics, or cookies
- **Strict navigation & link hygiene** — HTTPS-only link allowlist, `rel="noopener noreferrer"`, and `no-referrer` policy
- **Scraper deterrence** — email address assembled at runtime rather than embedded in static HTML
- **Hardened `404.html`** — strict CSP with zero scripts, `base-uri 'none'`, and `form-action 'none'`
- **Repository protections** — `main` branch protected against force-push and deletion; secret scanning and push protection enabled
