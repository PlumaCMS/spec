# Pluma CMS Versioning Specification

Status: Draft 0.1

A site states the version it was written for in `site.specVersion`, as `major.minor`.

| ID | Rule |
| -- | ---- |
| VER-1 | Before 1.0, any version may change anything. |
| VER-2 | From 1.0, a minor version only adds. A site written for an earlier minor version of the same major stays conforming. |
| VER-3 | A major version may remove or change. It MUST come with written upgrade steps, and SHOULD come with a tool that applies them. |
| VER-4 | An engine or tool MUST refuse a `specVersion` it does not support, and say which it does (DST-6). |
| VER-5 | A rule ID is never reused for a different rule. |

## During 0.1

Features are added to 0.1 as it is drafted. An older engine or `pluma` does not know a newer setting:
`pluma validate` rejects it, and an engine may ignore it. Update `pluma` and the engine together, and
read the engine's release notes. The engine's version constraint in `composer.json` or its like
(DST-4) is what records which engine a site needs.
