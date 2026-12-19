# Pluma CMS AI Discoverability Specification

Status: Draft 0.1. Everything here is optional, and the reference engine does not implement it.

Pages are already readable by machines: they are complete HTML without scripts, with metadata and
structured data (SEO-SPEC.md). That is the requirement. The files below are extras.

| ID | Rule |
| -- | ---- |
| AIX-1 | An engine MAY serve `/llms.txt`: the site name as a heading, its description, then a list of links with summaries for the public pages and for each collection. |
| AIX-2 | An engine MAY serve a public page or article as Markdown at its URL followed by `.md`, and its metadata as JSON at its URL followed by `.json`. |
| AIX-3 | These are generated from the site's content (SOT-6), list only public and indexable pages, and MUST NOT expose anything the HTML does not. |
| AIX-4 | A Markdown or JSON version MUST state the canonical HTML page and MUST NOT be indexed (`X-Robots-Tag: noindex`). |
| AIX-5 | A file of the same name in `public/` takes precedence (DIS-2). |

Which crawlers may visit is the site owner's choice, made in `public/robots.txt`. The standard
neither blocks nor invites AI crawlers beyond DIS-3.
