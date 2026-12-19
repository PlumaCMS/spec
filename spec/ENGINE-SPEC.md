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

An engine's `pluma-engine.json` MUST be in the root of its package.

## Command line contract

An engine MAY plug into the `pluma` tool with an `pluma-engine.json` file in its root, described by
`engine.schema.json`. The arguments typed after the command are appended to the manifest's.

| Command | Arguments | Does |
| ------- | --------- | ---- |
| `serve` | `<site> [port]` | Previews a site locally |
| `link` | `<site> <url>` | Lets a local web server run the site in place |
| `build` | `<site> <output>` | Produces a deployable copy |

- `pluma` MUST run only engines the user has registered, never one found inside a site.
- `pluma` MUST validate a site before `build`.
- A command MUST exit non-zero on failure.
