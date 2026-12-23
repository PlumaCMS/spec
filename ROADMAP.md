# Pluma CMS Roadmap

Where the project stands and what is left. This is the only task list; other documents link here.

Last updated: 2026-12-19. Specification version: 0.1 (draft).

## Projects

| Project       | Holds                                              | Language            |
| ------------- | -------------------------------------------------- | ------------------- |
| `PlumaSpec`   | Specification, schemas, example site, this roadmap | None                |
| `PlumaCLI`    | `pluma` tool                                       | Go                  |
| `PlumaPHP`    | Reference engine                                   | PHP, with PHPMailer |
| `PlumaSkills` | Agent skills for working on Pluma CMS sites        | None                |

## Ground rules

- One source of truth (`spec/SPEC.md`, Rule 1).
- Sites are portable: JSON metadata, HTML bodies, CSS themes, no engine code.
- Plain class names (`spec/CLASS-SPEC.md`).
- Safety is enforced by the standard and the engine.
- No code from earlier frameworks is reused.
- Test on copies. Live sites migrate when ready, the most important last.

## Done

| Area         | What works                                                                                                                                                                 |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Spec (draft) | Core rule, content, class, theme, layout, collection, taxonomy, environment, security, SEO (sitemap), routing and engine documents; `pluma-form` in the component document |
| Schemas      | `site.json`, page and article entries, `index.json`, engine manifest                                                                                                       |
| Create       | `pluma create site`, `page`, `post`, `collection`, `term`, `engine`                                                                                                        |
| Taxonomies   | Declared terms, term pages, old-link redirects                                                                                                                             |
| Layouts      | `blog` and `docs`; docs can show topic blocks and filters its navigation by title; author, published and updated dates                                                     |
| Validate     | Data, parts of the one-source rule, body rules, assets, redirects, path safety                                                                                             |
| Generate     | `sitemap.xml`, `robots.txt`                                                                                                                                                |
| Migrate      | Whole sites into a new directory: pages, heroes, footer, assets; Blogger blogs                                                                                             |
| Engines      | Registration and `--lang`; `serve`, `link`, `build`; Composer packages, tagged releases to `v0.1.8`                                                                        |
| PHP engine   | Pages, blog and docs, pagination, articles, 404, metadata, article JSON-LD, redirects, live sitemap and robots, time zone, security headers, contact forms, analytics      |
| Theme        | Starter theme with tokens                                                                                                                                                  |
| Tested       | Unit tests in `PlumaCLI` and `PlumaPHP`; local Apache; a generated site; three migrated copies; forms end to end with a local mail server                                  |

## Rename to Pluma CMS

- [x] Name and GitHub org (`PlumaCMS`) chosen
- [x] Move the repositories to the new org, with their history (`pluma theme update` depends on it)
- [x] Rename the command to `pluma`, and the packages, module, namespace and engine manifest
- [x] Tag `v0.2.0` under the new package name; a new site installs it
- [x] Rename the skills (`lwcms`, `lwcms-style`, `lwcms-migrate`) and their plugin
- [x] New prefix: `pluma-` elements and classes, `PLUMA_` settings, `/pluma/` URLs, `pluma_` form fields
- [ ] Decide how existing sites move over: converted, or old names accepted for a while

## 1. Needed to replace a first live site

Taxonomies and collection layouts:

- [x] Taxonomies and custom taxonomies, every term declared; term pages; old category and tag links redirect; migrator support
- [x] `docs` layout beside `blog`: hand-set order, grouped sidebar, previous and next, `data-collection` and `data-layout`
- [x] `pluma create collection` and `pluma create term`
- [x] `pluma theme update`: brings the base theme and migrated layout files up to date (THM-17 to THM-19)
- [x] `pluma docs sync`: docs articles from Markdown files, one a file or split at headings
- [ ] Documentation site built from Markdown with `pluma docs sync`, in its own repository
- [ ] `pluma docs sync` reads Mintlify-style docs: `.mdx` files, `docs.json` navigation and its components
- [x] Fixed site header, logo and extra header HTML; site-wide scripts and `custom.js`
- [x] Mobile menu for the site header (`menu.js`, LAY-10)
- [x] Current year (`<pluma-year>`), back-to-top link, menu links to page sections, own classes on header,
  menu and footer
- [x] Pagination (PAG-1 to PAG-8): `/blog/page/2/`, redirects, rel prev/next, page window; tested with 25 posts in e2e
- [x] Author links: the name links to `author.url`, articles link `author.social`; external links open a new tab (COL-16, LAY-18)
- [x] Fragments before and after articles, per collection or per article, such as an author card or CTA (LAY-19 to LAY-21)
- [x] Site hooks around the navigation bar, main content and footer, per site or per page (LAY-22, LAY-23)
- [x] Markdown and JSON versions of pages, articles and listings, set per site, collection or page (AIX-2 to AIX-8)
- [ ] Caching and load limits: cache headers or a page cache, and server rate limit guidance
- [ ] `/llms.txt` (AIX-1)
- [ ] Declare authors once (such as `site.authors`), so a guest author's links are not repeated on each post
- [x] Read more and back links, `site.labels`, `collections.*.areas`: widget areas beside or below the index and single articles
- [x] Analytics: Google Analytics and Clarity by ID in `site.json`, migrated from old snippets
- [ ] Consent notice for analytics
- [ ] Performance, deferred: engine merges a site's own CSS and JS (keeping order), cache headers and compression, image sizing
- [x] Engines deploy as packages: `composer.json`, `Entry::run`, `pluma create site` and `pluma migrate --engine php`, DST rules
- [x] Light and dark color schemes: `colorScheme`, dark tokens, `scheme.js` (THM-13..16)
- [x] Migrator settles PHP that pages fill in (heroes, header styles, body class) and `bodyClass` on pages (CLS-8)
- [x] Hero template: one hero fragment filled in by each page (`pluma-title` and others, HERO-4)
- [x] Posts under a hero, with their own title and summary (`articleHero`, HERO-5)
- [ ] `pluma migrate`: turn a site's repeated heroes into one template
- [x] Blog listing shows each post's subtitle, and the recent widget its dates
- [x] Head metadata (META-1 to META-5): robots, author, locale, Twitter tags, image size, article dates and tags
  - [x] Structured data: `WebSite`, `Organization` and breadcrumbs (META-6 to META-8)
- [x] Tag engine releases
- [x] The site template asks for the engine as `^0.3`, from Packagist, with no `repositories` entry
- [ ] Publish the engine to Packagist: make the repo public, submit it, keep the webhook. Do this before releasing a CLI with that template
- [ ] Collapsible docs sidebar on narrow screens
- [x] Page sections, hero fragments and banner headers, footer and sidebar widgets (LAYOUT-SPEC)
- [ ] Nested paths in docs (later; group with a taxonomy until then)

Everything else:

- [ ] RSS or Atom feed
- [x] `pluma create engine php` adds Composer to an existing site; `--engine` runs `composer install`; clearer errors
- [x] Agent skills for Pluma CMS: `PlumaSkills` (`lwcms`, `lwcms-style`, `lwcms-migrate`). Update them when the spec changes
  - [ ] Skills for building an engine and for writing the spec (conformance, schemas)
  - [ ] An audit skill, once `pluma audit` exists
- [ ] Newsletter signup from Mailchimp's embedded form, then other service widgets (see Components)
- [x] Contact forms (`pluma-form`) in the spec, schemas, `pluma` and the PHP engine, sending by SMTP or server mail
  - [ ] Send through a real mail service from a real host
  - [ ] Try Turnstile with real keys
- [x] Whole-site migration into a new directory (`pluma migrate <old> -o <new>`), including PHP pages
- [x] Rebuild a client's knowledge base as a new collection, as the test of the collection tooling
- [ ] From that rebuild:
  - [ ] Write the Knowledge Base articles; they are placeholders
  - [x] A topic-block listing as an option (`listing: "topics"`), and a title filter in the docs navigation
  - [x] Phone header stays on one row; light-only migrated sites carry no dark values; the navigation links home
  - [x] Term descriptions (TAX-10); `pluma create term --description`
  - [ ] Write the Knowledge Base term descriptions
  - [x] Articles show author, published and updated dates in blogs and docs; `pluma create post --author`
  - [ ] `pluma create post --summary`
- [ ] Migration follow-ups: old forms are rewritten as `pluma-form` by hand; old header markup needs hand work
- [x] Home pages for the migrated test copies
- [x] Content fixes: all test copies pass `pluma validate` (warnings remain in two of them)
- [ ] Migrator, found by those fixes: a page's own `h1` block should become its hero; keep the class of an old
  `<main>` wrapper; replace event handler attributes; strip the document wrapper from a standalone page
- [ ] Deployment on a real host with HTTPS, including hosts where the web root cannot be changed
- [ ] Build that does not leave a running site empty while rebuilding
- [x] Server errors are logged; the 404 page has a banner and a link home
- [x] A site's own content on the 404 page (`notFound`)

## Components

In [COMPONENT-SPEC](spec/COMPONENT-SPEC.md), `pluma-form` is built and the rest is still a proposal. The
standard defines each component; engines implement it. Mailchimp signup is needed soon. Private content,
membership and a cart come after v1.

## 2. Complete the standard

Drafted, all as 0.1:

- [x] HTML and layout: landmarks and responsive behavior (LAY-11 to LAY-17)
- [x] Components: `pluma-form` and `pluma-mailchimp` contracts; terms for private content and a cart
- [x] Structured data beyond articles, breadcrumbs, and `hreflang` (left out of 0.1)
- [x] Accessibility (ACCESSIBILITY-SPEC, WCAG 2.2 AA)
- [x] AI discoverability (AI-SPEC, all optional)
- [x] Performance targets (PERFORMANCE-SPEC)
- [x] Conformance (CONFORMANCE-SPEC)
- [x] Spec versioning (VERSIONING-SPEC)
- [x] Per-environment URL and secrets: `.env` (ENV-SPEC), loaders and shared test cases
- [ ] Review and agree the new drafts
- [ ] Translations of pages, with routing and `hreflang` (after 0.1)

What the reference engine does not do yet:

- [ ] Settable words for the skip link, navigation names, back to top, page numbers, empty listings and dates (ACC-6)
- [ ] Cache headers and compression (PRF-3)
- [ ] `llms.txt` and Markdown or JSON versions of pages (AI-SPEC, optional)

## 3. Enforcement gaps

Rules that are written but not fully checked.

- [ ] SOT-6: edited or re-read generated files are not detected
- [ ] SEC-1: only likely secrets in `site.json` are detected, not those in content or themes
- [ ] IN-1, OUT-2: no static check of engine or template code
- [ ] `specVersion` compatibility is not checked by `pluma validate`
- [ ] Page links inside bodies, `srcset` and CSS references are not checked
- [ ] Markdown bodies are neither checked nor rendered (optional in the spec)
- [ ] Theme requirements: contrast, focus, reduced motion, reflow
- [ ] Heading order beyond the first heading

## 4. Conformance

- [ ] Shared fixtures in `PlumaSpec`, including hostile input (started: `.env` loading)
- [ ] Suite that tests any engine by its HTML and HTTP responses
- [ ] Compare normalized HTML, not raw strings
- [ ] `pluma audit` commands: HTML, SEO, accessibility, theme, performance

## 5. Later

- [ ] More themes, and `pluma create theme`
- [ ] Image dimensions and responsive images
- [ ] Full-text search, if the docs title filter is not enough
- [x] Static export (STA-1 to STA-7): `pluma build --static` writes plain HTML for any static host, with the Markdown and
  JSON pages, sitemap and robots, a 404 page, and redirect and header files for Cloudflare and Netlify
  - [x] A static build refuses a site with a form, and warns about query redirects (RED-4) and a local site address
  - [ ] `pluma validate` names the features that need a server, before any build
  - [x] Scheduled posts: documented, a static site needs a rebuild on or after the date
  - [x] `.htaccess` for Apache on a VPS, tried under a local Apache
  - [ ] Try a real deploy on Cloudflare Pages, and a rebuild on a timer
  - [ ] Config snippets for nginx
  - [ ] Forms on a static site through an outside service (a `pluma-form` setting), as an option
- [ ] Second engine, to prove the spec is language-agnostic. TypeScript on Node, with a Workers adapter that bundles
  the site into the deploy (Workers have no filesystem). Sessions, mail and Markdown export need other choices there.
  Build the conformance suite (section 4) first
- [x] `pluma convert --to <php|node|static>` switches a site's deployment layer and never its content (CNV-1 to CNV-5)
  - [x] Dry run by default, `--apply` makes the change; it lists the deployment files it adds and removes
  - [x] Runs the server-feature check first and refuses a target the site cannot use, such as static with a contact form
  - [x] `--to php` is `pluma create engine php`; `--to static` removes engine files only when asked, then can run the first build
  - [ ] `--to node`, once there is a node engine
- [ ] Server features after v1 (membership, purchases, a cart): the spec says which features need a server, so
  each site's host and engine can be chosen to match

## Desktop app

A local app (Electron) for people who do not work in a code editor: manage sites, write, preview, publish.
It runs on one machine with no accounts and no server, so it holds nobody else's information. It runs `pluma`
and reads the results; it does not reimplement anything, so a script or an agent can do all the same things.

- [x] `--json` on `create`, `docs sync`, `theme update`, `generate` and `build`: one result on standard output (ok, error, files, changes, notes, warnings, findings)
- [x] `pluma info [--json]`: pages, collections, articles and their state (published, scheduled, draft), body files, navigation, taxonomies, `url` and the machine's `localUrl`
- [x] `build --url` for a production build without editing the site
- [x] The site address lives only in `.env` as `PLUMA_SITE_URL` (ENV-12), so `site.json` is fully tracked in Git and an app can edit and push it. A `url` in `site.json` is an error; a missing address is a warning in `validate` and an error in the engine
- [ ] Publishing a build: undecided. Too many targets (SFTP, rsync, Cloudflare, Netlify, hosts' own tools) for one CLI command, so it may live in the app. The CLI's part is the build (`build`, `--static`, `--url`). Any credentials stay in `.env`, never printed or put in a result
- [ ] Read and write one page or article through the CLI (`pluma get` and `pluma set`, or similar), saving only what passes the body rules, so an editor never writes files by hand
- [ ] Events for slow commands (`build`, `deploy`, `docs sync`) as JSON lines, for a progress bar
- [ ] Preview from the app with the registered engine, and a side by side view of local and production
- [ ] Versions and undo for people who do not use Git
- [ ] The app runs only registered engines and never code found in a site (the existing `pluma` rule)

## Project housekeeping

- [x] Git remotes for all four repositories
- [x] Go module path matches the repository
- [ ] Automated tests on push
- [x] Licenses: MIT, in every repository
- [ ] Before each repository goes public: review its files and Git history for private details. PlumaCLI and
  PlumaSkills are clean; PlumaSpec's history still names private test sites in this roadmap
- [ ] `pluma` releases for other platforms, with version numbers
- [ ] Test the nginx example
- [ ] Write a full getting-started guide (the README has a quick start)

## Open decisions

| Decision                       | Notes                                                                       |
| ------------------------------ | --------------------------------------------------------------------------- |
| Component spec                 | Its open questions are listed at the end of the spec                        |
| First live site                | Pick a low-risk one; one with a contact form also proves real mail delivery |
| Which generated elements exist | Keep the set small                                                          |
| Visitor-submitted content      | Out of scope today; bodies are trusted                                      |

## Suggested order

1. A first real deployment
2. Newsletter signup (Mailchimp), then the feed
3. Conformance fixtures, before the specification grows much further
