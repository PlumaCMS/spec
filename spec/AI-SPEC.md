# Pluma CMS AI Discoverability Specification

Status: Draft 0.1. Everything here is optional, and the reference engine does not implement it.

Pages are already readable by machines: they are complete HTML without scripts, with metadata and
structured data (SEO-SPEC.md). That is the requirement. Everything below is optional for a site,
and off until it asks.

## Markdown and JSON

A site chooses which formats its content is also offered in:

```json
"formats": ["md"],
"collections": {
  "docs": { "path": "/docs/", "title": "Docs", "layout": "docs", "index": "content/docs/index.json" },
  "blog": { "path": "/blog/", "title": "Blog", "index": "content/blog/index.json", "formats": ["json"] }
}
```

| ID | Rule |
| -- | ---- |
| AIX-2 | A public page, article or collection listing with a format on is served in it at its URL, without a trailing slash, followed by `.md` or `.json`. The home page's is `/index.md`. |
| AIX-3 | These are generated from the site's content (SOT-6), exist only for public and indexable pages, and MUST NOT expose anything the HTML does not. Term pages and the 404 page have none. |
| AIX-4 | A Markdown or JSON version MUST state the canonical HTML page and MUST NOT be indexed (`X-Robots-Tag: noindex`). |
| AIX-5 | A file of the same name in `public/` takes precedence (DIS-2). |
| AIX-6 | `formats` lists `md`, `json` or both. A page or article uses its own, else its collection's, else the site's; a listing its collection's, else the site's. The nearest replaces the others, and `[]` offers none. An entry or collection MUST NOT repeat what it inherits. |
| AIX-7 | Both hold the content and its details, not the header, footer, widgets, hooks or article fragments, and no forms. Site-relative addresses in the content are made absolute. |
| AIX-8 | A page with a format has `link rel="alternate"` for it in the head and, unless `site.formatLinks` is false, a link in `p.formats`: after an article's terms, and at the end of a page or listing. The words are `labels.viewMarkdown` and `labels.viewJson`. |

A JSON page or article has `url`, `type`, `title` and, when known, `subtitle`, `summary`,
`description`, `language`, `published`, `modified`, `author`, `image`, `terms` (by taxonomy, each
with `slug`, `label` and `url`) and `html`, the body. A listing has `url`, `title`, `description`,
`language`, and `items`, one for each public indexable article on that page of the listing (PAG-9): `url`,
`title`, `subtitle`, `summary`, `published`, `modified` and, where that article has them, `markdown`
and `json`, the addresses of those versions. With more than one page it also has `page`, `pages` and,
where there is one, `previous` and `next`, the addresses of those pages in the same format.

A Markdown version starts with YAML front matter (`title`, `url` as the canonical page and, when
known, `description`, `published`, `modified`, `author`), then the title as `#` and the content.
What Markdown cannot express stays as HTML. A listing is a list of links, grouped as a docs
navigation is, to each article's Markdown version where it has one.

## Other files

| ID | Rule |
| -- | ---- |
| AIX-1 | An engine MAY serve `/llms.txt`: the site name as a heading, its description, then a list of links with summaries for the public pages and for each collection. The reference engine does not yet. |

Which crawlers may visit is the site owner's choice, made in `public/robots.txt`. The standard
neither blocks nor invites AI crawlers beyond DIS-3.
