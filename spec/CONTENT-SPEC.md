# Pluma CMS Content Specification

Status: Draft 0.1

Language-agnostic. MUST / MUST NOT are conformance requirements.

## Principle

Metadata lives in JSON. Content lives in HTML. The standard owns the layout;
the content owns its body.

## Layout

```
site.json                     site values and page metadata
public/                       the only web-accessible directory
└── assets/
    ├── theme-independent files, such as favicon.svg
    └── blog/2026/12/         article media, by collection, year and month
content/
├── pages/
│   └── home.html
└── blog/
    ├── index.json            article metadata
    └── 2026/12/first-post.html
```

## File organization

| ID | Rule |
| -- | ---- |
| ORG-1 | The body of a dated article, one with `published` in a collection that is not docs, SHOULD be at `content/<collection>/YYYY/MM/<slug>.html`, by the year and month of `published`, with its media in `public/assets/<collection>/YYYY/MM/` (AST-4). Docs articles are ordered, not dated, and may be in any folders. `pluma create post` does this, and `pluma validate` warns when a body is elsewhere. An author or agent that writes an article by hand MUST follow it. |

## Metadata

| Content | Metadata lives in | Entry key | URL |
| ------- | ----------------- | --------- | --- |
| Page | `site.json`, `pages` | URL path, such as `/about/` | The key |
| Article | The collection's `index.json` | Slug | Collection path joined with the slug |

- Each entry follows `page.schema.json`.
- `source` names the body file, relative to the directory of the JSON file that lists it.
- Metadata MUST NOT be repeated in content files.
- Every `source` MUST exist, and every content file MUST be listed exactly once.

## Bodies

- A body is a UTF-8 HTML fragment: no doctype, `html`, `head`, `body`, `header.site-header` or `main`.
- The layout renders the page `h1` from `title`, unless the page has a hero (LAYOUT-SPEC.md). Bodies MUST start headings at `h2`.
- Bodies MAY use any semantic HTML and their own classes. The `pluma-` prefix is reserved.
- Markdown (`.md`) MAY be supported as an optional body format.
- Links and sources beginning with `/` are relative to the site address. The engine MUST resolve them.
- Bodies MUST NOT contain server code, `script` or `style` elements, or event handler attributes.
  CSS and JavaScript files are listed in `styles` and `scripts`, in `site.json` for every page or on
  one page.
- Images MUST have an `alt` attribute.
- `style` attributes SHOULD NOT be used; the default security policy blocks them. Use the theme.

## Assets

| ID | Rule |
| -- | ---- |
| AST-1 | Site files served as they are MUST be under `public/assets/`, apart from generated files such as `public/sitemap.xml` and `public/robots.txt`. A URL beginning `/assets/` names the file at that path under `public/`. |
| AST-2 | Every `/assets/` reference in metadata and bodies MUST resolve to a file. |
| AST-3 | Embedded media (`src` and `poster`) from the site itself MUST use `/assets/` URLs. |
| AST-4 | Article media SHOULD be under `public/assets/<collection>/YYYY/MM/`. |
| AST-5 | A file SHOULD exist once and be referenced wherever it is used. |
| AST-6 | `site.styles` MAY list `https` style sheets, such as web fonts. The engine MUST add exactly their origins to the style and font sources of its security policy (an icon sheet loads its font from where it came), and `https://fonts.gstatic.com` to its font sources for `fonts.googleapis.com`. Visitors' browsers contact those sites; hosting the files under `public/assets/` avoids that. |
| AST-7 | `site.scripts` and a page's `scripts` MAY list `https` scripts. The engine MUST add exactly their origins to the script sources of its policy, and those of a page's scripts on that page only. Such a script can do anything on the site, so list only trusted ones. |
| AST-8 | Scripts load in the head, deferred: `site.scripts` first, then the page's. A page MUST NOT repeat a style sheet or script that the site already lists. |

## Analytics

`site.analytics` names the services that count visits, by their ID. A site contains no tracking
snippet.

```json
"analytics": { "google": "G-XXXXXXXXXX", "clarity": "abcdefghij" }
```

| ID | Rule |
| -- | ---- |
| ANA-1 | The providers are `google` (Google Analytics 4) and `clarity` (Microsoft Clarity). Another is added to this specification by name. |
| ANA-2 | The engine MUST start each provider from a script it serves itself. It MUST NOT put script in the page. |
| ANA-3 | The engine MUST widen its security policy only for the providers listed, and only as far as they need. |
| ANA-4 | The engine MUST NOT load analytics when the site's URL is local (`localhost`, a loopback address, or a `.localhost` or `.test` name), so previews are not counted. |

These services set cookies, and Clarity records sessions. Some places require notice or consent
for that. This version offers no consent notice; the site's owner is responsible.

## Generated elements

A custom element is used only for output the engine must generate. Anything that can be
written as HTML MUST NOT have one.

- Elements and their contracts are defined in [COMPONENT-SPEC.md](COMPONENT-SPEC.md).
- Unknown `pluma-` elements or attributes MUST fail validation.

| Element | Output |
| ------- | ------ |
| `<pluma-year></pluma-year>` | The current year in the site's time zone, such as for a copyright line |

`pluma-year` MAY be used in bodies and fragments. It is written exactly so, empty and without attributes.
A hero may also use `pluma-title`, `pluma-subtitle`, `pluma-summary` and `pluma-byline` (LAYOUT-SPEC.md, HERO-4), and a fragment before or after an article may use `pluma-author` (LAY-20).

## Trust

Bodies are written by site authors and are treated as trusted HTML (see OUT-2 in
SECURITY-SPEC.md). This format MUST NOT be used for visitor submissions.

## Native templates

An engine MAY allow native templates for server logic. Sites using them are not portable.
