# Business plan 2027

`GLOBALTRAVELASSI_Business_Plan_2027.pdf` (12 pages, English, December 2026): executive summary, company, services and prices,
market, marketing plan, operations, quarterly timeline, financial plan in three scenarios, measures of success, risks, sources.

Financial figures are planning estimates; market figures are press reports of European Commission Schengen statistics
(sources listed in the PDF).

To update it, change the numbers in `source/plan_data.py`, then:

```bash
pip install reportlab matplotlib
mkdir -p out
python3 source/charts.py source out
python3 source/build_pdf.py source out GLOBALTRAVELASSI_Business_Plan_2027.pdf
```
