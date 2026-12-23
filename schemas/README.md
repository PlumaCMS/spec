# Schemas

Status: Draft 0.1

- `site.schema.json`: site-wide values (`site.json`).
- `page.schema.json`: one page or article entry.
- `index.schema.json`: a collection's `index.json`, keyed by slug.

Patterns MUST NOT use lookaround or backreferences, so that any language can apply them.

## Resolution rules

| Output | Source |
| ------ | ------ |
| Document title | `page.title`, then ` — `, then `site.name`. The site name alone on `/`. |
| Description | `page.description`, else `page.summary`, else `site.description` |
| Canonical URL | `page.canonical`, else the site address joined with the page's URL path (see CONTENT-SPEC.md) |
| Social image | `page.image`, else `site.image` |
| Author, language | Page value, else site value |
| Type | Entry value, else the collection's type, else its layout's default (see COLLECTION-SPEC.md), else `WebPage` |
| Link label | `label`, else the title of the linked page or collection |
| Term label | `site.taxonomies`, never repeated in an entry |
| Banner title | `page.banner.title`, else `page.title` |
| Active navigation item | Matched from the page's URL path |

A page is public only when `draft` is false and `published` is absent or not in the future.
The current date is the date in `site.timezone`, or UTC if it is absent. Tools and engines
MUST NOT use the time zone of the machine they run on.
Pages that are not public MUST return 404 and MUST NOT appear in listings, sitemaps or feeds.

Paths beginning with `/` are relative to the site address (`PLUMA_SITE_URL`), including any subdirectory in it.
