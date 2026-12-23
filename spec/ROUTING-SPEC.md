# Pluma CMS Routing Specification

Status: Draft 0.1

## URLs

- A trailing slash makes no difference when matching. The canonical URL says which form is preferred.
- A URL that is not defined, or not public, returns 404.

## The 404 page

The engine has a plain one. A site writes its own as `site.notFound`, an entry like a page:

```json
"notFound": { "title": "We could not find that", "source": "content/pages/404.html" }
```

| ID | Rule |
| -- | ---- |
| NF-1 | The response MUST have status 404, `robots` `noindex`, no canonical link and the `not-found` body class. |
| NF-2 | `notFound` defines no URL. It is not in the sitemap, listings or navigation, and MUST NOT hold a form. |

## Redirects

| ID | Rule |
| -- | ---- |
| RED-1 | `site.redirects` maps old URL paths to new targets. Each is a 301 response. |
| RED-2 | An old path MUST NOT be a defined URL. A site-relative target MUST resolve to a public URL or an asset. |
| RED-3 | A redirect MUST NOT point to another redirect. |
| RED-4 | If a collection sets `redirectQuery`, a request for the collection path with that parameter naming a public article MUST redirect to the article. An unknown or private article returns 404. |
| RED-5 | A path ending `/index.php` that otherwise names a defined URL or redirect MUST redirect, so old links keep working. |
| RED-6 | Targets come only from site configuration and content slugs, never from request data. |

## Discovery files

| ID | Rule |
| -- | ---- |
| DIS-1 | An engine MUST serve `/sitemap.xml` (see SEO-SPEC.md) and `/robots.txt`. |
| DIS-2 | A file of that name in `public/` takes precedence over the engine's version. |
| DIS-4 | A `sitemap.xml` or `robots.txt` in `public/` that `pluma generate` wrote (it says so in its first lines) is output, not a source (SOT-6). `pluma validate` MUST warn when its addresses do not start with the site address, because it takes precedence over the engine's current one. A static export (STA-4) replaces such a file with a current one. |
| DIS-3 | The default `robots.txt` allows all crawlers and names the sitemap with its absolute URL. |
