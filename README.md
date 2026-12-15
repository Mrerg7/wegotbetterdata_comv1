# wegotbetterdata.com

Illustrative concept preview site for the domain-only sale of **wegotbetterdata.com**, built with Astro + Tailwind CSS and deployed as Cloudflare Workers Static Assets (`wegotbetterdata-comv1`).

## Key attributes

- Offer-only positioning (`Serious offers considered`, no public price)
- Direct email inquiries only (`sales@desertrich.com`), zero web forms, zero browser storage or cookies
- Preserved self-hosted brand logo (`/wegotbetterdata-logo.jpg`), self-hosted fonts (`Space Grotesk` & `Inter`), and 1200×630 OG image (`/og-wegotbetterdata-com.jpg`)
- Structured JSON-LD (`WebSite`, `Product`/`Offer` without price, `WebPage`, `BreadcrumbList`, `FAQPage`, `Article`), `robots.txt`, `sitemap-index.xml`, `llms.txt`
- Strict security headers in `public/_headers` and pre-deploy audit script in `scripts/audit.py`

## Local development

```bash
npm ci
npm run build
python3 scripts/audit.py
```

## Deploy

```bash
npx wrangler deploy
```
