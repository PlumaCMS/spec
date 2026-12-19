# Pluma CMS Taxonomy Specification

Status: Draft 0.1

A taxonomy groups the articles of a collection: categories, tags, or any other, such as versions.

```json
"taxonomies": {
  "tag": { "title": "Tags", "terms": { "git": "Git", "devops": "DevOps" } }
},
"collections": {
  "blog": { "path": "/blog/", "title": "Blog", "index": "content/blog/index.json", "taxonomies": ["tag"] }
}
```

A term that has something to say about itself is written with a description:

```json
"terms": { "git": "Git", "devops": { "label": "DevOps", "description": "Shipping and running software." } }
```

An article refers to terms by slug: `"terms": { "tag": ["git"] }`.

## Rules

| ID | Rule |
| -- | ---- |
| TAX-1 | Taxonomies and their terms are defined once, in `site.taxonomies`. Labels MUST be unique within a taxonomy, ignoring case. |
| TAX-2 | A collection lists the taxonomies it uses. Each MUST be defined. |
| TAX-3 | An article MUST use only terms declared in a taxonomy its collection uses. |
| TAX-4 | Pages have no terms. |
| TAX-5 | A term page is at the collection path, then the taxonomy id, then the term slug: `/blog/tag/git/`. It lists the public articles with that term, ordered and paginated like the collection. |
| TAX-6 | A term with no public articles in a collection has no page there (404), and MUST NOT be linked. |
| TAX-7 | No page or redirect may use a term page's URL. |
| TAX-10 | A term's description is shown on its term page, as its meta description, and in its block of a topics listing. |

## Old links

| ID | Rule |
| -- | ---- |
| TAX-8 | A collection path with a parameter named after one of its taxonomies, such as `/blog/?tag=Git`, MUST redirect (301) to the term page. |
| TAX-9 | A term page URL naming the term by label, or in a different case, MUST redirect (301) to the term page. |

Values in TAX-8 and TAX-9 match a slug or label ignoring case. An unknown term returns 404.
A `redirectQuery` MUST NOT have the same name as a taxonomy.
