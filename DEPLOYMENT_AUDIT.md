# DEPLOYMENT, GIT & DEVOPS AUDIT - JAMCO TECHNOLOGIES

**Date:** November 30, 2026  
**Auditor:** DevOps & Cloud Infrastructure Engineer  
**Production Platform:** Vercel (Edge Network)  
**Git Remote:** `https://github.com/jamcotech/nadico-website.git`  
**Branch:** `main`  
**Live Production Host:** `https://jamco-website.vercel.app/`  

---

## 1. Repository Configuration & Git Remote Sync

The repository was successfully migrated from the legacy owner namespace to the official **JAMCO Tech** GitHub organization:
- **Active Git Remote Origin:** `https://github.com/jamcotech/nadico-website.git`
- **Default Branch:** `main`
- **Working Tree State:** Clean, verified with `git ls-remote`.
- **Security Check:** `.gitignore` properly isolates:
  - `node_modules/`
  - `dist/`
  - `.env*`
  - `.DS_Store`
  - Zero sensitive tokens or credentials committed.

---

## 2. Build Pipeline & Output Architecture

- **Build Tool:** Vite 6 + React Plugin + Babel.
- **Build Command:** `vite build && node scripts/postbuild.js`
- **Validation Command:** `node scripts/health-audit.js`
- **Output Directory:** `dist/`

### Build Artifacts Generated in `dist/`:
- `dist/index.html` (Homepage SPA shell)
- `dist/school-erp.html` (Optimized pre-rendered static route)
- `dist/hospital-hms.html` (Optimized pre-rendered static route)
- `dist/inventory-pos.html` (Optimized pre-rendered static route)
- `dist/web-development.html` (Optimized pre-rendered static route)
- `dist/digital-marketing.html` (Optimized pre-rendered static route)
- `dist/about.html` (Optimized pre-rendered static route)
- `dist/contact.html` (Optimized pre-rendered static route)
- `dist/404.html` (Optimized 404 handler)
- `dist/assets/` (Code-split vendor and route chunks)
- `dist/robots.txt` & `dist/sitemap.xml`

---

## 3. Vercel Production Deployment Configuration (`vercel.json`)

```json
{
  "cleanUrls": true,
  "trailingSlash": false,
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "SAMEORIGIN" },
        { "key": "X-XSS-Protection", "value": "1; mode=block" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" },
        { "key": "Strict-Transport-Security", "value": "max-age=63072000; includeSubDomains; preload" }
      ]
    },
    {
      "source": "/assets/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    },
    {
      "source": "/(.*)\\.(png|jpg|jpeg|gif|webp|svg|ico)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=86400, stale-while-revalidate=604800" }
      ]
    }
  ]
}
```

---

## 4. Live Edge Production Verification

Live probe of `https://jamco-website.vercel.app`:
- **HTTP Status Code:** `200 OK`
- **Server:** `Vercel`
- **Content-Type:** `text/html; charset=utf-8`
- **HSTS:** `max-age=63072000; includeSubDomains; preload`
- **X-Vercel-Cache:** `HIT`
- **Title Tag Verified:** `JAMCO Technologies | Best School Management Software in Pakistan & Cloud ERP`
- **Logo Asset Verified:** `https://jamco-website.vercel.app/LOGO-001.png` (HTTP 200 OK)
- **Favicon Vector Asset Verified:** `https://jamco-website.vercel.app/favicon.svg?v=2` (HTTP 200 OK)
- **Readiness:** 100% Production Ready.
