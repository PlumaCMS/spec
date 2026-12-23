# Pluma CMS Engine Specification

Status: Draft 0.1

An engine renders conforming sites. Its language and internals are its own concern.

## Requirements

- An engine MUST meet the content, routing, SEO and security specifications.
- Site content MUST NOT need to name or contain an engine (DST-5). A deployed site names its engine in its package manifest (DST-2).

## Distribution

Engines and sites are deployed with the package manager of the engine's language, the one that
production hosts already use: Composer for PHP, npm for TypeScript, Go modules for Go.

| ID | Rule |
| -- | ---- |
| DST-1 | An engine MUST be a package of its language's package manager, with a version. |
| DST-2 | A site that is deployed with an engine names it in the language's manifest (`composer.json`, `package.json`, `go.mod`) and loads it through that manager's loader. Its entry point MUST NOT load an engine by a path on the machine. |
| DST-3 | The manifest and its lock file (`composer.lock`, `package-lock.json`) are part of the site and MUST be committed. Installed dependencies (`vendor/`, `node_modules/`) MUST NOT be, and MUST NOT be under `public/`. |
| DST-4 | An update is the manager's own: `composer update`, `npm update`. The engine's version constraint is the site's only record of which engine it needs. |
| DST-5 | The manifest is for deployment. The content of the site (`site.json`, `content/`, `public/assets/`) MUST stay free of engine code, so that it runs on any conforming engine. |
| DST-6 | An engine that refuses a site written for another specification version MUST say so (ENV and SPEC versions). |
| DST-7 | A site MAY be built into a self-contained copy for hosts without the package manager. `pluma build` does this; it is not the way to update an engine. |
| DST-8 | `build --url <address>` sets the site address for that build alone, over `PLUMA_SITE_URL` in the site's `.env`, so a production build needs no edit to the site's files. A static build carries the address in its files. A build for an engine writes it to the deployment's own `.env`, if that has none, and the site itself is not changed. The site's `.env` is never copied. A deployment's own `PLUMA_SITE_URL` still wins, and the engine MUST warn when it differs. |

An engine's `pluma-engine.json` MUST be in the root of its package.

## Command line contract

An engine MAY plug into the `pluma` tool with a `pluma-engine.json` file in its root, described by
`engine.schema.json`. The arguments typed after the command are appended to the manifest's.

| Command | Arguments | Does |
| ------- | --------- | ---- |
| `serve` | `<site> [port]` | Previews a site locally |
| `link` | `<site> <url>` | Lets a local web server run the site in place |
| `build` | `<site> <output> [--static] [--url <address>]` | Produces a deployable copy, or with `--static` the site as plain files (below) |

- `pluma` MUST run only engines the user has registered, never one found inside a site.
- `pluma` MUST validate a site before `build`.
- A command MUST exit non-zero on failure.

## Static export

An engine MAY write a site as plain files for a static host, with `build <site> <output> --static`.
The site and its content are the same; only the deployment changes (DST-5).

| ID | Rule |
| -- | ---- |
| STA-1 | Each file MUST be what the engine answers to a plain GET of that address, so a static site and the live site show the same pages. |
| STA-2 | The files are every public address as of the build: pages, collection listings and their numbered pages, articles, term pages and their numbered pages, each Markdown and JSON version and numbered page that is on (AIX-2, PAG-9), `sitemap.xml` and `robots.txt`. Drafts and posts dated after the build are left out. |
| STA-3 | An engine MUST refuse a site that uses a feature that needs a server, naming the pages, and MUST leave an earlier build alone. Today that is `pluma-form`. |
| STA-4 | An HTML page is written as `<path>/index.html`, and any other file at its own address. The files of `public/` are copied last, except code and hidden files, so a file there replaces a generated one, apart from a `sitemap.xml` or `robots.txt` that `pluma generate` wrote (DIS-4). The engine writes `404.html`. |
| STA-5 | Redirects (`site.redirects`) are written to `_redirects`, with and without a final slash, and security headers to `_headers`, as Cloudflare Pages and Netlify read them. The same redirects, headers and 404 page are written to `.htaccess` for Apache, which also lists `index.html` as the index, switches off folder listings, denies hidden files and compresses text. A host's headers add up across rules, so the Content-Security-Policy is one that allows what any page needs. Markdown and JSON files get `X-Robots-Tag: noindex` (AIX-4). |
| STA-6 | The engine MUST warn about what a static host cannot do and the site relies on, such as `redirectQuery` (RED-4), and about a local site address. |
| STA-7 | The output folder follows the same rules as a build: separate from the site and the engine, and only replaced if the engine made it. |

A static site shows posts dated later only after a build on or after their date, so a site with
scheduled posts needs a rebuild on a timer.

## Converting a site

`pluma convert --to php|node|static` changes how a site is deployed, never what it says.

| ID | Rule |
| -- | ---- |
| CNV-1 | A conversion MUST NOT change the content of the site: `site.json`, `content/` and `public/assets/` (DST-5). It adds or removes only the deployment files of an engine: its manifest and lock file, its entry point and its server rules. |
| CNV-2 | Without `--apply` a conversion MUST only list what it would do. |
| CNV-3 | A conversion MUST remove only a file that `pluma` wrote and that is unchanged, or that carries `pluma`'s marker. A manifest that lists other packages or settings, and an edited file, are kept and named. Installed packages (`vendor/`) are left alone. |
| CNV-4 | Converting to a static site MUST first check for features that need a server (STA-3) and refuse, naming the files, whether or not `--apply` is given. Removing the engine's files is a separate choice, `--remove-engine`, because a static build needs none in the site. |
| CNV-5 | Converting to an engine that is already in use changes nothing and says so. A target with no engine yet is an error. |

