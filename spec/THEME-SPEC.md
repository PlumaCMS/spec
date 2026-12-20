# Pluma CMS Theme Specification

Status: Draft 0.1

A theme is CSS. It MUST NOT require changes to markup.

## Files

```
public/assets/theme/
├── tokens.css    design values
├── theme.css     rules that use them
└── custom.css    the site's own overrides
```

A site lists them, in order, in `site.json` `styles`, with `custom.css` last. The site's own script is
`public/assets/js/custom.js`, listed in `site.json` `scripts`.

`tokens.css` and `theme.css` are the base theme. A site's own changes, including new token values,
belong in `custom.css`, so the base theme can be replaced without losing them.

## Tokens

`tokens.css` MUST define these custom properties on `:root`:

`--color-primary`, `--color-background`, `--color-surface`, `--color-text`, `--color-muted`,
`--color-border`, `--color-focus`, `--font-body`, `--font-heading`, `--font-size`,
`--line-height`, `--container-width`, `--space`, `--radius`.

The `--` that begins a CSS custom property is CSS syntax, not a class naming style.

## Requirements

| ID | Rule |
| -- | ---- |
| THM-1 | A theme MUST style the layout and content classes in CLASS-SPEC.md. |
| THM-2 | Colors and fonts in `theme.css` SHOULD come from tokens. |
| THM-3 | Text contrast MUST meet WCAG AA. |
| THM-4 | Keyboard focus MUST be visible. |
| THM-5 | Nonessential motion MUST respect `prefers-reduced-motion`. |
| THM-6 | Pages MUST reflow on small screens without horizontal page scrolling. |
| THM-7 | A theme SHOULD NOT load files from other origins. |
| THM-8 | A site's own styles SHOULD be in `custom.css` or other files listed after the base theme. |
| THM-9 | Tools MUST NOT change the base theme except when explicitly asked to, and MUST NOT change `custom.css` or other files of the site's own. |
| THM-11 | The base theme includes `menu.js`, listed in `site.json` `scripts`, which makes the menu button work (LAY-10). Themes style `.menu-button`, and the navigation while `.has-menu` is set on `html`. |
| THM-12 | A theme SHOULD use one content width, `--container-width`, for the header, every page and the footer, so the layout does not change width between pages. A site that wants another width sets the token or overrides `.container` in `custom.css`. |
| THM-10 | Replacing the base theme MUST NOT add a base file to `styles` that the site does not list. A site may use its own layout file instead. |
| THM-17 | A tool that updates the base theme MUST replace only files that are unchanged from an earlier release, unless told to replace edited ones, and then MUST keep a copy outside `public/`. |
| THM-18 | An update MUST be able to report what it would change without changing it. |
| THM-19 | A layout file written by migration MAY be given rules it lacks. Its existing rules MUST NOT be changed. |
| THM-20 | A theme MUST show a table as a table, with rows filling its width. It SHOULD set `display: block` on one only on narrow screens, so it can scroll sideways, or where a special case needs it. |

## Color schemes

A theme MAY offer a light and a dark scheme. The site chooses whether visitors can switch.

```json
"colorScheme": { "toggle": true, "default": "system" }
```

| Setting | Values | Default |
| ------- | ------ | ------- |
| `toggle` | `true` adds a button to the header that switches between light and dark | `false` |
| `default` | `system`: the visitor's device. `light` or `dark`: that scheme until the visitor chooses | `system` |

| ID | Rule |
| -- | ---- |
| THM-13 | `tokens.css` defines the light values on `:root`. The dark values go under `:root[data-theme="dark"]`, and under `@media (prefers-color-scheme: dark)` for a page that has no `data-theme`. `:root[data-theme="light"]` MUST always give the light values. |
| THM-14 | The toggle is `button.color-toggle`, hidden until `/assets/theme/scheme.js` runs. The script stores the choice on this device only, sets `data-theme` on `html` and `aria-pressed` on the button. Without it, the `default` applies. |
| THM-15 | Both schemes MUST meet THM-3. A site's own colors belong in `custom.css`, for both schemes. |
| THM-16 | An engine sets `data-theme` on `html` only when `default` is `light` or `dark`. |
