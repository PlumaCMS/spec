# Pluma CMS Environment Specification

Status: Draft 0.1

Secrets, and values that differ between machines, are kept in `.env`. Everything else is in
`site.json` and content, which are tracked in version control and deployed.

| File | Holds | Version control |
| ---- | ----- | --------------- |
| `site.json` | The site. No secrets | Tracked |
| `.env` | Secrets and per-machine values | Never |
| `.env.example` | The names a deployment needs, without secret values | Tracked |

## Location

| ID | Rule |
| -- | ---- |
| ENV-1 | `.env` is read from the site directory. A deployment layout MAY define its own place outside the public directory. `PLUMA_ENV_FILE`, set in the real environment, names another file. |
| ENV-2 | `.env` MUST NOT be served, be in the public directory or be in version control. New sites MUST ignore it. |
| ENV-3 | Building MUST NOT copy a site's `.env` into a deployment, or remove the deployment's own. |
| ENV-4 | A variable set in the real environment takes precedence over the file. A missing file is not an error. |
| ENV-12 | The address of the site is `PLUMA_SITE_URL`, and `site.json` MUST NOT have a `url`. An address in `site.json` would differ between a machine and the server, so `site.json` would have to stay out of version control and could not be shared or edited by a tool. An engine MUST NOT start without an address, and its error MUST name `PLUMA_SITE_URL`. `pluma validate` MUST report a `url` in `site.json` as an error, and a missing address as a warning, because a copy of the repository has none until its owner sets one. |

## Format

UTF-8 text, one setting per line, with LF or CRLF endings.

```
# a comment
PLUMA_MAIL_PROVIDER=smtp
PLUMA_MAIL_PASSWORD="example-only"
PLUMA_MAIL_FROM='Example Studio <website@example.com>'
```

| ID | Rule |
| -- | ---- |
| ENV-5 | A line is blank, a comment starting with `#`, or `NAME=value`. Space around the name and value is ignored. |
| ENV-6 | Names are capital letters, digits and underscores, not starting with a digit. Each appears once. |
| ENV-7 | An unquoted value is literal. It MUST NOT contain a quote at its start, or a `#` after a space. |
| ENV-8 | A single-quoted value is literal. A double-quoted value allows `\\`, `\"`, `\n` and `\t`, and no other backslash. Only a comment may follow the closing quote. |
| ENV-9 | There is no variable expansion, `export` keyword or multi-line value. |
| ENV-10 | Any other line makes the whole file invalid. Errors name the line, never its content. |
| ENV-11 | Loading `.env` MUST NOT change the process environment. |

Every loader MUST pass the cases in [../conformance/env.json](../conformance/env.json).

## Names

The `PLUMA_` prefix is reserved.

| Name | Meaning |
| ---- | ------- |
| `PLUMA_SITE_URL` | The address of the site: `http` or `https`, with a trailing slash. Required (ENV-12) |
| `PLUMA_MAIL_PROVIDER` | `smtp` (recommended) or `server`, the platform's mail function |
| `PLUMA_MAIL_FROM` | Sender: `address` or `Name <address>` |
| `PLUMA_MAIL_HOST` | SMTP server |
| `PLUMA_MAIL_PORT` | SMTP port, default 587 |
| `PLUMA_MAIL_USER`, `PLUMA_MAIL_PASSWORD` | SMTP sign-in, if the server needs one |
| `PLUMA_MAIL_SECURE` | `tls` (STARTTLS, default), `ssl`, or `none` for a local test server |
| `PLUMA_TURNSTILE_SECRET` | Cloudflare Turnstile secret key |
| `PLUMA_TRUSTED_PROXY` | The proxy whose forwarding headers are believed |

The mail and Turnstile names are used by the `pluma-form` component.
