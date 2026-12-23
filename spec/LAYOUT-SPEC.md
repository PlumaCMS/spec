# Pluma CMS Layout Specification

Status: Draft 0.1

How a page is put together: its header, its sections and the widget areas around it.

## Site header

The engine renders the home link and navigation. A site adds to them in `site.json`:

```json
"header": { "fixed": true, "brand": "content/header/brand.html", "extra": "content/header/extra.html" }
```

| Setting | Effect |
| ------- | ------ |
| `fixed` | The header is marked `site-header fixed` and stays at the top while scrolling |
| `brand` | The fragment replaces the site name inside the home link, such as a logo |
| `extra` | The fragment follows the navigation, in `div.header-extra`, such as an action link |
| `id` | The header's id, for the site's own scripts |
| `class`, `menuClass`, `linkClass` | The site's own classes on the header, the menu list and each menu link |

A menu link MAY point to part of a page, such as `/#about`. It needs a `label`.

| ID | Rule |
| -- | ---- |
| LAY-6 | A theme MUST keep a fixed header visible without hiding content, including the targets of in-page links. |
| LAY-7 | Header fragments follow the body rules and MUST NOT contain headings. |
| LAY-10 | When the site has navigation the engine MUST render `button.menu-button` before it, with `hidden`, `aria-expanded="false"` and `aria-controls="site-nav"`, and give the navigation `id="site-nav"`. The base theme's `menu.js` shows the button and toggles `open` on the navigation. Without the script the button stays hidden and the menu stays open. |
| LAY-24 | A main menu item MAY have `children`, one level of links, with a `label` and no `href`: the item only opens the list, and a page for the section is one of its children. The engine renders `li.has-submenu` with a `button.submenu-button`, `disabled`, with `aria-expanded=\"false\"` and `aria-controls`, then `ul.submenu`. The button has `aria-current=\"true\"` while a child or a page under one is current. The script enables the button and toggles `open` on the `li`; Escape closes it. Without the script the links stay listed. Footer links MUST NOT have `children`. |
| LAY-8 | A brand fragment MUST NOT contain links or controls, because it is inside one. It SHOULD give the link a name, such as image `alt` text. |

## Site footer

```json
"footerOptions": { "scrollTop": true, "class": "footer", "extra": "content/footer/extra.html" }
```

| Setting | Effect |
| ------- | ------ |
| `scrollTop` | A link back to the top, `a.scroll-top`, which works without scripts |
| `class` | The site's own classes on the footer |
| `extra` | A fragment placed after the footer |

| ID | Rule |
| -- | ---- |
| LAY-9 | A site's own classes MUST be added to the standard ones, never replace them. |

## Page header: hero or banner

| Header | Written by | Used |
| ------ | ---------- | ---- |
| Hero | The site, as an HTML fragment | Pages that name one |
| Banner | The engine, from the page entry | Every other page, and collection listings |
| Article header | The engine | Articles |

Heroes differ from site to site, so a hero is content:

```json
"/": { "title": "Home", "source": "content/pages/home.html", "hero": "content/heroes/home.html" }
```

```html
<div class="container">
  <h1>We build things</h1>
  <p class="lead">Say it your way.</p>
</div>
```

The engine places it in `<header class="page-hero">`, directly in `main`. The wrapper is not called
`hero`, so a hero may use that class for its own styles without applying them twice. A banner is
`<header class="banner">` holding the `h1`, with optional `banner.label` and `banner.subtitle`.
`banner.title` is given only when it differs from the page title. A collection has the same `banner` for its listing: the collection `title` names it in navigation, links and the browser title, and `banner.title` can be the heading, such as "The Blog" for a collection titled "Blog".

A navigation link's `label` can differ from the target's title, such as the label "Blog" for a page titled "The Blog".

| ID | Rule |
| -- | ---- |
| HERO-1 | `hero` is a `.html` fragment under `content/`. Pages and articles may share one. |
| HERO-2 | A hero follows the body rules of CONTENT-SPEC.md, except for headings. |
| HERO-3 | A hero MUST contain exactly one `h1`. The page MUST NOT also set `banner`. |
| LAY-5 | Articles MUST NOT set `banner` or `sidebar`. |

### Hero templates

One hero can serve many pages. It names what each page fills in, so no title is typed twice:

```html
<div class="container">
  <h1><pluma-title></pluma-title></h1>
  <p class="subtitle"><pluma-subtitle></pluma-subtitle></p>
  <p class="lead"><pluma-summary></pluma-summary></p>
  <pluma-byline></pluma-byline>
</div>
```

| Element | Filled with |
| ------- | ----------- |
| `pluma-title` | `banner.title`, else `title` |
| `pluma-subtitle` | `banner.subtitle`, else `subtitle` |
| `pluma-summary` | `summary`, else `description` |
| `pluma-byline` | The `p.meta` line of an article: date, author and last change |

A collection shows a hero above each of its articles with `articleHero`:

```json
"blog": { "path": "/blog/", "title": "Blog", "index": "content/blog/index.json", "articleHero": "content/heroes/post.html" }
```

| ID | Rule |
| -- | ---- |
| HERO-4 | The four elements are written empty and without attributes, and only in a hero (`pluma-author` is for article fragments, LAY-20). The engine MUST escape what it puts in them. One with no value leaves nothing; a theme SHOULD hide the empty paragraph around it. |
| HERO-5 | An article's hero is its own `hero`, else its collection's `articleHero`. It replaces the article header, so the engine writes no other `h1`. An article MUST NOT repeat `articleHero`. |

## Hooks

A hook is a place where a site adds its own fragments to every page, without a template:

```json
"beforeNavBar": "content/blocks/notice.html",
"endFooter": "content/blocks/copyright.html"
```

```html
<div class="container"><p>&copy; <pluma-year></pluma-year> Example Co.</p></div>
```

| Key | In | Where |
| --- | -- | ----- |
| `beforeNavBar` | `div.before-nav-bar` | Before the site header, such as a notice bar |
| `afterNavBar` | `div.after-nav-bar` | Between the header and the main content |
| `startMainContent` | `div.start-main-content` | First inside main, above any banner or hero |
| `endMainContent` | `div.end-main-content` | Last inside main |
| `startFooter` | `div.start-footer` | First inside the footer |
| `endFooter` | `div.end-footer` | Last inside the footer, such as a copyright line |

| ID | Rule |
| -- | ---- |
| LAY-22 | Each hook is a fragment under `content/`, or a list of them shown in that order. The keys are in `site.json`, for every page, and MAY be set on a page or article entry, which replaces the site's value there; `[]` shows none. An entry MUST NOT repeat the site's value. With nothing to show there is no `div`. |
| LAY-23 | A hook's fragments follow the body rules of CONTENT-SPEC.md and MUST NOT hold a form. The engine adds no width of its own: a fragment brings its own `container` if it wants one. The skip link stays first in `body` (LAY-11). |

## Before and after articles

A collection names fragments to show at the start or end of each of its articles, such as a notice,
an author card or a call to action:

```json
"blog": { "path": "/blog/", "title": "Blog", "index": "content/blog/index.json",
          "afterArticle": ["content/blocks/author.html", "content/blocks/cta.html"] }
```

An article's own entry in `index.json` may set the same keys, for that article alone.

```html
<aside class="card">
  <p>Written by <pluma-author></pluma-author></p>
</aside>
```

| ID | Rule |
| -- | ---- |
| LAY-19 | `beforeArticle` and `afterArticle` are each a fragment under `content/`, or a list of them shown in that order. An article shows its own, else its collection's: its own replaces the collection's, and `[]` shows none. An article MUST NOT repeat the collection's value. They go in `div.before-article`, ahead of `div.article-body`, and `div.after-article`, after the article's terms; with nothing to show there is no `div`. |
| LAY-20 | They follow the body rules of CONTENT-SPEC.md and may hold a form. `<pluma-author></pluma-author>`, written empty and without attributes, is allowed only in them: the engine fills it with the author's name and profile links, as in the byline (COL-16). |
| LAY-21 | Pages MUST NOT set either key. |

## Landmarks

| ID | Rule |
| -- | ---- |
| LAY-11 | The engine MUST write one `header.site-header`, one `main` with `id="main"` and one `footer.site-footer`, with a link to `#main` as the first thing in `body`. |
| LAY-12 | Each `nav` MUST have a name (`aria-label`): the main navigation, each footer group, a docs navigation, the pagination and the previous and next links. |
| LAY-13 | A sidebar is an `aside`, or the `nav` of a docs collection. Articles and listing items are `article` elements. |

## External links

| ID | Rule |
| -- | ---- |
| LAY-18 | A link is external when its address is `http` or `https` on a host other than that of the site address, ignoring a leading `www.`. The engine MUST give each external link, in bodies and fragments too, `target="_blank"` and `rel="noopener"`. A link that already has a `target` keeps it. |

## Responsive behavior

| ID | Rule |
| -- | ---- |
| LAY-14 | The engine MUST write the `viewport` meta tag with `width=device-width, initial-scale=1`, and MUST NOT limit zoom. |
| LAY-15 | A theme MUST show the content at 320 CSS pixels wide without horizontal page scrolling (THM-6). Wide content, such as tables and code, scrolls inside its own box. |
| LAY-16 | On narrow screens a side column moves below the content, in the order a reader needs it, and `columns` stack. |
| LAY-17 | Breakpoints belong to the theme. The standard sets none. |

## Sections

| ID | Rule |
| -- | ---- |
| LAY-1 | A page body whose top level is only `section` elements is placed directly in `main` (or beside a sidebar). Each section writes its own wrapper. |
| LAY-2 | A page body with no top-level `section` is wrapped by the engine in one. |
| LAY-3 | A body MUST NOT mix the two. Comments and space do not count. |
| LAY-4 | Articles keep the `article` structure. |

```html
<section class="section">
  <div class="container"><h2>Services</h2></div>
</section>
<section class="section alternate">
  <div class="container"><h2>Work</h2></div>
</section>
```

## Widgets

A widget is a block in an area around the content.

| Area | Shown |
| ---- | ----- |
| `footer` | Every page |
| Any other name | A sidebar, on the pages and collections that name it |

```json
"widgets": {
  "footer": [ { "type": "html", "title": "About", "source": "content/widgets/about.html" } ],
  "main": [
    { "type": "recent", "title": "Recent posts", "collection": "blog", "count": 5 },
    { "type": "terms", "title": "Topics", "collection": "blog", "taxonomy": "tag" }
  ]
},
"collections": { "blog": { "areas": [
  { "area": "main", "position": "side", "location": ["index"] },
  { "area": "after-post", "position": "below", "location": ["single"] }
] } }
```

A collection lists the areas it shows, each with where and how:

| Setting | Values | Default |
| ------- | ------ | ------- |
| `area` | A name in `site.widgets` | Required |
| `position` | `side`: beside the content, as `aside.sidebar`. `below`: after it, as `aside.after` | `side` |
| `location` | `index`: the listing and term pages. `single`: each article. Either or both | Both |

Pages name one sidebar with `sidebar`.

| Type | Needs | Shows |
| ---- | ----- | ----- |
| `html` | `source` | A fragment under the body rules. For anything site-specific |
| `recent` | `collection`; `count`, default 5 | Its first public articles, in its layout's order. In a blog, each is followed by `span.meta` with its date |
| `terms` | `collection`, `taxonomy`; `showCounts`, default false | Terms that have public articles there. With `showCounts`, each term is followed by `span.count` with its number of public articles |

Components (COMPONENT-SPEC.md) will add widget types.

| ID | Rule |
| -- | ---- |
| WID-1 | Widgets are defined once, in their area. Pages and collections only name an area. A collection's `areas` say where each one shows. |
| WID-2 | `footer` is reserved and MUST NOT be named by a page or collection. There is one footer for the whole site. Footer link groups stay in `site.footer`. |
| WID-3 | A docs collection shows a sidebar's widgets below its navigation. Elsewhere a side area follows the content, and a theme may place it beside it. |
| WID-4 | A widget MUST have exactly the settings of its type, apart from the optional `title`. |
| WID-5 | A widget with nothing to show is left out. |
| WID-6 | In a docs collection every area MUST have the position `side`. |
| WID-7 | Areas of one position and location are shown in the order listed. |
