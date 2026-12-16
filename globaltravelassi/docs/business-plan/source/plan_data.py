"""Single source of the numbers used in the 2027 business plan. Every figure marked ESTIMATE is a planning assumption,
not a measured result; the market figures are press reports of European Commission data (see SOURCES)."""

QUARTERS = ["Q1 2027", "Q2 2027", "Q3 2027", "Q4 2027"]

# ESTIMATE: average revenue per paying customer, from the 2026 price list and an expected service mix.
AVG_ORDER_EUR = 90

# ESTIMATE: paying customers per quarter. Q2 carries the spring/summer application season.
CUSTOMERS = {
    "Low": [25, 45, 40, 40],
    "Base": [45, 120, 110, 125],
    "High": [90, 260, 260, 290],
}

# ESTIMATE: yearly costs in EUR.
COSTS = {
    "Low": {"Marketing (ads, content)": 1800, "Hosting and software": 15, "Staff (excluding owner)": 0,
            "Phone, internet, office": 600, "Legal and accounting": 600},
    "Base": {"Marketing (ads, content)": 4800, "Hosting and software": 420, "Staff (excluding owner)": 3600,
             "Phone, internet, office": 900, "Legal and accounting": 900},
    "High": {"Marketing (ads, content)": 9600, "Hosting and software": 1000, "Staff (excluding owner)": 9600,
             "Phone, internet, office": 1800, "Legal and accounting": 1500},
}

SCENARIOS = {}
for name, qs in CUSTOMERS.items():
    customers = sum(qs)
    revenue = customers * AVG_ORDER_EUR
    costs_total = sum(COSTS[name].values())
    SCENARIOS[name] = {"customers": customers, "revenue": revenue, "costs_total": costs_total,
                       "result": revenue - costs_total,
                       "breakeven_customers": -(-costs_total // AVG_ORDER_EUR)}

# Press reports of European Commission Schengen statistics for applications lodged in Algeria.
MARKET = [
    {"year": "2024", "applications": 529000, "refusal": "35.0%"},
    {"year": "2025", "applications": 444577, "refusal": "31.3%"},
]

ROADMAP = {
    "Website": ["Legal details, contact email and updated terms online",
                "Country guides for the summer season",
                "Customer reviews shown on the site",
                "Plan the 2028 website upgrades"],
    "Marketing": ["Google Business Profile and first reviews",
                  "Summer-travel campaign (applications peak)",
                  "Autumn trips and Telegram growth",
                  "Winter holidays and New Year campaign"],
    "Operations": ["Reply within 1 working day; message templates",
                   "Part-time visa adviser joins",
                   "Per-country document checklists refined",
                   "Year review and 2028 targets"],
    "Company": ["Registration, tax and accounting in order",
                "Paid hosting plans when traffic requires",
                "Written price and refund terms per service",
                "Annual accounts prepared"],
    "Gate": ["15 paying customers a month",
             "40 paying customers a month",
             "Mid-year review of KPIs and budget",
             "400 customers and €36k revenue in 2027"],
}

SOURCES = [
    ("TRT Afrika, report on the 2024 State of Schengen figures for Algeria (about 529,000 applications, about 185,000 refused)",
     "https://www.trtafrika.com/english/article/6a6982d6c7e6"),
    ("Intelpoint, 2024: Algeria had the most Schengen refusals (185,101 not issued, 35.0%)",
     "https://intelpoint.co/insights/in-2024-algeria-had-the-most-schengen-visa-rejections-of-any-country-right-behind-it-were-india-and-turkey"),
    ("Bladi.net, 2025: 444,577 applications lodged in Algeria against 619,827 in Morocco",
     "https://www.bladi.net/visa-schengen-algerie-depose-demandes-maroc-essuie-davantage-refus,123336.html"),
    ("Algerie360, 2025: 31.3% of applications lodged in Algeria refused",
     "https://www.algerie360.com/visas-schengen-les-algeriens-moins-recales-en-2025-ces-pays-qui-disent-le-plus-souvent-non/"),
    ("Algerie360, refused Schengen visas cost Algerians EUR 15.7 million in fees in 2024",
     "https://www.algerie360.com/les-refus-de-visas-schengen-coutent-cher-aux-algeriens-157-millions-deuros-perdus-en-2024/"),
    ("TelQuel, 11.7 million Schengen applications worldwide in 2024",
     "https://telquel.ma/instant-t/2025/05/21/visa-schengen-117-millions-de-demandes-en-2024-les-refus-en-baisse_1933915/"),
    ("European Commission, short-stay visa statistics (primary source of the figures above)",
     "https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/short-stay-visas-issued-schengen-countries_en"),
]

if __name__ == "__main__":
    for k, v in SCENARIOS.items():
        print(k, v)
