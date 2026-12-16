"""Builds GLOBALTRAVELASSI_Business_Plan_2027.pdf. Usage: python3 build_pdf.py <data dir> <charts dir> <output pdf>"""
import sys
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (BaseDocTemplate, Frame, Image, KeepTogether, ListFlowable, ListItem, NextPageTemplate,
                                PageBreak, PageTemplate, Paragraph, Spacer, Table, TableStyle)

sys.path.insert(0, sys.argv[1])
from plan_data import AVG_ORDER_EUR, COSTS, CUSTOMERS, QUARTERS, SCENARIOS, SOURCES  # noqa: E402

CHARTS, OUT = sys.argv[2], sys.argv[3]
F = "/usr/share/fonts/truetype/dejavu/"
pdfmetrics.registerFont(TTFont("Sans", F + "DejaVuSans.ttf"))
pdfmetrics.registerFont(TTFont("Sans-Bold", F + "DejaVuSans-Bold.ttf"))
pdfmetrics.registerFont(TTFont("Serif-Bold", F + "DejaVuSerif-Bold.ttf"))
pdfmetrics.registerFontFamily("Sans", normal="Sans", bold="Sans-Bold", italic="Sans", boldItalic="Sans-Bold")

NAVY = colors.HexColor("#14213d")
GOLD = colors.HexColor("#a87a1f")
GOLD_SOFT = colors.HexColor("#f3ead6")
MIST = colors.HexColor("#dde1ea")
MUTED = colors.HexColor("#5a6478")
PALE = colors.HexColor("#eef2f8")

body = ParagraphStyle("body", fontName="Sans", fontSize=9.6, leading=14, textColor=NAVY, spaceAfter=6, alignment=TA_LEFT)
small = ParagraphStyle("small", parent=body, fontSize=8, leading=11, textColor=MUTED)
cell = ParagraphStyle("cell", parent=body, fontSize=8.6, leading=11.5, spaceAfter=0)
cellb = ParagraphStyle("cellb", parent=cell, fontName="Sans-Bold")
h1 = ParagraphStyle("h1", fontName="Serif-Bold", fontSize=19, leading=24, textColor=NAVY, spaceBefore=2, spaceAfter=10)
h2 = ParagraphStyle("h2", fontName="Sans-Bold", fontSize=11.5, leading=15, textColor=NAVY, spaceBefore=10, spaceAfter=5)
lead = ParagraphStyle("lead", parent=body, fontSize=10.6, leading=15.5)
eyebrow = ParagraphStyle("eyebrow", fontName="Sans-Bold", fontSize=8, leading=10, textColor=GOLD, spaceAfter=4)


def eur(v):
    return f"€{v:,.0f}"


def P(text, style=body):
    return Paragraph(text, style)


def bullets(items, style=body):
    return ListFlowable([ListItem(P(i, style), leftIndent=12, value="•") for i in items], bulletType="bullet",
                        start="•", leftIndent=12, bulletColor=GOLD, bulletFontName="Sans")


def numbered(items):
    return ListFlowable([ListItem(P(i), leftIndent=14) for i in items], bulletType="1", leftIndent=14,
                        bulletFontName="Sans-Bold", bulletColor=GOLD)


def table(rows, widths, header=True, bold_first_col=False, total_row=False):
    data = []
    for r, row in enumerate(rows):
        data.append([P(str(c), cellb if (header and r == 0) or (bold_first_col and i == 0) or (total_row and r == len(rows) - 1) else cell)
                     for i, c in enumerate(row)])
    t = Table(data, colWidths=widths, repeatRows=1 if header else 0)
    style = [("VALIGN", (0, 0), (-1, -1), "TOP"), ("LINEBELOW", (0, 0), (-1, -1), 0.4, MIST),
             ("TOPPADDING", (0, 0), (-1, -1), 4), ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
             ("LEFTPADDING", (0, 0), (-1, -1), 5), ("RIGHTPADDING", (0, 0), (-1, -1), 5)]
    if header:
        style += [("BACKGROUND", (0, 0), (-1, 0), PALE), ("LINEBELOW", (0, 0), (-1, 0), 0.8, NAVY)]
    if total_row:
        style += [("BACKGROUND", (0, -1), (-1, -1), GOLD_SOFT)]
    t.setStyle(TableStyle(style))
    return t


def chart(name, width_mm, caption):
    img = Image(f"{CHARTS}/{name}.png")
    ratio = img.imageHeight / img.imageWidth
    img.drawWidth = width_mm * mm
    img.drawHeight = width_mm * mm * ratio
    return KeepTogether([img, P(caption, small)])


def section(eyebrow_text, title):
    return [P(eyebrow_text.upper(), eyebrow), P(title, h1)]


W = A4[0] - 40 * mm  # text width


def on_page(c, doc):
    c.saveState()
    c.setFillColor(GOLD)
    c.rect(20 * mm, A4[1] - 14 * mm, W, 0.6, stroke=0, fill=1)
    c.setFont("Sans", 7.5)
    c.setFillColor(MUTED)
    c.drawString(20 * mm, A4[1] - 12 * mm, "GLOBALTRAVELASSI · Business plan 2027")
    c.drawRightString(A4[0] - 20 * mm, 12 * mm, f"{doc.page}")
    c.drawString(20 * mm, 12 * mm, "Confidential · prepared December 2026")
    c.restoreState()


def on_cover(c, doc):
    c.saveState()
    c.setFillColor(NAVY)
    c.rect(0, 0, A4[0], A4[1], stroke=0, fill=1)
    c.setFillColor(GOLD)
    c.rect(20 * mm, A4[1] - 118 * mm, 30 * mm, 1.2, stroke=0, fill=1)
    c.setFont("Sans-Bold", 9)
    c.drawString(20 * mm, A4[1] - 70 * mm, "BUSINESS PLAN")
    c.setFillColor(colors.white)
    c.setFont("Serif-Bold", 34)
    c.drawString(20 * mm, A4[1] - 88 * mm, "GLOBALTRAVELASSI")
    c.setFont("Serif-Bold", 22)
    c.drawString(20 * mm, A4[1] - 104 * mm, "Plan for 2027")
    c.setFont("Sans", 11)
    c.setFillColor(colors.HexColor("#c9d1e0"))
    for i, line in enumerate(["Schengen visa appointment and file assistance",
                              "for Algerian applicants, with flight, hotel and itinerary bookings",
                              "",
                              "www.globaltravelassi.online",
                              "Prepared December 2026 · Figures marked as estimates are planning assumptions"]):
        c.drawString(20 * mm, A4[1] - 132 * mm - i * 7 * mm, line)
    c.restoreState()


base = SCENARIOS["Base"]
low = SCENARIOS["Low"]
high = SCENARIOS["High"]
story = [NextPageTemplate("body"), PageBreak()]

# 1. Executive summary
story += section("1 · Executive summary", "A year to turn a finished website into a steady business")
story.append(P(f"In 2027 GLOBALTRAVELASSI aims to serve <b>{base['customers']} paying customers</b> and reach "
               f"<b>{eur(base['revenue'])} in revenue</b> (base scenario, estimate), with yearly costs of {eur(base['costs_total'])}. "
               f"The company breaks even at about <b>{base['breakeven_customers']} customers a year</b>, roughly 10 a month.", lead))
story.append(P("The tools are already built: a trilingual website with 132 public pages, including one page for each of the 29 Schengen "
               "countries, customer accounts, private document upload and an admin dashboard. 2027 is about demand: being found on "
               "Google and social media, converting visitors into requests, and delivering every file on time and honestly."))
story.append(P("Demand is large and underserved. Schengen consulates in Algeria received about 444,577 short-stay applications in 2025 "
               "and refused 31.3% of them, after about 529,000 applications and a 35.0% refusal rate in 2024 (press reports of European "
               "Commission data). Many refusals come from incomplete or inconsistent files, which is exactly what GLOBALTRAVELASSI prepares."))
story.append(P("Key figures for 2027", h2))
story.append(table([
    ["", "Low", "Base", "High"],
    ["Paying customers", low["customers"], base["customers"], high["customers"]],
    ["Revenue", eur(low["revenue"]), eur(base["revenue"]), eur(high["revenue"])],
    ["Costs", eur(low["costs_total"]), eur(base["costs_total"]), eur(high["costs_total"])],
    ["Result before owner pay and tax", eur(low["result"]), eur(base["result"]), eur(high["result"])],
], [W * 0.43, W * 0.19, W * 0.19, W * 0.19], bold_first_col=True))
story.append(Spacer(1, 4))
story.append(P(f"All scenario figures are estimates: average revenue of {eur(AVG_ORDER_EUR)} per paying customer, from the December 2026 "
               "price list and an expected mix of services. Section 8 sets out every assumption.", small))
story.append(P("Three priorities", h2))
story.append(numbered([
    "<b>Be found.</b> Google Business Profile, Search Console, and a campaign for each travel season on TikTok, Instagram, Facebook and Telegram.",
    "<b>Convert.</b> Reply to every request within one working day, quote the price and the content in writing, follow up every file.",
    "<b>Deliver honestly.</b> Complete, consistent files; never promise an appointment or a visa; ask every satisfied customer for a review.",
]))

# 2. Company
story += [PageBreak()] + section("2 · The company", "Who we are and what we stand for")
story.append(P("GLOBALTRAVELASSI is a private visa and travel assistance agency serving applicants in Algeria and North Africa. It helps "
               "people prepare Schengen and other visa appointments and files, advises on e-visas and transit, and books the flights, "
               "hotels and itineraries a file needs. It is not an embassy, consulate or visa centre and has no partnership with them."))
story.append(P("Mission", h2))
story.append(P("Give every Algerian applicant a clear, complete and honest path to their visa appointment, in their own language."))
story.append(P("Vision for 2027", h2))
story.append(P("Become the reference online service in Algeria for Schengen appointment and file preparation, known for clear "
               "checklists, fast answers and no false promises."))
story.append(P("Values", h2))
story.append(bullets([
    "<b>Honesty:</b> only the official visa centre or consulate gives appointments and decisions; we say so every time.",
    "<b>Clarity:</b> one checklist per customer, in Arabic, French or English.",
    "<b>Care:</b> documents are private, handled by authorised staff only, and used only for that customer's request.",
    "<b>Reliability:</b> a reply within one working day, and every promise of ours kept.",
]))
story.append(P("Legal identity", h2))
story.append(table([
    ["Item", "Status"],
    ["Registered legal name and legal form", "To be completed by the owner"],
    ["Commercial register number (registre de commerce)", "To be completed by the owner"],
    ["Tax identification number", "To be completed by the owner"],
    ["Business address", "To be completed by the owner"],
    ["Website and domain", "www.globaltravelassi.online (owned)"],
    ["Contact channels", "Website requests, Telegram t.me/visora85, WhatsApp +31 97010282869 for signed-in customers"],
], [W * 0.48, W * 0.52]))
story.append(Spacer(1, 4))
story.append(P("Completing the legal identity is the first milestone of Q1 2027: it is required for invoices, the website's legal pages "
               "and the Google Business Profile.", small))

# 3. Services and prices
story += [PageBreak()] + section("3 · Services and prices", "Eleven services, priced in euros")
story.append(P("Prices are set by the owner in the admin dashboard and shown on the website. Each price and its content are confirmed "
               "to the customer in writing before any payment."))
story.append(table([
    ["Service", "Price (Dec 2026)", "Role in 2027"],
    ["Visa application file assistance", "€209.79", "Core service; highest value"],
    ["France visa appointment assistance", "€167.97", "Core service; largest destination"],
    ["E-visa services", "€120.00", "Steady demand, quick to deliver"],
    ["Transit and airport consulting", "€106.00", "Niche, high value"],
    ["Personal travel consultation", "€98.97", "Entry point for undecided travellers"],
    ["Organised European trips", "€65.00", "Seasonal"],
    ["Visa appointment assistance (other Schengen countries)", "€35.00", "Volume service; linked from the 29 country pages"],
    ["Visa consulting", "€8.99", "Low-price entry offer"],
    ["Hotel bookings", "€4.00", "Add-on to a visa file"],
    ["Flight bookings", "8.99 DZD (currency to confirm)", "Add-on to a visa file"],
    ["Travel itineraries", "On request", "Add-on to a visa file"],
], [W * 0.42, W * 0.24, W * 0.34]))
story.append(Spacer(1, 4))
story.append(P("Pricing actions for Q1 2027: confirm the currency of Flight bookings; review the three lowest prices (€4.00, €8.99, "
               "8.99 DZD), which are below the cost of the time they take; offer bundles, for example appointment assistance plus "
               "file assistance plus hotel and flight reservations at one price.", small))

# 4. Market
story += [PageBreak()] + section("4 · Market", "Hundreds of thousands of applicants each year, a third refused")
story.append(chart("market", 140, "Short-stay Schengen applications lodged in Algeria and the share refused. Sources: press reports of "
                                  "European Commission statistics (TRT Afrika, Intelpoint, Bladi.net, Algerie360); see Sources."))
story.append(Spacer(1, 6))
story.append(bullets([
    "Algeria had the highest number of Schengen refusals of any country in 2024: about 185,000 applications not issued (35.0%), "
    "against a worldwide refusal rate of 14.8%.",
    "In 2025, about 444,577 applications were lodged in Algeria, with 31.3% refused; Morocco lodged 619,827.",
    "Refused applicants lost about €15.7 million in visa fees in 2024, money that a complete file helps protect.",
    "Demand follows the calendar: applications rise in spring for summer travel, and again before the winter holidays.",
]))
story.append(P("Customer segments", h2))
story.append(table([
    ["Segment", "What they need", "Main services"],
    ["Families visiting relatives in France and Spain", "Appointment help, invitation and accommodation documents", "France appointment, file assistance"],
    ["Tourists and first-time travellers", "To know which country to apply to, and a complete file", "Consultation, file assistance, hotel and flight reservations"],
    ["Business travellers and traders", "Speed and a consistent professional file", "File assistance, transit advice"],
    ["Retirees", "Help with online platforms and documents", "Appointment and file assistance"],
], [W * 0.30, W * 0.38, W * 0.32]))
story.append(P("Competition", h2))
story.append(bullets([
    "<b>Local travel agencies:</b> often offer visa help as a side service, with limited online presence and little written guidance.",
    "<b>Informal intermediaries</b> who claim to sell appointment slots: risky for customers and contrary to official rules. Our answer is "
    "openness: official channels only, prices in writing, no false promises.",
    "<b>Doing it alone:</b> many applicants prepare their file themselves. Our free country pages and checklists win their trust and bring "
    "the most complex cases to us.",
]))
story.append(P("Our advantages: 29 country pages in three languages, a private online file with document upload, a dashboard that "
               "shows each request's progress, and a strict no-false-promise policy.", body))

# 5. Marketing
story += [PageBreak()] + section("5 · Marketing plan", "Be found where applicants already search")
story.append(table([
    ["Channel", "2027 action", "Target (base)"],
    ["Google Search", "Keep the 132 pages indexed; request indexing after each update; publish country guides in Q2",
     "3,000 visits a month by Q4"],
    ["Google Business Profile", "Create it in Q1; ask every satisfied customer for a review", "50 reviews by December"],
    ["TikTok, Instagram, Facebook", "Three short posts a week: checklists, common mistakes, season reminders; link to the country page",
     "40% of requests come from social"],
    ["Telegram channel", "Weekly update; every post links to the website", "2,000 subscribers by December"],
    ["Referrals", "Ask each customer to recommend us to family and friends", "15% of requests"],
], [W * 0.22, W * 0.50, W * 0.28]))
story.append(P("Campaign calendar", h2))
story.append(table([
    ["Quarter", "Campaign", "Message"],
    ["Q1", "Launch and trust", "Who we are, how a request works, honest promises; first Google reviews"],
    ["Q2", "Summer travel", "Apply early: 6 months to 15 days before travel; country checklists for Spain, France, Italy, Germany, Portugal"],
    ["Q3", "Autumn trips", "Short trips and family visits; Telegram growth"],
    ["Q4", "Winter holidays", "Christmas and New Year travel; book appointments early"],
], [W * 0.12, W * 0.22, W * 0.66]))
story.append(Spacer(1, 4))
story.append(P(f"Marketing budget (base, estimate): {eur(COSTS['Base']['Marketing (ads, content)'])} for the year, about €400 a month, "
               "weighted towards Q2. Every campaign follows the content rules: no promise of an appointment, a date or a visa.", small))

# 6. Operations
story += [PageBreak()] + section("6 · Operations", "One clear process from request to completed file")
story.append(numbered([
    "The customer creates a free account and sends a request on the website; requests from a country page arrive with the destination chosen.",
    "An adviser reviews every new request within one working day and contacts the customer with the price and content in writing.",
    "The customer uploads documents to their private space; the adviser checks each one against the official list for that country.",
    "The adviser guides the customer through the official appointment channel, with the customer's own account.",
    "The file is prepared and reviewed before the appointment; bookings and itinerary are added when needed.",
    "The status is updated at each step, and the customer sees it in their dashboard; after the decision, we ask for a review.",
]))
story.append(P("Team", h2))
story.append(table([
    ["Role", "2027 plan (base)"],
    ["Owner and director", "Prices, decisions, marketing, partnerships, accounts"],
    ["Visa adviser (part-time from Q2)", "Request review, document checks, appointment preparation, customer contact"],
    ["Bookings (owner or adviser)", "Flight and hotel reservations, itineraries"],
], [W * 0.38, W * 0.62]))
story.append(P("Service standards", h2))
story.append(bullets([
    "First reply within one working day; no request left in New for more than one working day.",
    "Every document checked within two working days of upload.",
    "Every customer told the next step in writing at each status change.",
]))
story.append(P("Tools", h2))
story.append(P("The website, database and hosting run on free plans today (Vercel, Supabase). The plan budgets paid plans from Q2 if "
               "traffic requires them (about €45 a month, estimate). The company handbook describes the daily routine in detail."))

# 7. Roadmap
story += [PageBreak()] + section("7 · Timeline", "What happens each quarter of 2027")
story.append(chart("roadmap", 170, "Milestones by workstream. The gold row is the gate that confirms the plan is on track before "
                                   "the next quarter's spending."))
story.append(Spacer(1, 6))
story.append(P("If a gate is missed, the next quarter's marketing budget is reviewed before it is spent, and the cause (traffic, "
               "conversion or delivery) is fixed first.", body))

# 8. Finance
story += [PageBreak()] + section("8 · Financial plan", f"Base case: {eur(base['revenue'])} revenue, break-even at about 10 customers a month")
story.append(chart("customers", 165, "Paying customers per quarter in each scenario (estimates)."))
story.append(Spacer(1, 4))
story.append(chart("scenarios", 165, "Revenue, costs and result before owner pay and tax, full year 2027 (estimates)."))
story.append(PageBreak())
story.append(P("Assumptions", h2))
story.append(bullets([
    f"Average revenue per paying customer: {eur(AVG_ORDER_EUR)} (estimate from the December 2026 price list and an expected service mix).",
    "Customers per quarter follow the season, with Q2 the strongest; base: " + ", ".join(f"{q} {n}" for q, n in zip(QUARTERS, CUSTOMERS['Base'])) + ".",
    "Low scenario: no paid staff and minimal advertising. High scenario: two part-time advisers and double the advertising.",
    "Costs exclude the owner's own pay and taxes, which depend on the company's legal form.",
    "Prices stay at the December 2026 level; any price change updates the plan.",
]))
story.append(P("Yearly costs by scenario (estimates)", h2))
rows = [["Cost", "Low", "Base", "High"]]
for k in COSTS["Base"]:
    rows.append([k, eur(COSTS["Low"][k]), eur(COSTS["Base"][k]), eur(COSTS["High"][k])])
rows.append(["Total", eur(low["costs_total"]), eur(base["costs_total"]), eur(high["costs_total"])])
story.append(table(rows, [W * 0.43, W * 0.19, W * 0.19, W * 0.19], bold_first_col=True, total_row=True))
story.append(P("Break-even", h2))
story.append(P(f"Customers needed to cover the year's costs: low {low['breakeven_customers']}, base {base['breakeven_customers']}, "
               f"high {high['breakeven_customers']}. In the base case that is about 10 paying customers a month, reached in Q1."))

# 9. KPIs
story += [PageBreak()] + section("9 · Measures of success", "Six numbers reviewed every month")
story.append(table([
    ["Indicator", "Where it is read", "Q4 2027 target (base)"],
    ["Website visits per month", "Google Analytics", "3,000"],
    ["New requests per month", "Admin dashboard, Reports", "75"],
    ["Requests that become paying customers", "Admin dashboard", "55%"],
    ["Paying customers per month", "Admin dashboard", "42"],
    ["First reply within one working day", "Admin dashboard, Requests", "95% of requests"],
    ["Google reviews", "Google Business Profile", "50, average 4.5 or above"],
], [W * 0.40, W * 0.32, W * 0.28]))
story.append(Spacer(1, 4))
story.append(P("Lead sources (TikTok, Instagram, Facebook, Google, WhatsApp, direct) are recorded on each request, so the monthly review "
               "shows which channel brings paying customers.", small))

# 10. Risks
story += section("10 · Risks", "What could go wrong, and our response")
story.append(table([
    ["Risk", "Effect", "Response"],
    ["Appointment shortages at visa centres", "Longer waits, frustrated customers", "Set expectations in writing; apply early; offer other eligible routes where the rules allow"],
    ["Changes in visa rules or diplomatic relations", "Demand shifts between countries", "29 country pages let us follow demand; review the mix every quarter"],
    ["Informal slot sellers", "Price pressure and confusion", "Openness: official channels only, written prices, reviews"],
    ["Dependence on free hosting plans", "Site slowdown or pause", "Monitoring; paid plans budgeted from Q2; the site keeps working if the database is slow"],
    ["Data protection", "Loss of trust, legal exposure", "Private storage, staff access only, compliance with Algerian Law 18-07 on personal data"],
    ["Reputation", "A bad review spreads fast", "Reply within one working day; never over-promise; fix and answer every complaint"],
], [W * 0.27, W * 0.25, W * 0.48]))

# 11. Sources
story += [PageBreak()] + section("Sources and notes", "Where the figures come from")
story.append(P("Market figures are press reports of European Commission Schengen visa statistics, opened as search results in "
               "December 2026; the primary statistics are published by the European Commission. Financial figures are planning "
               "estimates by GLOBALTRAVELASSI, not results."))
story.append(bullets([f'{name}: <link href="{url}" color="#a87a1f">{url}</link>' for name, url in SOURCES], small))

doc = BaseDocTemplate(OUT, pagesize=A4, leftMargin=20 * mm, rightMargin=20 * mm, topMargin=20 * mm, bottomMargin=20 * mm,
                      title="GLOBALTRAVELASSI Business Plan 2027", author="GLOBALTRAVELASSI", subject="Business plan for 2027")
frame = Frame(20 * mm, 18 * mm, W, A4[1] - 38 * mm, id="f")
doc.addPageTemplates([PageTemplate(id="cover", frames=[frame], onPage=on_cover),
                      PageTemplate(id="body", frames=[frame], onPage=on_page)])
doc.build(story)
print("written", OUT)
