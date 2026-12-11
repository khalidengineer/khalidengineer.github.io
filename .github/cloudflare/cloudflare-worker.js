/**
 * Cloudflare Security Worker — Edge Protection Layer for Static GitHub Pages Origin
 * © 2026 Mohammad Khalid (MD Khalid) | https://khalidengineer.github.io/
 *
 * Capabilities:
 *   1. Enforces strict HTTP security headers (CSP with frame-ancestors, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy).
 *   2. Restricts HTTP methods to GET, HEAD, OPTIONS (blocks TRACE, TRACK, PUT, DELETE, PATCH).
 *   3. Blocks probing of sensitive/dev paths (.git, .env, .map, .bak, .sql, wp-*, .github, etc.).
 *   4. Blocks AI training & aggressive scraping user-agents at the edge while allowing Googlebot & Bingbot.
 *   5. Enforces Hotlink Protection on /assets/images/* and /assets/videos/* (without breaking direct visits or search previews).
 *   6. Logs security blocks without exposing visitor PII or raw IP addresses.
 */

const ALLOWED_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

const BLOCKED_PATH_PATTERNS = [
  /^\/\.(git|github|env|htaccess|htpasswd|vscode|idea)/i,
  /\.(map|bak|old|orig|sql|sqlite|db|log|ini|conf|yml|yaml|ts|lock)$/i,
  /^\/(package\.json|tsconfig\.json|wp-login\.php|wp-admin|xmlrpc\.php|server-status|phpinfo\.php)/i,
  /^\/static(?:%20|\s)name/i
];

const BLOCKED_AI_SCRAPER_UA = /(GPTBot|ChatGPT-User|OAI-SearchBot|ClaudeBot|Claude-Web|anthropic-ai|Google-Extended|Bytespider|CCBot|Amazonbot|Applebot-Extended|Meta-ExternalAgent|Meta-ExternalFetcher|PerplexityBot|cohere-ai|Diffbot|Omgilibot|YouBot|Timpibot|AI2Bot|ImagesiftBot|Scrapy|HTTrack|WebCopier|SiteSucker|Teleport|Offline Explorer|python-requests|curl\/|wget\/)/i;

const ALLOWED_BOT_UA = /(Googlebot|Bingbot|DuckDuckBot|Applebot|LinkedInBot|Twitterbot|WhatsApp|Slackbot)/i;

const ALLOWED_REFERER_HOSTS = new Set([
  'khalidengineer.github.io',
  'www.google.com',
  'www.google.co.in',
  'www.bing.com',
  'duckduckgo.com',
  'www.linkedin.com',
  'github.com'
]);

function buildSecurityHeaders(contentType) {
  const csp = [
    "default-src 'self'",
    "script-src 'self' https://cdnjs.cloudflare.com https://cdn.jsdelivr.net",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: blob: https://khalidengineer.github.io",
    "media-src 'self' blob:",
    "connect-src 'self' https://formsubmit.co https://cdnjs.cloudflare.com https://cdn.jsdelivr.net",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' https://formsubmit.co",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests"
  ].join('; ');

  const headers = {
    'Content-Security-Policy': csp,
    'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
    'X-Frame-Options': 'DENY',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Cross-Origin-Resource-Policy': 'same-site',
    'X-Robots-Tag': contentType && contentType.includes('text/html') ? 'index, follow' : ''
  };

  if (!headers['X-Robots-Tag']) delete headers['X-Robots-Tag'];
  return headers;
}

function logSecurityEvent(reason, pathname, method) {
  console.warn(
    JSON.stringify({
      event: 'edge_security_block',
      reason,
      path: pathname,
      method,
      ts: new Date().toISOString()
    })
  );
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const { pathname } = url;
    const method = request.method.toUpperCase();
    const ua = request.headers.get('User-Agent') || '';

    // 1. HTTPS enforcement
    if (url.protocol === 'http:') {
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    // 2. Method allow-list
    if (!ALLOWED_METHODS.has(method)) {
      logSecurityEvent('disallowed_http_method', pathname, method);
      return new Response('Method Not Allowed', {
        status: 405,
        headers: { Allow: 'GET, HEAD, OPTIONS', 'X-Content-Type-Options': 'nosniff' }
      });
    }

    // 3. Block sensitive/non-public file probes
    if (BLOCKED_PATH_PATTERNS.some((rx) => rx.test(pathname))) {
      logSecurityEvent('blocked_sensitive_path', pathname, method);
      return new Response('Not Found', {
        status: 404,
        headers: { 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store' }
      });
    }

    // 4. Edge AI / Bulk Scraper User-Agent block (preserve legitimate search & social preview bots)
    if (ua && BLOCKED_AI_SCRAPER_UA.test(ua) && !ALLOWED_BOT_UA.test(ua)) {
      logSecurityEvent('blocked_scraper_ua', pathname, method);
      return new Response('Forbidden', {
        status: 403,
        headers: { 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store' }
      });
    }

    // 5. Hotlink protection for images & videos
    if (pathname.startsWith('/assets/images/') || pathname.startsWith('/assets/videos/')) {
      const referer = request.headers.get('Referer');
      if (referer) {
        try {
          const refHost = new URL(referer).hostname.toLowerCase();
          if (refHost !== url.hostname.toLowerCase() && !ALLOWED_REFERER_HOSTS.has(refHost)) {
            logSecurityEvent('blocked_hotlink', pathname, method);
            return new Response('Forbidden', {
              status: 403,
              headers: { 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store' }
            });
          }
        } catch {
          // Ignore malformed referer header safely
        }
      }
    }

    // Fetch from GitHub Pages origin
    const originResponse = await fetch(request);
    const nextHeaders = new Headers(originResponse.headers);

    // Prevent directory listing or unexpected CORS exposure on assets
    nextHeaders.delete('Server');
    nextHeaders.delete('X-Powered-By');

    const contentType = nextHeaders.get('Content-Type') || '';
    const secHeaders = buildSecurityHeaders(contentType);
    for (const [k, v] of Object.entries(secHeaders)) {
      nextHeaders.set(k, v);
    }

    // Prevent cross-origin asset fetch abuse while keeping site self-hosted assets working
    if (pathname.startsWith('/assets/')) {
      nextHeaders.set('Access-Control-Allow-Origin', `https://${url.hostname}`);
    }

    return new Response(originResponse.body, {
      status: originResponse.status,
      statusText: originResponse.statusText,
      headers: nextHeaders
    });
  }
};
