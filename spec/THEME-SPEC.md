# LW CMS Theme Specification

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
