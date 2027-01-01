[![Satish Morya — Data Analyst and AI/ML Developer in Jaipur, India](docs/portfolio.svg)](https://satish-morya-portfolio-production.up.railway.app/)

**[Open live portfolio](https://satish-morya-portfolio-production.up.railway.app/)** · [Browse all projects](https://satish-morya-portfolio-production.up.railway.app/projects/) · [Experience](https://satish-morya-portfolio-production.up.railway.app/experience/) · [LinkedIn](https://www.linkedin.com/in/satish-m-8ba531293/)

I’m Satish, a final-year computer science student at Apex University specializing in AI and machine learning. I use Python and SQL to investigate data, then build dashboards and web apps so others can explore the results.

## Selected work

| Case study | What I explored | Tools |
| --- | --- | --- |
| [Global Superstore](https://satish-morya-portfolio-production.up.railway.app/projects/superstore/) | Why did 24.5% of sales lines lose money even as total profit grew? I analyzed 51,290 line items by product and discount. | Python, MySQL, Power BI |
| [DataNova](https://satish-morya-portfolio-production.up.railway.app/projects/datanova/) | How can a team keep charts up to date when someone edits a spreadsheet or adds a daily record? | React, TypeScript, SQLite |
| [House Price Prediction](https://satish-morya-portfolio-production.up.railway.app/projects/house-price/) | A Flask form sends three inputs to a linear regression model. The six-home dataset illustrates the workflow and its limits. | Flask, scikit-learn |
| [AgriLens](https://satish-morya-portfolio-production.up.railway.app/projects/agrilens/) | I’m working on aligning crop and climate records by location and year to compare harvest trends. | Pandas, Plotly |

**Try the [interactive analysis](https://satish-morya-portfolio-production.up.railway.app/projects/superstore/).** Select Categories to compare profit margins. Furniture earned $6.90 per $100 in sales, compared with $14 for Technology.

[Download the offline dashboard](https://github.com/SatisMorya/Global_Superstore_Data_Analysis/raw/refs/heads/main/dashboard/Global-Superstore.html) and open the HTML file in a browser. Select Furniture in Overview to explore individual products across 51,290 sales lines.

## Run locally

Use Node.js 24 and npm. The portfolio works with the included data and requires no account or API key.

```sh
git clone https://github.com/SatisMorya/satish-morya-portfolio.git
cd satish-morya-portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run check` to type-check the app, test database policies in a disposable database, build the static site and verify its routes.

## Inside the repository

| Path | Purpose |
| --- | --- |
| [src/app](src/app) | Next.js App Router pages, metadata, sitemap and styles |
| [src/components](src/components) | Portfolio sections, Recharts analysis, artwork and optional admin interface |
| [src/data/content.ts](src/data/content.ts) | Project case studies, profile and education |
| [tests](tests) | Database, internal link and indexing checks |
| [Dockerfile](Dockerfile) | Production build and Nginx runtime on Railway |

[Deployment and maintenance](docs/deployment.md) · [Optional Supabase setup](docs/supabase.md) · [GitHub Actions](https://github.com/SatisMorya/satish-morya-portfolio/actions)
