# Security Notes — Collègue MCP Website

Last audit: 2026-02-07

## Architecture

- **Rendering**: 100% SSG (Static Site Generation) via `generateStaticParams`
- **Server Actions**: None
- **Route Handlers**: None
- **Remote Images**: None (only local `/logo.png`)
- **Hosting**: Netlify (static deployment)

## Known CVEs — Risk Accepted

### GHSA-h25m-26qc-wcjf (HIGH) — Next.js DoS via Server Components

- **Affected**: Next.js 13.x–16.x
- **Fix**: Next.js >= 15.0.8
- **Our version**: 14.2.35
- **Decision**: Risk accepted — not exploitable
- **Justification**: The vulnerability targets Server Function endpoints (Server Actions, Route Handlers). Our site is 100% statically generated with no server-side endpoints exposed in production. There is no attack surface.
- **Action required if**: The site adds SSR, Server Actions, or Route Handlers → upgrade to Next.js 15+ immediately.

### CVE-2025-59471 (MEDIUM) — Next.js Image Optimizer DoS

- **Affected**: Next.js self-hosted apps using `remotePatterns`
- **Our version**: 14.2.35
- **Decision**: Risk accepted — not applicable
- **Justification**: No remote images used. Site is hosted on Netlify (not self-hosted).

### PostCSS CVEs (MEDIUM) — CVE-2021-23382, CVE-2021-23368, CVE-2023-44270

- **Decision**: Already patched
- **Installed version**: postcss 8.5.6 (root), 8.4.31 (via next)
- **All CVEs fixed in**: postcss >= 8.4.31
