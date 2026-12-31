Projects shown on the Products & Services page. One .md file each, for example my-project.md:

---
headline: "What it does or found, in a few words"
name: "Project name"
url: /apps/my-project/
image: ../../assets/board/my-project.jpg
alt: "What the picture shows"
fields: [Economics, Education]
products: [Apps]
who: [Freelancer, Researcher]
featured: true
order: 7
---

featured: true puts the project on the pinboard. false lists it as a link when it matches a visitor's answers.
order sets the place on the board. Places 1 and 4 are the largest.
fields: Economics, Education, Energy. products: Apps, Data, Research publications, Maps and data viz.
who: Freelancer, Researcher, Policymaker, Organization leader, Planner.
image and alt are optional, and always go together. Pictures go in src/assets/board/, landscape, at least 1200 pixels wide.
placeholder is a note shown instead of a picture, only in the local preview.
For a report that is also in src/content/publications/, use publication: its-file-name instead of url, so it isn't listed twice.
To link the card somewhere other than the report, such as a page about the whole study, include both.
Publications with matching tags are added to the list of links automatically.
