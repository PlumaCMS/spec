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

Docs articles do not need `published`. Article bodies need not be filed by date.

## Styling

Collection listings, term pages and articles MUST mark `body` with `data-collection` (the
collection id) and `data-layout`:

```html
<body class="site" data-collection="docs" data-layout="docs">
```
