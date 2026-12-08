# LW CMS Component Specification

Status: Draft 0.1 for `lw-form`, which is in the schemas and the PHP engine. `lw-mailchimp` and the
rest are proposed and not implemented.

A component is a feature that needs more than HTML: a contact form, a signup form, later a members
area or a cart. The standard defines what it does. Each engine implements it in its own language.

## Parts

| Part | Where |
| ---- | ----- |
| Contract | This specification and its schemas |
| Settings | `site.json` `components`, by component and instance name |
| Placement | An `lw-` element in a body or hero, written as `<lw-form name="contact"></lw-form>` |
| Secrets and per-machine values | `.env` (ENV-SPEC.md) |
| Code | The engine |

```json
"components": {
  "form": { "contact": {
  "recipient": "hello@example.com",
  "subject": "New message",
  "submit": "Send message",
  "success": "Thank you. Your message has been sent.",
  "fields": [
    { "name": "name", "type": "text", "label": "Your name", "required": true, "width": "half" },
    { "name": "email", "type": "email", "label": "Email", "required": true, "width": "half" },
    { "name": "topic", "type": "select", "label": "Topic", "options": { "sales": "Sales", "support": "Support" } },
    { "name": "message", "type": "textarea", "label": "Message", "required": true }
  ]
}
```

Field types: `text`, `email`, `tel`, `textarea`, `select`, `checkbox`. Names are lowercase letters,
digits and underscores, start with a letter and are unique. Names starting `lw_` and `website_url`
are the engine's. `maxLength` defaults to 255, or 10000 for `textarea`.

| Setting | Does |
| ------- | ---- |
| `placeholder` | Hint inside an empty field, or a select's first, unchosen entry |
| `hideLabel` | Hides the label visually. Every field has one; a placeholder does not replace it |
| `width` | `half` puts two such fields side by side where there is room |
| `class`, `inputClass`, `buttonClass` | Extra classes, for a site's own styles |
| `turnstileSiteKey` | Adds Cloudflare Turnstile; needs `LW_TURNSTILE_SECRET` |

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

Mailchimp handles validation, confirmation and spam, so no secrets are needed.

## Classes

| Class | Element |
| ----- | ------- |
| `form` | The `form` element |
| `field` | One field with its label; also `half`, `checkbox`, `actions` (the button) |
| `hidden-label` | A label kept for screen readers only |
| `field-error` | A field's error, named by the field's `aria-describedby` |
| `form-status` | The message after a submission; also `error` |
| `button` | The submit button |

A theme MUST style them.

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
