"""Charts for the GLOBALTRAVELASSI 2027 business plan. Every number comes from plan_data.py."""
import sys
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch
import textwrap

sys.path.insert(0, sys.argv[1])
from plan_data import QUARTERS, CUSTOMERS, SCENARIOS, ROADMAP, MARKET  # noqa: E402

OUT = sys.argv[2]
FONTS = sys.argv[3] if len(sys.argv) > 3 else None
if FONTS:
    from matplotlib import font_manager
    for f in ["Cairo-Regular.ttf", "Cairo-SemiBold.ttf", "Cairo-Bold.ttf"]:
        font_manager.fontManager.addfont(f"{FONTS}/{f}")
NAVY, GOLD, MIST, INK, MUTED = "#0e2140", "#c7a665", "#e5e8ee", "#0e2140", "#4f6fa8"
SCEN_COL = {"Low": "#aabbd9", "Base": NAVY, "High": GOLD}
plt.rcParams.update({"font.family": "Cairo" if FONTS else "DejaVu Sans", "font.size": 9, "axes.edgecolor": MUTED, "axes.labelcolor": INK,
                     "xtick.color": INK, "ytick.color": INK, "axes.spines.top": False, "axes.spines.right": False})


def money(v):
    return f"€{v/1000:.1f}k" if v >= 1000 else f"€{v:.0f}"


# 1. Paying customers per quarter, three scenarios
fig, ax = plt.subplots(figsize=(6.6, 2.9), dpi=200)
for name in ["Low", "Base", "High"]:
    ys = CUSTOMERS[name]
    ax.plot(QUARTERS, ys, marker="o", lw=2.2 if name == "Base" else 1.4, color=SCEN_COL[name], label=f"{name} ({sum(ys)} in 2027)")
    ax.annotate(str(ys[-1]), (3, ys[-1]), textcoords="offset points", xytext=(6, -3), fontsize=8, color=SCEN_COL[name])
ax.set_ylabel("Paying customers")
ax.set_ylim(0, max(CUSTOMERS["High"]) * 1.18)
ax.grid(axis="y", color=MIST, lw=0.8)
ax.legend(frameon=False, fontsize=8, loc="upper left")
fig.tight_layout()
fig.savefig(f"{OUT}/customers.png")
plt.close(fig)

# 2. Revenue, costs and result per scenario (side by side)
fig, ax = plt.subplots(figsize=(6.6, 2.9), dpi=200)
names = ["Low", "Base", "High"]
rev = [SCENARIOS[n]["revenue"] for n in names]
cost = [SCENARIOS[n]["costs_total"] for n in names]
res = [r - c for r, c in zip(rev, cost)]
x = range(len(names))
w = 0.26
for i, (vals, lab, col) in enumerate([(rev, "Revenue", NAVY), (cost, "Costs", "#aabbd9"), (res, "Result before owner pay and tax", GOLD)]):
    xs = [p + (i - 1) * w for p in x]
    ax.bar(xs, vals, w, label=lab, color=col)
    for xx, v in zip(xs, vals):
        ax.text(xx, v + max(rev) * 0.015, money(v), ha="center", fontsize=7.5, color=INK)
ax.set_xticks(list(x), [f"{n} scenario" for n in names])
ax.set_ylabel("EUR, full year 2027")
ax.yaxis.set_major_formatter(matplotlib.ticker.FuncFormatter(lambda v, _: money(v)))
ax.grid(axis="y", color=MIST, lw=0.8)
ax.legend(frameon=False, fontsize=8, loc="upper left")
fig.tight_layout()
fig.savefig(f"{OUT}/scenarios.png")
plt.close(fig)

# 3. Market: applications lodged in Algeria and refusal rate
fig, ax = plt.subplots(figsize=(6.6, 2.4), dpi=200)
years = [m["year"] for m in MARKET]
apps = [m["applications"] for m in MARKET]
bars = ax.bar(years, apps, color=NAVY, width=0.5)
for b, m in zip(bars, MARKET):
    ax.text(b.get_x() + b.get_width() / 2, b.get_height() * 1.02, f"{m['applications']:,} applications\n{m['refusal']} refused",
            ha="center", fontsize=8, color=INK)
ax.set_ylim(0, max(apps) * 1.35)
ax.set_ylabel("Schengen applications")
ax.yaxis.set_major_formatter(matplotlib.ticker.FuncFormatter(lambda v, _: f"{v/1000:.0f}k"))
ax.grid(axis="y", color=MIST, lw=0.8)
fig.tight_layout()
fig.savefig(f"{OUT}/market.png")
plt.close(fig)

# 4. Roadmap: one lane per workstream, one box per quarter milestone
lanes = list(ROADMAP.keys())
fig, ax = plt.subplots(figsize=(7.4, 4.0), dpi=200)
ax.set_xlim(0, 4)
ax.set_ylim(-0.2, len(lanes))
ax.axis("off")
for q in range(4):
    ax.text(q + 0.5, len(lanes) - 0.02, QUARTERS[q], ha="center", va="bottom", fontsize=9, fontweight="bold", color=NAVY)
    if q:
        ax.axvline(q, color=MIST, lw=0.8, ymin=0, ymax=0.97)
for li, lane in enumerate(lanes):
    y = len(lanes) - 1 - li
    ax.text(-0.04, y + 0.42, lane, ha="right", va="center", fontsize=8.5, fontweight="bold", color=INK)
    for q, item in enumerate(ROADMAP[lane]):
        if not item:
            continue
        box = FancyBboxPatch((q + 0.05, y + 0.08), 0.9, 0.68, boxstyle="round,pad=0.01,rounding_size=0.06",
                             fc="#faf3e2" if lane == "Gate" else "#eef2f8", ec=GOLD if lane == "Gate" else NAVY, lw=0.8)
        ax.add_patch(box)
        ax.text(q + 0.5, y + 0.42, textwrap.fill(item, 24), ha="center", va="center", fontsize=6.6, color=INK, linespacing=0.95)
fig.subplots_adjust(left=0.14, right=0.99, top=0.95, bottom=0.02)
fig.savefig(f"{OUT}/roadmap.png")
plt.close(fig)
print("charts written")
