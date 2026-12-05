# LW CMS Component Specification

Status: Proposed. Not yet agreed, in the schemas or implemented.

A component is a feature that needs more than HTML: a contact form, a signup form, later a members
area or a cart. The standard defines what it does. Each engine implements it in its own language.

## Parts

| Part | Where |
| ---- | ----- |
| Contract | This specification and its schemas |
| Settings | `site.json` `components`, by component and instance name |
| Placement | An `lw-` element in a body, or a widget area (LAYOUT-SPEC.md) |
| Server settings and secrets | The server configuration file, outside the site |
| Code | The engine |

```json
"components": {
  "form": { "contact": { "...": "..." } },
  "mailchimp": { "newsletter": { "...": "..." } }
}
```

```html
<lw-form name="contact"></lw-form>
<lw-mailchimp name="newsletter"></lw-mailchimp>
```

## Rules for every component

| ID | Rule |
| -- | ---- |
| CMP-1 | A component's element, attributes and settings MUST be those of its contract. Anything else fails validation. |
| CMP-2 | `name` MUST refer to an instance in `site.json`. An instance may be placed on many pages, once on each. |
| CMP-3 | A site MUST NOT contain component code, scripts or secrets. |
| CMP-4 | An engine MUST list the components it implements in `lw-engine.json`. `lw` MUST refuse to serve, link or build a site that uses one the engine lacks. |
| CMP-5 | The engine MUST build the Content-Security-Policy from the components a page uses, allowing only the origins their contracts name. Sites do not write the policy. |
| CMP-6 | Output MUST use standard class names, be usable without JavaScript unless the contract says otherwise, and meet the accessibility target. |
| CMP-7 | A component missing server settings MUST NOT appear to work. The engine shows an unavailable notice and logs the cause. |

## Server configuration

One JSON file per deployment, outside the site and public directories, named by the
`LW_SERVER_CONFIG` environment variable. An engine MAY define a default location for hosts that
cannot set variables.

```json
{
  "mail": { "provider": "resend", "key": "…", "from": "website@example.com" },
  "turnstile": { "secret": "…" },
  "trustedProxy": "cloudflare"
}
```

`provider` is `server` (the platform's own mail function), or a service. `resend`, `sendgrid`, `ses`
and `mailgun` are recommended over `server` for delivery. An engine states which it supports.

## `lw-form`

A form the engine receives and emails.

```json
"contact": {
  "recipient": "hello@example.com",
  "subject": "New message",
  "submit": "Send message",
  "success": "Thank you. Your message has been sent.",
  "turnstileSiteKey": "…",
  "fields": [
    { "name": "name", "type": "text", "label": "Your name", "required": true },
    { "name": "email", "type": "email", "label": "Email", "required": true },
    { "name": "topic", "type": "select", "label": "Topic", "options": { "sales": "Sales", "support": "Support" } },
    { "name": "message", "type": "textarea", "label": "Message", "required": true }
  ]
}
```

Field types: `text`, `email`, `tel`, `textarea`, `select`, `checkbox`. Names are lowercase letters,
digits and underscores, start with a letter and are unique. `maxLength` defaults to 255, or 10000
for `textarea`.

### Handling a submission

The form posts to its page's URL. The engine applies these steps in order.

| ID | Step |
| -- | ---- |
| FRM-1 | Refuse oversized requests, and values that are not single text values (IN-3). |
| FRM-2 | Rate limit by client address, default 3 in 10 minutes, counted atomically. Forwarded addresses are used only from a configured trusted proxy (REQ-3). |
| FRM-3 | Verify a CSRF token that works once and expires within an hour (REQ-1, REQ-2). |
| FRM-4 | If the hidden honeypot field is filled, answer as if sent, send nothing, and log it. |
| FRM-5 | Validate fields: required, type, length, allowed select values. On error, return 422 with the values refilled and each error tied to its field. |
| FRM-6 | With Turnstile configured, refuse a failed check. If the service cannot be reached, continue and flag the message. |
| FRM-7 | Score for spam, including submission faster than 3 seconds and links or sales wording. Flagged messages are still sent, with a tagged subject. |
| FRM-8 | Send as plain text, with the visitor's address as Reply-To and never as From. Text is delivered as typed. |
| FRM-9 | Report success only if the mail function or service confirms it accepted the message. Otherwise show an error, keep the values, and log it. |
| FRM-10 | After success, redirect (303) so reloading does not send again. |

Pages with a form MUST NOT be cached. Submissions are not stored. Turnstile is the only part that
uses JavaScript; it allows `https://challenges.cloudflare.com` for scripts and frames.

## `lw-mailchimp`

Mailchimp's embedded signup form, without its scripts. The browser posts directly to Mailchimp.

```json
"newsletter": {
  "action": "https://example.us1.list-manage.com/subscribe/post?u=…&id=…",
  "submit": "Subscribe",
  "name": false
}
```

| ID | Rule |
| -- | ---- |
| MC-1 | `action` is the form address from Mailchimp's embed code. It MUST be `https` on a `list-manage.com` host. |
| MC-2 | The engine renders an email field, a first-name field if `name` is true, and Mailchimp's honeypot field derived from `action`. |
| MC-3 | The only addition to the page's policy is the `action` origin as a form target. |

Mailchimp handles validation, confirmation and spam, so no server settings are needed.

## Classes

`form`, `field`, `field-error`, `form-status`, plus the `button` classes in CLASS-SPEC.md. A theme
MUST style them.

## Later

Not part of version 1, listed so version 1 does not block them.

| Component | Needs |
| --------- | ----- |
| Private content | One visibility rule honored by pages, listings, terms, sitemap, feed and search; private files outside `public/`; accounts stored outside the site |
| Cart | A provider's hosted checkout, so no card data touches the site; verified webhooks |
| Recent posts | `lw-recent-posts`, output only |

## Open questions

| Question | Proposal |
| -------- | -------- |
| Components outside the standard | Not in version 1; the `html` widget covers static site-specific blocks |
| `recipient` in `site.json` or the server file | `site.json`; it is not a secret and is never served |
