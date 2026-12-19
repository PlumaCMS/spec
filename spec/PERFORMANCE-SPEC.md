# Pluma CMS Performance Specification

Status: Draft 0.1

## Targets

Measured on a mobile connection, at the 75th percentile of visits
([Core Web Vitals](https://web.dev/articles/vitals)).

| Measure | Target |
| ------- | ------ |
| Largest Contentful Paint | 2.5 seconds or less |
| Interaction to Next Paint | 200 milliseconds or less |
| Cumulative Layout Shift | 0.1 or less |

## Rules

| ID | Rule |
| -- | ---- |
| PRF-1 | Content MUST be readable without scripts. Scripts are deferred (AST-8). |
| PRF-2 | The base theme SHOULD stay under 30 KB of CSS and 10 KB of JavaScript, uncompressed, and load no framework (CLS-6). |
| PRF-3 | An engine SHOULD allow browsers to cache assets, and compress text responses or leave it to the web server. |
| PRF-4 | An engine MAY combine a site's own style sheets and scripts if their order and effect stay the same. It MUST NOT require a build step to run a site. |
| PRF-5 | Images SHOULD be sized for where they appear, and state their dimensions so the page does not shift. |
| PRF-6 | Pages with a form MUST NOT be cached (COMPONENT-SPEC.md). |

The reference engine does not yet meet PRF-3 itself, combine files or add image dimensions.
