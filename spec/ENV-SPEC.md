# LW CMS Environment Specification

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
| ENV-1 | `.env` is read from the site directory. A deployment layout MAY define its own place outside the public directory. `LW_ENV_FILE`, set in the real environment, names another file. |
| ENV-2 | `.env` MUST NOT be served, be in the public directory or be in version control. New sites MUST ignore it. |
| ENV-3 | Building MUST NOT copy a site's `.env` into a deployment, or remove the deployment's own. |
| ENV-4 | A variable set in the real environment takes precedence over the file. A missing file is not an error. |

## Format

UTF-8 text, one setting per line, with LF or CRLF endings.

```
# a comment
LW_MAIL_PROVIDER=resend
LW_MAIL_KEY="re_example"
LW_MAIL_FROM='Example Studio <website@example.com>'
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

The `LW_` prefix is reserved.

| Name | Meaning |
| ---- | ------- |
| `LW_SITE_URL` | Overrides `site.url` |
| `LW_MAIL_PROVIDER` | `server` (the platform's mail function), `resend`, `sendgrid`, `ses` or `mailgun`. A service is recommended |
| `LW_MAIL_KEY`, `LW_MAIL_SECRET` | The service's credentials |
| `LW_MAIL_REGION`, `LW_MAIL_DOMAIN` | Where the service needs them |
| `LW_MAIL_FROM` | Sender address |
| `LW_TURNSTILE_SECRET` | Cloudflare Turnstile secret key |
| `LW_TRUSTED_PROXY` | The proxy whose forwarding headers are believed |

Only `LW_SITE_URL` is used so far. The others arrive with components.
