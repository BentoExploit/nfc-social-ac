# Security Policy

This is a static, dependency-free site served over HTTPS by GitHub Pages. It has no backend, database, login, forms, cookies or third-party scripts.

## Reporting a vulnerability

Please **do not** open a public issue. Report privately via
[GitHub Security Advisories](https://github.com/BentoExploit/nfc-social-ac/security/advisories/new).
You'll get a response as soon as possible.

## Hardening in place

- Strict Content-Security-Policy (`default-src 'none'`, self-only scripts/styles/fonts, no inline JS, no `eval`)
- Trusted Types enforced (`require-trusted-types-for 'script'`) to block DOM XSS sinks
- Frame guard against clickjacking (GitHub Pages can't send `frame-ancestors` headers)
- Self-hosted fonts — zero third-party requests, trackers or cookies
- HTTPS-only link allowlist, `rel="noopener noreferrer"`, `no-referrer` policy
- Email address assembled at runtime to deter scrapers
- `main` branch protected against force-push and deletion; secret scanning + push protection enabled
