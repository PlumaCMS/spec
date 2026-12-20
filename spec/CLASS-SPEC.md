# Pluma CMS Class Specification

Status: Draft 0.1

## Naming

| ID | Rule |
| -- | ---- |
| CLS-1 | Standard class names are plain lower-case words, joined by a single hyphen where needed. |
| CLS-2 | Names MUST NOT use `--`, `__` or similar notations. |
| CLS-3 | A variant is a second class: `class="button primary"`. |
| CLS-4 | State is expressed with HTML and ARIA attributes, such as `aria-current="page"`, not classes. |
| CLS-5 | Prefer a native element and a descendant selector over a new class. |
| CLS-6 | The standard depends on no CSS framework. |

Themes style a variant together with its component (`.button.primary`), never the variant alone.

## Body classes

The engine marks `body` with the kind of content, so a theme can style one kind apart from another
(`.single-post img`, `.collection-index .collection-item`). Every body has `site`, then:

| Class | When |
| ----- | ---- |
| `page` | A page from `site.pages`; `home` as well on `/` |
| `single-post` | An article of any collection |
| `collection-index` | A collection's listing; `term-index` as well on a term page |
| `blog`, `docs` | Collection listings and articles, by the collection's layout |
| `not-found` | The 404 page, instead of the others. It has a banner with the heading and one section with a link home, or the site's `notFound` page |

| ID | Rule |
| -- | ---- |
| CLS-7 | An engine MUST add these body classes, and MUST NOT add others, except the ones a page names in `bodyClass`. |
| CLS-8 | A page MAY set `bodyClass` to a space-separated list of class names. They follow the standard ones. Use it for the rare page whose style differs, and put the rules in `custom.css`. |

## Layout classes

Emitted by the engine. Every theme styles these.

| Class | Element |
| ----- | ------- |
| `site` | `body` |
| `skip-link` | Link to the main content |
| `site-header`, `site-main`, `site-footer` | Page regions; header variant `fixed` |
| `container` | Width-limited wrapper |
| `site-brand` | Home link: the site name or brand fragment |
| `has-submenu`, `submenu-button`, `submenu` | A menu item with a drop-down, its button and its list |
| `menu-button` | Button that opens the navigation on narrow screens |
| `color-toggle` | Header button that switches between light and dark (THEME-SPEC.md, THM-14) |
| `header-extra` | A site's addition after the navigation |
| `scroll-top` | Link back to the top of the page |
| `site-nav` | Main navigation |
| `section` | Page content; variant `alternate` for a contrasting band |
| `page-hero`, `banner` | Page headers |
| `widgets`, `widget` | A widget area and each block in it. A widget also has a class for its type: `html`, `recent` or, for a `terms` widget, `term-list` (not `terms`, which is an article's terms). A `term-list` has `data-taxonomy` with the taxonomy id |
| `count` | The number after a term in a `terms` widget with `showCounts` |
| `article`, `article-header`, `article-body` | One page or article |
| `subtitle`, `lead`, `meta` | Supporting text |
| `collection`, `collection-item` | Article listing |
| `pagination` | Page numbers of a listing; items may have `span.gap` |
| `more` | The link to an article in a listing |
| `back` | The link from an article to its listing |
| `formats` | Links to the Markdown and JSON versions (AI-SPEC.md) |
| `after` | Widgets below an article |
| `before-nav-bar`, `after-nav-bar`, `start-main-content`, `end-main-content`, `start-footer`, `end-footer` | The site's fragments at each hook (LAYOUT-SPEC.md) |
| `before-article`, `after-article` | The site's fragments at the start and end of an article |
| `terms` | An article's categories, tags and other terms. Each `p` has `data-taxonomy` with the taxonomy id |
| `with-sidebar`, `sidebar` | Wrapper and side column; variant `trailing` puts the column after the content |
| `side` | Docs column holding navigation and widgets |
| `pager` | Previous and next links |
| `filter`, `filter-none` | The title filter of a docs navigation and its no-match message |
| `author`, `profiles`, `updated` | Parts of an article's `meta` line |
| `collection-home` | The docs navigation's link to the listing |
| `topics`, `topic` | A docs listing shown as one block per term (COLLECTION-SPEC.md) |

## Content classes

For use inside bodies. Every theme styles these, so content keeps working when the theme changes.

| Class | Variants | Use |
| ----- | -------- | --- |
| `button` | `primary` | A link that stands out |
| `card` | | A boxed group |
| `notice` | `warning` | A callout |
| `columns` | | Children side by side, stacking on small screens |
| `center` | | Centered content |

Content MAY use other classes. A theme is not required to style them. The `pluma-` prefix is reserved.
