# Business plan 2027

`GLOBALTRAVELASSI_Business_Plan_2027.pdf` (12 pages, English, December 2026), in the GLOBALTRAVELASSI brand identity:
the logo (travel gate inside a compass ring), navy and champagne colours from `tailwind.config.ts`, Playfair Display for
headings and Cairo for text, as on the website. Internal document for the team.

Contents: executive summary, company, services and prices, market, marketing plan, operations, quarterly timeline,
financial plan in three scenarios, measures of success, risks, sources. Financial figures are planning estimates; market
figures are press reports of European Commission Schengen statistics (sources listed in the PDF).

To update it, change the numbers in `source/plan_data.py`, then:

```bash
pip install reportlab matplotlib
mkdir -p out
python3 source/charts.py source out source/fonts
python3 source/build_pdf.py source out GLOBALTRAVELASSI_Business_Plan_2027.pdf source/fonts
```

The fonts in `source/fonts/` (Cairo, Playfair Display) are from Google Fonts under the SIL Open Font License 1.1,
which allows them to be shipped with this document's sources.
