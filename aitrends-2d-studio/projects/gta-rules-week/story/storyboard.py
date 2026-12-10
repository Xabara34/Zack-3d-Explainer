"""Render story/shots.json as a storyboard HTML page (story/storyboard.html)."""
import json, os, html
HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, "shots.json")))
acts = {int(k): v for k, v in json.load(open(os.path.join(HERE, "acts.json")))["acts"].items()}
fmt = lambda t: f"{int(t // 60)}:{int(t % 60):02d}"
esc = html.escape
KIND = {"WIDE": "Wide", "MED": "Medium", "OTS": "Over-shoulder", "FACE": "Face close-up", "INSERT": "Insert", "HOLO": "Standards hologram",
        "DATA": "Data card", "PHONE": "Phone insert", "FREEZE": "Freeze frame", "3D": "3D shot", "TITLE": "Title card", "END": "End screen", "TOP": "Top-down", "HUSH": "Hush (time stop)", "POV": "POV", "FLASH": "Memory flashback (warm ink)"}
SPK = {"MAX": "#d99a00", "LEO": "#c8402c", "BUG": "#d99a00", "NOAH": "#d99a00", "HAILEY": "#c8508a", "CALEB": "#2f9a5a", "HUNTER": "#c8402c", "FIRSTMOM": "#7a4ac6", "HOST": "#2f7ad0", "PASTOR": "#555", "DOCTOR": "#2f8a8a", "JADA": "#b0608a"}
shots = D["shots"]
n_bub = sum(len(s["params"]["bubbles"]) for s in shots)
rows = []
for i, s in enumerate(shots):
    if i in acts:
        rows.append(f'<h2>{esc(acts[i].title())}</h2>')
    bub = "".join(f'<div class="bub"><b style="color:{SPK.get(b["who"], "#555")}">{esc(b["who"].title())}</b> {esc(b["text"])}</div>' for b in s["params"]["bubbles"])
    tags = []
    if s["in"]["type"] != "cut": tags.append(f'<span class="tag tr">{esc(s["in"]["type"])} in</span>')
    if s.get("bars") == "scope": tags.append('<span class="tag">scope bars</span>')
    if s.get("grade"): tags.append(f'<span class="tag g-{s["grade"]}">{ {"ink": "memory ink"}.get(s["grade"], s["grade"]) }</span>')
    if s.get("notes"): tags.append(f'<span class="tag sfx">sfx: {esc(s["notes"])}</span>')
    rows.append(f'''<div class="shot k-{s["kind"]}">
 <div class="meta"><div class="id">{s["id"]}</div><div class="tc">{fmt(s["start"])}–{fmt(s["end"])}</div><div class="dur">{s["end"] - s["start"]:.1f}s</div></div>
 <div class="body"><div class="hd"><span class="kind">{KIND.get(s["kind"], s["kind"])}</span><span class="set">{esc(s["set"])}</span>{"".join(tags)}</div>
 <div class="scene">{esc(s["scene"])}</div>{bub}<div class="vo">“{esc(s["line"])}”</div></div></div>''')
music = " → ".join(f'{m["mood"]} ({fmt(m["start"])})' for m in D["music"])
from collections import Counter
cnt = Counter(KIND.get(s["kind"], s["kind"]) for s in shots)
summary = ", ".join(f"{v} {k.lower()}" for k, v in cnt.most_common())
page = f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Storyboard: What If You Lived One Week by GTA Rules?</title>
<style>
:root{{--bg:#16121d;--card:#211b2b;--ink:#ece6f2;--sub:#a99fb8;--gold:#f2b84a;--line:#3a3048}}
*{{box-sizing:border-box}} body{{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 system-ui,-apple-system,Segoe UI,sans-serif}}
main{{max-width:980px;margin:0 auto;padding:28px 18px 80px}} h1{{font-size:28px;margin:0 0 6px}} .lede{{color:var(--sub);margin:0 0 18px}}
.facts{{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin:18px 0 26px}}
.fact{{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px 12px}} .fact b{{display:block;font-size:20px;color:var(--gold)}} .fact span{{color:var(--sub);font-size:13px}}
.cast{{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:12px 14px;margin-bottom:12px;font-size:14px}} .cast i{{display:inline-block;width:10px;height:10px;border-radius:50%;margin:0 5px 0 12px;vertical-align:0}}
h2{{position:sticky;top:0;background:var(--bg);margin:34px 0 10px;padding:10px 0;font-size:16px;letter-spacing:.06em;color:var(--gold);border-bottom:1px solid var(--line);z-index:2}}
.shot{{display:flex;gap:14px;background:var(--card);border:1px solid var(--line);border-left:4px solid #6b5a80;border-radius:10px;padding:12px 14px;margin:8px 0}}
.meta{{width:78px;flex:none;font-variant-numeric:tabular-nums}} .id{{font-weight:700}} .tc{{color:var(--sub);font-size:13px}} .dur{{color:var(--sub);font-size:12px}}
.body{{flex:1;min-width:0}} .hd{{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:4px}}
.kind{{font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:.05em}} .set{{font-size:12px;color:var(--sub);border:1px solid var(--line);border-radius:99px;padding:0 8px}}
.tag{{font-size:12px;border-radius:99px;padding:0 8px;background:#2e2540;color:var(--sub)}} .tag.tr{{background:#3b2a1a;color:#f2b84a}} .tag.sfx{{background:#1f2c33;color:#8fd0d8}}
.scene{{margin:2px 0 6px}} .vo{{color:var(--sub);font-size:13px;font-style:italic}}
.bub{{display:inline-block;background:#f4efe6;color:#1a1622;border-radius:16px 16px 16px 4px;padding:5px 12px;margin:2px 6px 6px 0;font-size:14px;max-width:100%}} .bub b{{margin-right:4px}}
.tag.g-green{{background:#1c3324;color:#7fe0a0}} .tag.g-blue{{background:#16284a;color:#8fc0ff}} .tag.g-ink{{background:#3a2e1c;color:#e8c890}} .k-HUSH{{border-left-color:#5fd39a}} .k-FLASH{{border-left-color:#d8b070}} .k-POV{{border-left-color:#7fe0a0}}
.k-FACE{{border-left-color:#e07a5a}} .k-HOLO{{border-left-color:#f2b84a}} .k-WIDE{{border-left-color:#7d6bb0}} .k-3D{{border-left-color:#4fb3c8}} .k-FREEZE{{border-left-color:#9fd3ff}}
.k-DATA,.k-PHONE{{border-left-color:#5ac08a}} .k-INSERT{{border-left-color:#c08a5a}} .k-OTS{{border-left-color:#b07db0}} .k-TITLE,.k-END{{border-left-color:#ffffff}}
@media (max-width:560px){{.shot{{flex-direction:column;gap:4px}} .meta{{width:auto;display:flex;gap:10px}}}}
</style></head><body><main>
<h1>What If You Lived One Week by GTA Rules?</h1>
<p class="lede">Storyboard. Max wakes up one Monday with a game overlay on the world: a minimap, a health bar, a money counter and yellow mission markers. Four rules on his phone, and a fifth grey line he scrolls past. Seven days later he is on a night roof, $2,340 in debt, looking at a $10,000 marker across a 4-metre gap, when Leo arrives having read rule five.</p>
<div class="facts">
<div class="fact"><b>{len(shots)}</b><span>shots · median {sorted(s["end"]-s["start"] for s in shots)[len(shots)//2]:.1f}s</span></div>
<div class="fact"><b>{fmt(D["duration"])}</b><span>running time</span></div>
<div class="fact"><b>{n_bub}</b><span>speech bubbles</span></div>
<div class="fact"><b>9</b><span>sets: night roof, bedroom, street, school yard, Mrs. Okafor's building, stairwell, skate park, hospital + waiting room, construction crane</span></div>
<div class="fact"><b>16:9 · 1080p</b><span>24 fps, generated score and SFX</span></div>
</div>
<div class="cast"><b>Cast</b> (one toon family: black round heads, white eyes):
<i style="background:#ffc61a"></i>Max: the yellow hoodie (same character as the wanted-level video)
<i style="background:#d64a33"></i>Leo: red beanie, blue jacket; the friend who reads the fine print
<i style="background:#2f8a6a"></i>Mrs. Okafor: green cardigan, grey bun, glasses
<i style="background:#4ab8b8"></i>The nurse: teal scrubs · <i style="background:#777"></i>kids at the skate park and school, a jogger</div>
<div class="cast"><b>Visual grammar:</b>
<b>①</b> <b>The game overlay</b> is drawn on top of Max's world for seven days: minimap bottom-left, green health bar under it, money top-right (green, then red), a DAY pill top-left.
<b>②</b> <b>Yellow markers</b> (light column + bobbing arrow) mark every mission; on day seven the last one blinks and vanishes.
<b>③</b> <b>Rule five</b> is a long grey fine-print line, planted at 1:30, circled in red, and paid off on the roof.
<b>④</b> <b>Facts</b> (sprinting, healing, GPS and memory, ambulance costs, falls, sleep) are blueprint cards.
<b>⑤</b> <b>Nobody else has a bar</b>: dashed empty slots above Leo and the kids; one heart each.
<b>⑥</b> <b>Grey world</b> when health hits zero; the overlay crumbles into pixels on day eight.</div>
<div class="cast"><b>Shot mix:</b> {summary}.</div>
<div class="cast"><b>Music:</b> {music}</div>
{"".join(rows)}
</main></body></html>'''
open(os.path.join(HERE, "storyboard.html"), "w").write(page)
print("wrote storyboard.html", len(page) // 1024, "KB")
