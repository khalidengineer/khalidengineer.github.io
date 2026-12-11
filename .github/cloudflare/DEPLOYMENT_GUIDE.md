# Cloudflare Protection Layer Deployment Guide (Zero-Migration)

Because `khalidengineer.github.io` is hosted on **GitHub Pages** (`Server: GitHub.com`), GitHub does not allow custom `.htaccess`, `nginx.conf`, `web.config`, custom HTTP security headers (like `X-Frame-Options` or `frame-ancestors`), edge rate limiting, or server-side hotlink protection natively.

Adding **Cloudflare** in front of GitHub Pages gives full enterprise edge security **without migrating hosting**.

## Option A: Custom Domain on Cloudflare + GitHub Pages (Recommended)
1. Point a custom domain (e.g., `khalidengineer.com`) in Cloudflare DNS via **proxied (Orange Cloud) `CNAME` -> `khalidengineer.github.io`** (or GitHub Pages apex A records), and set the custom domain in GitHub Repository -> Settings -> Pages.
2. In Cloudflare **SSL/TLS -> Overview**, set encryption mode to **Full (strict)** and enable **Always Use HTTPS**.
3. In Cloudflare **Security -> Bots**, enable **Bot Fight Mode** and **Block AI Bots / Scrapers** (keeping verified search bots like Googlebot and Bingbot allowed).
4. In Cloudflare **Scrape Shield**, enable **Hotlink Protection** (disable Email Obfuscation if you want direct `mailto:` links fast without Cloudflare JS injection).
5. Apply the WAF Custom Rules, Rate Limiting Rules, and HTTP Response Header Transform Rules from `.github/cloudflare/cloudflare-rules.json` — OR deploy `.github/cloudflare/cloudflare-worker.js` as a Cloudflare Worker bound to `*yourdomain.com/*`.

## Option B: Keep `khalidengineer.github.io` Subdomain Only
- Note that `*.github.io` DNS is controlled by GitHub, so Cloudflare cannot proxy `khalidengineer.github.io` directly unless a custom domain is attached.
- Without Cloudflare, GitHub Pages still provides:
  - HTTPS + `Strict-Transport-Security: max-age=31556952`
  - Automatic `404` blocking on `.git/` and `.github/`
  - Static HTML `<meta http-equiv="Content-Security-Policy">`, `<meta name="referrer">`, `robots.txt` AI crawler rules, and minified frontend anti-clone protections (`assets/js/shield.min.js`).
