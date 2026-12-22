# Pluma CMS

A website standard for flat-file sites: no database, plain HTML content, JSON metadata and CSS
themes. This repository is the specification. It contains no engine.

**Status: draft 0.1.** The specification and tools still change without notice. See the
[roadmap](ROADMAP.md) for what works and what is left.

## Principles

- **One source of truth.** Every fact is written in one place.
- **Portable sites.** A site names no programming language and contains no engine code.
- **Standard markup, interchangeable themes.** A new design is new CSS.
- **Plain class names.** `class="button primary"`, never `button--primary`.
- **Safe by default.** Safety rules belong to the standard and the engine, not to each site.

## Repositories

| Repository | Holds |
| ---------- | ----- |
| [spec](https://github.com/PlumaCMS/spec) | This specification, schemas and an example site |
| [cli](https://github.com/PlumaCMS/cli) | `pluma`, the command line tool (Go) |
| [PHP](https://github.com/PlumaCMS/PHP) | Reference engine (PHP) |

## A site

```
my-site/
├── site.json              site values, pages, taxonomies and collections
├── content/
│   ├── pages/home.html    bodies are HTML fragments
│   └── blog/
│       ├── index.json     article metadata
│       └── 2026/12/hello-world.html
└── public/
    └── assets/            images, files and the theme
```

A complete example is in [examples/basic](examples/basic).

## Getting started

You need Git, Make, Go (see `go.mod` in PlumaCLI for the version) and, for the reference
engine, PHP 8.3 or later with `mbstring`.

Clone the three repositories side by side, with their full history. The tool builds from a folder named `PlumaSpec`.

```bash
git clone https://github.com/PlumaCMS/spec.git PlumaSpec
git clone https://github.com/PlumaCMS/cli.git PlumaCLI
git clone https://github.com/PlumaCMS/PHP.git PlumaPHP

make -C PlumaCLI install          # installs pluma in your Go bin directory, which must be on PATH
pluma engine add PlumaPHP        # once
```

Then make a site. Add `--engine php` to deploy it with Composer: the site gets a `composer.json`
naming the engine (`plumacms/engine-php`, from Packagist) and an entry point that loads `vendor/autoload.php`, so `composer install`
and `composer update` work as on any PHP host (ENGINE-SPEC.md, DST-1..7).

```bash
pluma create site my-site --name "My Site" --description "What it is." --engine php
cd my-site && vendor/bin/pluma-site 8000        # composer install already ran
pluma create engine php --site <site>           # adds the engine to a site made without one
```

Or without an engine:

```bash
pluma create site my-site --name "My Site" --description "What it is."
pluma create page /about/ --title "About" --nav --site my-site
pluma create post "Hello World" --tag News --new-terms --site my-site
pluma validate my-site
pluma serve my-site 8000          # open http://localhost:8000/
```

To run it under your own web server, or to deploy it:

```bash
pluma link my-site http://localhost/my-site/public/
pluma build my-site my-deploy     # point the web server at my-deploy/public
pluma build my-site my-static --static   # plain files for any static host
```

## Specification

Start with [spec/SPEC.md](spec/SPEC.md).

| Document | Covers |
| -------- | ------ |
| [SPEC](spec/SPEC.md) | The core rule: one source of truth |
| [CONTENT](spec/CONTENT-SPEC.md) | Layout of a site, bodies and assets |
| [COLLECTION](spec/COLLECTION-SPEC.md) | Blog and docs layouts |
| [TAXONOMY](spec/TAXONOMY-SPEC.md) | Categories, tags and custom taxonomies |
| [COMPONENT](spec/COMPONENT-SPEC.md) | Forms and other components (proposed) |
| [LAYOUT](spec/LAYOUT-SPEC.md) | Sections, hero and banner, widgets |
| [CLASS](spec/CLASS-SPEC.md) | Class names |
| [THEME](spec/THEME-SPEC.md) | Themes and tokens |
| [ROUTING](spec/ROUTING-SPEC.md) | URLs, redirects and discovery files |
| [SEO](spec/SEO-SPEC.md) | Sitemap |
| [ENV](spec/ENV-SPEC.md) | Secrets and `.env` |
| [SECURITY](spec/SECURITY-SPEC.md) | Safety rules |
| [ENGINE](spec/ENGINE-SPEC.md) | Engines and how `pluma` runs them |

Fields are defined by the [schemas](schemas/README.md). `MUST`, `MUST NOT` and `SHOULD` in the
documents are conformance requirements. Not every rule is checked automatically yet.

## License

Private. All rights reserved. Open sourcing has not been decided.
