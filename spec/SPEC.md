# Pluma CMS Specification

Status: Draft 0.1

## Rule 1: One source of truth

Every fact has exactly one authoritative place. Everything else refers to it or is derived from it.

| ID | Rule |
| -- | ---- |
| SOT-1 | A value MUST be written in one place only. |
| SOT-2 | Values that can be derived (canonical URL, social tags, sitemap, feeds, listings, active navigation) MUST NOT be stored by hand. |
| SOT-3 | An optional value MUST NOT repeat the value it would inherit, such as an author equal to the site author. |
| SOT-4 | A URL MUST be defined once. A collection path MUST NOT also be a key in `pages`. |
| SOT-5 | References, such as navigation links and `related`, MUST resolve to a defined URL or file. |
| SOT-6 | Generated files are output. They MUST NOT be edited or read back as a source. |
| SOT-7 | In this specification, fields are defined by the schemas. Documents MUST NOT redefine them. |

`pluma validate` MUST fail a site that breaks SOT-1 to SOT-6 wherever the break can be detected.

## Parts

- [CONTENT-SPEC.md](CONTENT-SPEC.md): content layout and bodies.
- [CLASS-SPEC.md](CLASS-SPEC.md): class names.
- [THEME-SPEC.md](THEME-SPEC.md): themes and tokens.
- [COLLECTION-SPEC.md](COLLECTION-SPEC.md): collections and the blog and docs layouts.
- [LAYOUT-SPEC.md](LAYOUT-SPEC.md): sections, hero and banner headers, and widgets.
- [COMPONENT-SPEC.md](COMPONENT-SPEC.md): forms and other components (proposed).
- [TAXONOMY-SPEC.md](TAXONOMY-SPEC.md): categories, tags and custom taxonomies.
- [SEO-SPEC.md](SEO-SPEC.md): head metadata, structured data and the sitemap.
- [ACCESSIBILITY-SPEC.md](ACCESSIBILITY-SPEC.md): what the engine, theme and content each owe.
- [PERFORMANCE-SPEC.md](PERFORMANCE-SPEC.md): targets and rules.
- [AI-SPEC.md](AI-SPEC.md): optional files for AI tools.
- [ROUTING-SPEC.md](ROUTING-SPEC.md): URLs, redirects and discovery files.
- [ENGINE-SPEC.md](ENGINE-SPEC.md): engines and how `pluma` runs them.
- [ENV-SPEC.md](ENV-SPEC.md): secrets and per-machine values in `.env`.
- [SECURITY-SPEC.md](SECURITY-SPEC.md): safety rules.
- [CONFORMANCE-SPEC.md](CONFORMANCE-SPEC.md): what may claim to conform, and how it is tested.
- [VERSIONING-SPEC.md](VERSIONING-SPEC.md): specification versions.
- [../schemas/](../schemas/README.md): data definitions and how values resolve.

Progress and remaining work: [../ROADMAP.md](../ROADMAP.md).
