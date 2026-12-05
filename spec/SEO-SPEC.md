# LW CMS SEO Specification

Status: Draft 0.1

## Sitemap

| ID | Rule |
| -- | ---- |
| MAP-1 | `/sitemap.xml` MUST follow the sitemaps.org 0.9 format. |
| MAP-2 | It MUST list every public page, collection listing, article and term page, as absolute URLs built from `site.url`. |
| MAP-3 | It MUST NOT list pages that are not public, have `index` false, or have a `canonical` elsewhere. |
| MAP-4 | `lastmod` is `modified`, else `published`. A listing or term page uses the latest of its articles. It is omitted when unknown. |
| MAP-5 | The sitemap is generated output (SOT-6). It MUST NOT be edited by hand. |
| MAP-6 | A generated file MUST be regenerated, or the engine MUST serve it live, when a page becomes public or changes. |
