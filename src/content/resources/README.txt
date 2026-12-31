Add one .md file per resource, for example my-map.md. Its page is /resources/my-map/.
To show it on the Products & Services board, also add a file in src/content/projects/ that links to that page.

---
title: "Resource title"
summary: "What it is and what question it answers."
type: Maps and visualizations
url: https://example.org
linkLabel: "Open the map"
---

type must be Data, Maps and visualizations, or Guides.
url and linkLabel are optional. The page needs text below the second ---, an embed line, or both.

To show an ArcGIS web app on its own page here, add an embed line with the app's address:

embed: https://your-org.maps.arcgis.com/apps/...

The app must be shared with Everyone (public) in ArcGIS, or visitors will see a sign-in screen.
Below the second ---, describe what the map shows, how to use it, and where the data came from.
People who can't use the map rely on that text.
