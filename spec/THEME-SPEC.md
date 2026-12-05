# LW CMS Theme Specification

Status: Draft 0.1

A theme is CSS. It MUST NOT require changes to markup.

## Files

```
public/assets/theme/
├── tokens.css    design values
└── theme.css     rules that use them
```

A site lists them, in order, in `site.json` `styles`.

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
