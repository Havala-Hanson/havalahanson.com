Add one .md file per publication, for example my-report.md:

---
title: "Report title"
authors: "Hanson, H., & Coauthor, A."
year: 2024
venue: "Publisher or journal"
sectors: [Education, Economics]
who: [Researcher, Policymaker]
url: https://example.org/report
note: "Links to the executive summary."
---

sectors is one or more of Economics, Energy, Education, and Methods, in square brackets.
A publication shows up under every sector you list. To add a new sector, add its name in src/content.config.ts.
who is one or more of Freelancer, Researcher, Policymaker, Organization leader, and Planner. The Products & Services page uses it.
url and note are optional.
