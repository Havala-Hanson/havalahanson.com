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
| MDES Calculator | Don't edit `public/mdes/`. It's built in another repository; replace the whole folder with a new build. |
| Resources | `src/content/resources/`, one Markdown file each (format in its `README.txt`) |
| Projects on Products & Services | `src/content/projects/`, one Markdown file each (format in its `README.txt`) |
| Homepage and About text | `src/pages/index.astro` |
| CV | `src/pages/cv.astro` (most publications come from `src/content/publications/`). Leave out home address, phone, and email. |
| Homepage illustration | `src/components/HillScene.astro` |
| Client references | `src/content/references/`, one Markdown file each (format in its `README.txt`) |
| Publications | `src/content/publications/`, one Markdown file each (format in its `README.txt`) |
| Contact email, form, navigation | `src/site.ts` |
| Logo files for documents | `brand/` |
| Photos | `src/assets/photos/` (web sizes only) |
| Colors, type, spacing | `src/styles/global.css` |

An app or resource with body text gets its own page. To show it on the Products & Services board, add a file in `src/content/projects/`. The homepage's three featured projects are listed at the top of `src/pages/index.astro`.

## License

© Havala Hanson, Ph.D. All rights reserved, unless noted otherwise. See [LICENSE](LICENSE).

Exceptions:

- **Photographs** in `src/assets/photos/` are © Kelly Mooney Photography and may not be reused.
- **The MDES Calculator** in `public/mdes/` is under the [PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0). The libraries and fonts in it keep their own licenses, listed in [`public/mdes/third-party-licenses.txt`](public/mdes/third-party-licenses.txt).
- **Publications** may belong to their publishers or to the clients they were written for. Their terms apply.
- **Third-party software and fonts** keep their own licenses, including Astro (MIT), Inter, and Source Serif 4 (both SIL Open Font License 1.1).
