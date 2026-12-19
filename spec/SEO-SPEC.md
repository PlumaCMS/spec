# LW CMS SEO Specification

Status: Draft 0.1

## Head metadata

Every value comes from `site.json` or the page or article entry. Nothing is entered for this alone.

| ID | Rule |
| -- | ---- |
| META-1 | Every page MUST have a title, a description, `robots` (`noindex` when `index` is false, else `max-image-preview:large`) and, unless it is an error page, a canonical link. |
| META-2 | It MUST have Open Graph `title`, `description`, `site_name`, `type` and `url`, and `twitter:card`, `twitter:title` and `twitter:description`. |
| META-3 | With an image (the page's, else `site.image`), it MUST have `og:image` and `twitter:image` as absolute URLs, their alt text when not empty, and SHOULD state the width, height and type read from the file. |
| META-4 | `og:locale` is written when the language has a region (`en-US` is `en_US`). `author` is written when the page or site names one. |
| META-5 | An article MUST have `article:published_time`, `article:modified_time` when dated, and an `article:tag` for each of its terms. |

## Sitemap

| ID | Rule |
| -- | ---- |
| MAP-1 | `/sitemap.xml` MUST follow the sitemaps.org 0.9 format. |
| MAP-2 | It MUST list every public page, collection listing, article and term page, as absolute URLs built from `site.url`. |
| MAP-3 | It MUST NOT list pages that are not public, have `index` false, or have a `canonical` elsewhere. |
| MAP-4 | `lastmod` is `modified`, else `published`. A listing or term page uses the latest of its articles. It is omitted when unknown. |
| MAP-5 | The sitemap is generated output (SOT-6). It MUST NOT be edited by hand. |
| MAP-6 | A generated file MUST be regenerated, or the engine MUST serve it live, when a page becomes public or changes. |
