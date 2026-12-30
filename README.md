# havalahanson.com

Source for [havalahanson.com](https://havalahanson.com), the portfolio of Havala Hanson, Ph.D.: apps, publications, and contact details. Built with [Astro](https://astro.build).

## Run it locally

Requires Node 22.23.4 or later.

```
npm install
npm run dev
```

`npm run build` type-checks the project and writes the site to `dist/`.

## Update content

| To change | Edit |
|---|---|
| Apps | `src/content/apps/`, one Markdown file each |
| Resources | `src/content/resources/`, one Markdown file each (format in its `README.txt`) |
| Projects I'm part of | `src/content/affiliations/`, one Markdown file each |
| Client references | `src/content/references/`, one Markdown file each (format in its `README.txt`) |
| Publications | `src/content/publications/`, one Markdown file each (format in its `README.txt`) |
| Contact email, form, navigation | `src/site.ts` |
| Logo files for documents | `brand/` |
| Photos | `src/assets/photos/` (web sizes only) |
| Colors, type, spacing | `src/styles/global.css` |

An app or resource with body text gets its own page. Without it, the entry appears only as a card.

## License

© Havala Hanson, Ph.D. All rights reserved, unless noted otherwise. See [LICENSE](LICENSE).

Exceptions:

- **Photographs** in `src/assets/photos/` are © Kelly Mooney Photography and may not be reused.
- **The MDES Calculator app** is kept in a separate repository and will be released under the PolyForm Noncommercial License.
- **Publications** may belong to their publishers or to the clients they were written for. Their terms apply.
- **Third-party software and fonts** keep their own licenses, including Astro (MIT), Inter, and Source Serif 4 (both SIL Open Font License 1.1).
