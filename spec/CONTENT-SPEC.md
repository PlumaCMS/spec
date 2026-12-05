# LW CMS Content Specification

Status: Draft 0.1

Language-agnostic. MUST / MUST NOT are conformance requirements.

## Principle

Metadata lives in JSON. Content lives in HTML. The standard owns the layout;
the content owns its body.

## Layout

```
site.json                     site values and page metadata
content/
├── pages/
│   └── home.html
└── blog/
    ├── index.json            article metadata
    └── 2026/12/first-post.html
```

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
- The layout renders the page `h1` from `title`. Bodies MUST start headings at `h2`.
- Bodies MAY use any semantic HTML and their own classes. The `lw-` prefix is reserved.
- Markdown (`.md`) MAY be supported as an optional body format.
- Links and sources beginning with `/` are relative to `site.url`. The engine MUST resolve them.
- Bodies MUST NOT contain server code, `script` or `style` elements, or event handler attributes.
  CSS and JavaScript files are listed in `styles` and `scripts`.
- Images MUST have an `alt` attribute.

## Generated elements

A custom element is used only for output the engine must generate. Anything that can be
written as HTML MUST NOT have one.

- Each element MUST have a JSON contract naming its attributes.
- Unknown `lw-` elements or attributes MUST fail validation.
- Proposed first elements, contracts not yet written: `lw-contact-form`, `lw-recent-posts`.

## Trust

Bodies are written by site authors and are treated as trusted HTML (see OUT-2 in
SECURITY-SPEC.md). This format MUST NOT be used for visitor submissions.

## Native templates

An engine MAY allow native templates for server logic. Sites using them are not portable.
