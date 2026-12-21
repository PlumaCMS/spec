# Pluma CMS Collection Specification

Status: Draft 0.1

A collection is a set of articles at one path, with an `index.json`. Its `layout` decides how it behaves.

| | `blog` (default) | `docs` |
| - | - | - |
| Order | Newest first | `order`, lowest first |
| Listing | Paginated | All articles, no pagination |
| Article shows | Byline | Byline, sidebar, previous and next |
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

## Topic blocks

A docs listing normally shows every article beside the navigation. With `"listing": "topics"` it
shows one block for each term of the `groupBy` taxonomy instead:

```json
"help": { "path": "/help/", "title": "Help", "layout": "docs", "index": "content/help/index.json",
          "taxonomies": ["topic"], "groupBy": "topic", "listing": "topics", "perTopic": 5 }
```

| ID | Rule |
| -- | ---- |
| COL-9 | `listing: "topics"` needs `groupBy`. `perTopic` is only for it. |
| COL-10 | Blocks are in sidebar order (COL-5). Each is `section.topic` in `div.topics`: an `h2` linking to the term page, then a list of its first `perTopic` articles (default 5). Articles without a term form a first block with no heading, which lists them all. |
| COL-11 | A block with more articles than it shows ends with `p.more` linking to the term page, worded by `labels.viewAll`. |
| COL-12 | The topics listing has no docs navigation; side widgets follow the blocks. Term pages and articles keep the navigation. |

## Filtering the navigation

| ID | Rule |
| -- | ---- |
| COL-13 | The docs navigation starts with `input.filter` (`type="search"`), hidden until the engine's script runs. Typing shows only the articles whose titles contain the text, ignoring case, hides groups left empty, and shows `p.filter-none` when nothing matches. The words are `labels.filter` and `labels.noMatches`. |

| ID | Rule |
| -- | ---- |
| COL-14 | After the filter, the docs navigation has `a.collection-home`: a link to the listing, worded by the collection's title, with `aria-current="page"` there. A site that does not want it hides it in its own styles. |

## Byline

```json
"adding-policies": { "title": "Adding policies", "source": "adding-policies.html", "order": 10,
                     "author": { "name": "Ann Lee" }, "published": "2026-11-20", "modified": "2026-11-24" }
```

| ID | Rule |
| -- | ---- |
| COL-15 | Under its title an article has `p.meta` with, as known: `published`; the author (`span.author`), from the article or else the site; and `modified` (`span.updated`, worded by `labels.updated`) when it differs from `published`. |
| COL-16 | An author with a `url` has their name linked to it. An article also links each of the author's `social` profiles, by platform name, in `span.profiles`; a listing does not. |
| COL-17 | `dateFormat`, in `site.json`, on a collection or on a `recent` widget, sets how the dates are written, from the tokens `YYYY` (2026), `YY` (26), `MMMM` (December), `MMM` (Dec), `MM` (03), `M` (3), `DD` (05) and `D` (5). Letters that are not tokens go in `[brackets]`; other characters are written as they are. The nearest wins: the widget, then its collection, then the site, then `MMMM D, YYYY`. A date is always also written as `YYYY-MM-DD` in the `datetime` attribute of its `time`. Month names are English until the words of the page can be set (ACC-6); numeric formats do not depend on language. |

A listing shows each article's title, `subtitle` (`p.subtitle`), byline in a blog, and `summary`.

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
| PAG-9 | A listing's Markdown and JSON versions (AI-SPEC.md) MUST be paginated, in docs collections too, with `formatPageSize` articles to a page (default 100, at most 500), whatever `pageSize` is. Page N is at `<listing>/page/N.md` and `.json`; other numbers are a 404. |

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
