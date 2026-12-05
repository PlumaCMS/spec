# LW CMS Roadmap

Where the project stands and what is left. This is the only task list; other documents link here.

Last updated: 2026-12-05. Specification version: 0.1 (draft).

## Projects

| Project | Holds | Language |
| ------- | ----- | -------- |
| `LWCMS` | Specification, schemas, example site, this roadmap | None |
| `LWCLI` | `lw` tool | Go |
| `LWCMS-PHP` | Reference engine | PHP, no dependencies |

## Ground rules

- One source of truth (`spec/SPEC.md`, Rule 1).
- Sites are portable: JSON metadata, HTML bodies, CSS themes, no engine code.
- Plain class names (`spec/CLASS-SPEC.md`).
- Safety is enforced by the standard and the engine.
- The VelocityPHP Meta and LockDown components are not used.
- Test on copies. Live sites migrate when ready, the most important last.

## Done

| Area | What works |
| ---- | ---------- |
| Spec (draft) | Core rule, content, class, theme, security, SEO (sitemap), routing and engine documents |
| Schemas | `site.json`, page and article entries, `index.json`, engine manifest |
| Create | `lw create site`, `page`, `post` |
| Taxonomies | Declared terms, term pages, old-link redirects |
| Layouts | `blog` and `docs` |
| Validate | Data, parts of the one-source rule, body rules, assets, redirects, path safety |
| Generate | `sitemap.xml`, `robots.txt` |
| Migrate | Blogger blogs, including media |
| Engines | Registration and `--lang`; `serve`, `link`, `build` |
| PHP engine | Pages, blog listing and pagination, articles, 404, metadata, article JSON-LD, redirects, live sitemap and robots, time zone, security headers |
| Theme | Starter theme with tokens |
| Tested | Unit tests in `LWCLI` and `LWCMS-PHP`; local Apache; a generated site and two migrated blog copies |

## 1. Needed to replace a first live site

Taxonomies and collection layouts:

- [x] Taxonomies and custom taxonomies, every term declared; term pages; old category and tag links redirect; migrator support
- [x] `docs` layout beside `blog`: hand-set order, grouped sidebar, previous and next, `data-collection` and `data-layout`
- [ ] `lw create collection` and `lw create term`
- [ ] `lw theme update`: replace `tokens.css` and `theme.css` with the current base theme when asked;
      never touch `custom.css`. A backup before overwriting can be added if needed
- [ ] Collapsible docs sidebar on narrow screens
- [ ] Nested paths in docs (later; group with a taxonomy until then)

Everything else:

- [ ] RSS or Atom feed
- [ ] Newsletter signup and other service widgets, Mailchimp first (see Components)
- [ ] Contact form
  - [ ] Element contract format, and `lw-contact-form` as the first contract
  - [ ] CSRF and session handling (REQ-1, REQ-2)
  - [ ] Spam protection, rate limiting, trusted proxy setting (REQ-3)
  - [ ] Typed request input (IN-3)
  - [ ] Mail sending, with secrets kept outside the site (SEC-1)
  - [ ] Decide: adapt SecureContact or write new
- [ ] Page migration for non-blog pages
- [ ] Home pages for the migrated test copies
- [ ] Content fixes in test copies: image `alt` text, headings starting at `h3`, one unlisted article, one date that disagrees with its folder
- [ ] Deployment on a real host with HTTPS, including hosts where the web root cannot be changed
- [ ] Build that does not leave a running site empty while rebuilding
- [ ] Error logging and a custom 404 page

## Components

Proposed design, not yet agreed or specified. Contact forms and service widgets are needed soon;
the rest is recorded so that early choices do not force a rewrite.

A component has four parts, each in one place:

| Part | Where |
| ---- | ----- |
| Placement | An `lw-` element in a body, naming what to show |
| Settings | `site.json`, written once |
| Contract | A schema in the spec: attributes, settings, classes, request behavior |
| Code and secrets | The engine and the server's configuration, never the site |

| Component | When | What it needs |
| --------- | ---- | ------------- |
| Forms (contact) | Soon | Fields declared with types (IN-3), accepting POST, CSRF, spam limits, mail delivery |
| Service widgets (Mailchimp) | Soon | Declared providers; the engine derives the Content-Security-Policy from them. Today's policy blocks outside scripts, frames and form targets |
| Memberships, private content | After v1 | One access rule honored by pages, listings, terms, sitemap, feed and search; private files outside `public/`; accounts stored outside the site |
| Shopping cart | After v1 | Prefer a provider's hosted checkout, so no card data touches the site; verified webhooks |

## 2. Complete the standard

Specifications not yet written:

- [ ] HTML and layout: required structure, landmarks, responsive behavior
- [ ] Components and element contracts (`lw-contact-form`, `lw-recent-posts`)
- [ ] Metadata and structured data beyond articles, breadcrumbs, hreflang
- [ ] Accessibility (WCAG 2.2 AA target)
- [ ] AI discoverability: `llms.txt`, optional `.md` and `.json` page versions
- [ ] Performance targets
- [ ] Conformance
- [ ] Spec versioning: what changes between versions and how sites upgrade
- [ ] Production configuration: per-environment URL and secrets

## 3. Enforcement gaps

Rules that are written but not fully checked.

- [ ] SOT-6: edited or re-read generated files are not detected
- [ ] SEC-1: secrets under `extensions` are not detected
- [ ] IN-1, OUT-2: no static check of engine or template code
- [ ] `specVersion` compatibility is not checked by `lw validate`
- [ ] Page links inside bodies, `srcset` and CSS references are not checked
- [ ] Markdown bodies are neither checked nor rendered (optional in the spec)
- [ ] Theme requirements: contrast, focus, reduced motion, reflow
- [ ] Heading order beyond the first heading

## 4. Conformance

- [ ] Shared fixtures in `LWCMS`, including hostile input
- [ ] Suite that tests any engine by its HTML and HTTP responses
- [ ] Compare normalized HTML, not raw strings
- [ ] `lw audit` commands: HTML, SEO, accessibility, theme, performance

## 5. Later

- [ ] AI skills (create site, page, theme, migrate, audit) with shared rules
- [ ] More themes, and `lw create theme`
- [ ] Image dimensions and responsive images
- [ ] Search
- [ ] Static export
- [ ] Second engine, to prove the spec is language-agnostic

## Project housekeeping

- [x] Git remotes for all three repositories
- [x] Go module path matches the repository
- [ ] Automated tests on push
- [ ] Decide whether to open source. Before publishing: choose licenses, review each repository and
      its Git history for private details, and remove references to private projects
- [ ] `lw` releases for other platforms, with version numbers
- [ ] Test the nginx example
- [ ] Write a full getting-started guide (the README has a quick start)

## Open decisions

| Decision | Notes |
| -------- | ----- |
| Contact form | Adapt SecureContact, or a new engine feature |
| First live site | Pick a low-risk one; sites with contact forms wait for section 1 |
| Which generated elements exist | Keep the set small |
| Visitor-submitted content | Out of scope today; bodies are trusted |

## Suggested order

1. `lw create collection` and `lw create term`
2. A first real deployment of a site without a contact form
3. Component contract format and the contact form
4. Newsletter signup (Mailchimp), then the feed
5. Conformance fixtures, before the specification grows much further
