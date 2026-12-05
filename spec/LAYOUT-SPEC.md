# LW CMS Layout Specification

Status: Proposed. Not yet agreed, in the schemas or implemented.

How a page is put together: its sections, its header, and the widget areas around it.

## Sections

Today every page body is wrapped in one `article` and `container`, so a body cannot have
full-width sections. Proposed:

| ID | Rule |
| -- | ---- |
| LAY-1 | A page body whose top level is only `section` elements is placed directly in `main`. Each section writes its own wrapper. |
| LAY-2 | A page body with no top-level `section` is wrapped by the engine in one section. |
| LAY-3 | A body MUST NOT mix the two. |
| LAY-4 | Articles keep the `article` structure. |

```html
<section class="section">
  <div class="container"><h2>Services</h2>…</div>
</section>
<section class="section alternate">
  <div class="container"><h2>Work</h2>…</div>
</section>
```

The body decides, so there is no setting to keep in step with it. Themes style `section`;
`alternate` is a proposed variant for a contrasting background.

## Page header: hero or banner

The engine renders the header, with the page's `h1`, from the page entry.

| Style | Class | Default for | Look |
| ----- | ----- | ----------- | ---- |
| `hero` | `hero` | The home page | Large introduction |
| `banner` | `banner` | Other pages | Short title band |
| `plain` | none | Articles | Title above the text |

```json
"/": {
  "title": "Home",
  "source": "content/pages/home.html",
  "banner": { "title": "We build things", "subtitle": "…", "label": "Studio",
              "image": { "src": "/assets/hero.jpg", "alt": "" },
              "actions": [ { "href": "/contact/", "label": "Talk to us" } ] }
}
```

`banner.title` defaults to the page title. `style` is given only to override the default.
`label`, `title` and `subtitle` are already in the page schema, but the PHP engine does not render
them yet.

## Widgets

A widget is a block placed in an area around the content.

| Area | Shown |
| ---- | ----- |
| `footer` | Every page |
| A named sidebar | Pages and collections that name it |

```json
"widgets": {
  "footer": [ { "type": "mailchimp", "name": "newsletter" } ],
  "main": [
    { "type": "recent", "title": "Recent posts", "collection": "blog", "count": 5 },
    { "type": "terms", "title": "Topics", "taxonomy": "tag", "collection": "blog" },
    { "type": "html", "title": "About", "source": "content/widgets/about.html" }
  ]
},
"collections": { "blog": { "sidebar": "main" } }
```

| Type | Shows |
| ---- | ----- |
| `html` | An HTML fragment, under the body rules. For anything site-specific |
| `recent` | Latest articles of a collection |
| `terms` | Terms of a taxonomy that have articles |
| `form`, `mailchimp` | A component instance (COMPONENT-SPEC.md) |

| ID | Rule |
| -- | ---- |
| WID-1 | Widgets are defined once, in their area. Pages and collections only name a sidebar. |
| WID-2 | `footer` is reserved for the footer area. Footer link groups stay in `site.footer`. |
| WID-3 | A docs collection shows its navigation first, then the sidebar's widgets. |
| WID-4 | On small screens a sidebar follows the content. |

Proposed classes: `banner`, `hero`, `widgets`, `widget`.

## Open questions

| Question | Proposal |
| -------- | -------- |
| Other areas, such as above the content | Footer and sidebars only at first |
| Different footer widgets on some pages | One footer for the whole site |
