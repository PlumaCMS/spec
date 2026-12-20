# Pluma CMS Accessibility Specification

Status: Draft 0.1

The target is [WCAG 2.2](https://www.w3.org/TR/WCAG22/) level AA. The engine owns what it writes, the
theme owns how it looks, and authors own what they write. A conforming site needs all three.

## Engine

| ID | Rule |
| -- | ---- |
| ACC-1 | Pages MUST state their language, and have one `h1`, a skip link and the landmarks of LAY-11 to LAY-13. |
| ACC-2 | The current page in a navigation MUST be marked with `aria-current="page"`, not by a class or color alone. A main or footer navigation link to a parent of the current URL, such as `/blog/` on a post, MUST be marked `aria-current="true"`. The home link is never marked as a parent. |
| ACC-3 | Controls MUST be native elements with a name, and work with a keyboard. A control that needs a script MUST be hidden until the script runs, leaving the content usable without it. |
| ACC-4 | Every form field MUST have a label. An error MUST be tied to its field, and a result announced. |
| ACC-5 | Icons the engine writes MUST be hidden from screen readers and their control named. |
| ACC-6 | Words the engine writes SHOULD be settable for the site's language. |

## Theme

THM-3 (contrast), THM-4 (visible focus), THM-5 (reduced motion) and THM-6 (reflow) apply. In
addition:

| ID | Rule |
| -- | ---- |
| ACC-7 | Controls and links that stand alone SHOULD be at least 24 by 24 CSS pixels. |
| ACC-8 | A fixed header MUST NOT cover the element that has focus (LAY-6). |

## Content

| ID | Rule |
| -- | ---- |
| ACC-9 | Every image has `alt` text, empty only when decorative (CONTENT-SPEC.md). |
| ACC-10 | Headings SHOULD not skip a level. |
| ACC-11 | Link text SHOULD make sense on its own. |
| ACC-12 | A chart or diagram SHOULD have its figures or meaning in text too. |

## Checking

`pluma validate` checks `alt`, the first heading level and the single `h1`. Contrast, focus, reflow and
later headings need review or an audit tool, which `pluma` does not have yet. Passing validation is not
a claim of WCAG conformance.

## Known gap

The reference engine writes some words only in English: the skip link, navigation names, "Back to
top", "Page 2", "No articles yet.", its own 404 page and the month names in dates.
