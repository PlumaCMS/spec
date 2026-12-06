# LW CMS Collection Specification

Status: Draft 0.1

A collection is a set of articles at one path, with an `index.json`. Its `layout` decides how it behaves.

| | `blog` (default) | `docs` |
| - | - | - |
| Order | Newest first | `order`, lowest first |
| Listing | Paginated | All articles, no pagination |
| Article shows | Date and author | Sidebar, previous and next |
| Default type | `BlogPosting` | `Article` |
| For | Blogs, news | Documentation, knowledge bases |

```json
"docs": { "path": "/docs/", "title": "Docs", "layout": "docs", "index": "content/docs/index.json",
          "taxonomies": ["section"], "groupBy": "section" }
```

## Rules

| ID | Rule |
| -- | ---- |
| COL-1 | Every article in a docs collection MUST have `order`. Equal values are ordered by slug. |
| COL-2 | Pages and blog articles MUST NOT have `order`. |
| COL-3 | `groupBy` is for docs collections and MUST be a taxonomy the collection uses. |
| COL-4 | An article MUST NOT have more than one term in the `groupBy` taxonomy. |
| COL-5 | In a grouped sidebar, articles without a term come first. Groups follow, placed by their first article in order. |
| COL-6 | The sidebar, listing, term pages, and previous and next links use the same order, and include only public articles. |
| COL-7 | A docs collection MUST NOT set `pageSize`. |
| COL-8 | An article's slug MUST NOT be `page`, and a taxonomy id MUST NOT be `page`. They would clash with page numbers. |

Docs articles do not need `published`. Article bodies need not be filed by date.

## Pagination

A blog collection lists `pageSize` articles to a page (default 10), and so do its term pages.

| ID | Rule |
| -- | ---- |
| PAG-1 | Page 1 is at the listing's own URL. Page N is at `<listing>/page/N/`, such as `/blog/page/2/` and `/blog/tag/git/page/2/`. |
| PAG-2 | The page count is the number of public articles divided by `pageSize`, rounded up, and at least 1. A number outside 1 to the count is a 404. |
| PAG-3 | `/page/1/`, a number with leading zeros, and `?page=N` MUST redirect (301) to the canonical form. `?page=N` outside the range is a 404. |
| PAG-4 | Each page is its own canonical URL. From page 2 the title says `Page N`. A page with a neighbor has `link rel="prev"` and `rel="next"` in the head. |
| PAG-5 | Only page 1 is in the sitemap. |
| PAG-6 | With more than one page, the listing ends with `nav.pagination` (`aria-label="Pagination"`) holding one `ul`. In order: a link to the previous page with `rel="prev"`, unless on page 1; the page numbers as links; a link to the next page with `rel="next"`, unless on the last page. The current number has `aria-current="page"`. |
| PAG-7 | The numbers shown are the first, the last, the current page and its neighbors. A skipped run of two or more is `li > span.gap` ("…"); a skipped single number is shown instead. |
| PAG-8 | The words come from `site.labels` (`previous`, `next`). |

Listings show a "read more" link on each article, and articles a link back to the listing. Both words come from `site.labels`:

```json
"labels": { "readMore": "Read more", "back": "Back to {collection}", "previous": "Previous", "next": "Next" }
```

## Styling

Collection listings, term pages and articles MUST mark `body` with `data-collection` (the
collection id) and `data-layout`, and with the classes in CLASS-SPEC.md (Body classes):

```html
<body class="site single-post docs" data-collection="docs" data-layout="docs">
```
