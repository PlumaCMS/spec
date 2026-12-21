# Pluma CMS Security Specification

Status: Draft 0.1

Language-agnostic. MUST / MUST NOT are conformance requirements.

## Principle

Keep input as typed. Validate it where it is read. Escape it where it is output.
Safety is the engine's job, not each site's.

## Rules

| ID | Rule | Enforced by |
| -- | ---- | ----------- |
| IN-1 | Site and component code MUST read request data only through the engine's request interface. | Static check |
| IN-2 | The engine MUST NOT rewrite input globally. | Engine test |
| IN-3 | Every read MUST declare a type (text, email, slug, int, enum). Values of the wrong shape, such as an array where text is expected, MUST be rejected. | Request interface, engine test |
| OUT-1 | Templates MUST escape all values by default, for the context they appear in (text, attribute, URL, JSON-LD). | Renderer, fixtures with hostile input |
| OUT-2 | Unescaped HTML MUST be explicitly marked as trusted, and MUST NOT contain request data. | Type system, static check |
| OUT-3 | URLs from content or input MUST be limited to allowed schemes (http, https, mailto, tel, relative). | Renderer, fixtures |
| OUT-4 | On a site whose `url` is `https`, a resource a page loads, such as an image (`src`, `srcset`, `poster`), MUST use `https` or a relative address, so no visitor's browser reports mixed content. A site whose `url` is `http` follows its own protocol: its pages may load `http` resources, and the engine's policy allows them. A link (`href`) is not a resource. A namespace, such as `xmlns` in an SVG or the sitemap's, is a name, not an address: it MUST keep its published `http://` form, and changing it breaks the file. | `pluma validate`, CSP `img-src` |
| REQ-1 | Every state-changing request from a browser form MUST pass CSRF verification. | Engine default, HTTP test |
| REQ-2 | Session cookies MUST be HttpOnly, Secure over HTTPS, and SameSite=Lax or stricter. Session IDs MUST be regenerated on privilege change. | Engine default, HTTP test |
| REQ-3 | Client IP MUST NOT be taken from forwarding headers unless the sending proxy is configured as trusted. | Request interface, HTTP test |
| REQ-4 | The canonical host and base URL MUST come from site configuration, not the Host header. | Engine, HTTP test |
| FS-1 | File paths MUST NOT be built from unvalidated input, and MUST resolve inside an allowed directory. | Engine, hostile fixtures |
| FS-2 | Only the public directory MUST be web accessible. | Conformance test |
| SEC-1 | Secrets MUST be kept in the environment (ENV-SPEC.md), never in site.json, content, themes or the public directory. | Static check |
| SEC-2 | Secrets MUST NOT be passed in URLs. | Static check, review |
| SEC-3 | `site.json` and `.env` files MUST NOT be in the public directory. | Static check |
| SEC-4 | `.env` files, other than `.env.example`, MUST NOT be in version control. New sites MUST ignore them. A secret that was ever committed MUST be changed. | Static check, new sites |
| ERR-1 | Production responses MUST NOT include exception messages, paths or stack traces. | Engine default, HTTP test |
| HDR-1 | The engine MUST send X-Content-Type-Options, Referrer-Policy, frame protection and a Content-Security-Policy by default. | HTTP test |
| PW-1 | Passwords, where used, MUST be stored with the platform's adaptive password hash and MUST NOT be trimmed or filtered. | Engine test, review |

## Enforcement

1. By default: the engine does the safe thing with no site code.
2. Static check: validation fails on direct request access, unmarked raw output or exposed secrets.
3. Conformance: every engine passes the same hostile-input fixtures and HTTP tests.

A site that fails any MUST is not conforming. Automated checks do not replace review,
particularly for trusted HTML and native templates.
