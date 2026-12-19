# Pluma CMS Conformance Specification

Status: Draft 0.1

"MUST", "SHOULD" and "MAY" are requirements, recommendations and options. Every rule with an ID
can be cited in a finding or a test.

## Who can conform

| Kind | Conforms when |
| ---- | ------------- |
| Site | Its data matches the schemas, and it breaks no MUST that concerns content, data or theme. `pluma validate` passing is necessary, not sufficient. |
| Engine | For every conforming site it meets the content, layout, routing, SEO, security and accessibility rules for engines, and runs no code from the site's content. |
| Tool | It accepts every conforming site, writes only conforming data, and follows THM-9 and the rules of ENGINE-SPEC.md. |

| ID | Rule |
| -- | ---- |
| CNF-1 | A claim of conformance MUST name the specification version and the kind. |
| CNF-2 | An engine or tool MUST NOT claim conformance while it knowingly breaks a MUST. It may list the rules it does not meet. |
| CNF-3 | Optional parts (MAY) do not affect conformance, but an engine that does one MUST follow its rules. |

## Testing an engine

A suite renders shared fixture sites and checks the HTML and HTTP responses, not the engine's
internals. HTML is compared after parsing, not as strings. Fixtures include hostile input (OUT-1 to
OUT-3, IN-3, FS-1).

That suite is not written yet. Today each project has its own tests, and `.env` loading is the only
area with shared cases. So no engine can yet be shown to conform.
