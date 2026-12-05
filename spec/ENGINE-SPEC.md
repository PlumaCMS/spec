# LW CMS Engine Specification

Status: Draft 0.1

An engine renders conforming sites. Its language and internals are its own concern.

## Requirements

- An engine MUST meet the content, routing, SEO and security specifications.
- A site MUST NOT need to name or contain an engine.

## Command line contract

An engine MAY plug into the `lw` tool with an `lw-engine.json` file in its root, described by
`engine.schema.json`. The arguments typed after the command are appended to the manifest's.

| Command | Arguments | Does |
| ------- | --------- | ---- |
| `serve` | `<site> [port]` | Previews a site locally |
| `link` | `<site> <url>` | Lets a local web server run the site in place |
| `build` | `<site> <output>` | Produces a deployable copy |

- `lw` MUST run only engines the user has registered, never one found inside a site.
- `lw` MUST validate a site before `build`.
- A command MUST exit non-zero on failure.
