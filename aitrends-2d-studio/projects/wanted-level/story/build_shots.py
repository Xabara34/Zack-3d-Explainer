"""Resolve story/plan.py against timeline/words.json -> story/shots.json + story/storyboard.md/.html"""
import json, os, re, sys, html
HERE = os.path.dirname(os.path.abspath(__file__)); PROJ = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from plan import SHOTS

norm = lambda s: re.sub(r"[^a-z0-9%$]", "", s.lower())
words = json.load(open(os.path.join(PROJ, "timeline", "words.json")))["words"]
W = [norm(w["word"]) for w in words]
cfg = json.load(open(os.path.join(PROJ, "config.json")))
LEAD = 0.15

def find(phrase, frm):
    toks = [norm(t) for t in phrase.split() if norm(t)]
    for i in range(frm, len(W)):
        if all(i + k < len(W) and (W[i + k] == t or W[i + k].startswith(t) or t.startswith(W[i + k]) and len(W[i + k]) > 1) for k, t in enumerate(toks[:4])):
            return i
    return None

idx, ptr = [], 0
for n, s in enumerate(SHOTS):
    i = find(s[0], ptr)
    if i is None: sys.exit(f"anchor not found after word {ptr}: {s[0]!r}")
    idx.append(i); ptr = i + 1

end_all = round(max(cfg["duration"], words[-1]["end"] + 1.5), 3)
TRANS = {"fade": 0.6, "dip": 0.5, "flash": 0.25, "whip": 0.35, "zoom": 0.4, "dipWhite": 0.4}
AMB = {"plaza": ("murmur", -24), "crossing": ("city", -24), "mall": ("hum", -30), "street": ("wind", -30), "maxroom": ("roomtone", -32), "stoop": ("city", -32), "cctv": ("hum", -28), "flash": None, "void": None}
QUIET = {"FLASH"}
shots = []
for n, (s, i) in enumerate(zip(SHOTS, idx)):
    anchor, setn, kind, scene, bubbles, ex = s
    start = 0.0 if n == 0 else round(max(0, words[i]["start"] - LEAD), 3)
    j = idx[n + 1] if n + 1 < len(idx) else len(words)
    line = " ".join(w["word"] for w in words[i:j]).strip()
    # bubble timing: find each bubble's first words inside this shot's word range
    bl, p = [], i
    for who, txt in bubbles:
        k = find(" ".join(txt.replace("…", " ").split()[:3]), p)
        if k is None or k >= j + 2: k = p
        m = len([t for t in txt.split() if norm(t)])
        e = min(len(words) - 1, k + max(0, m - 1))
        bl.append({"who": who, "text": txt, "at": round(words[k]["start"], 3), "to": round(words[e]["end"], 3)})
        p = min(e + 1, j)
    sh = {"id": f"s{n + 1:03d}", "start": start, "end": None, "line": line, "scene": scene, "set": setn, "kind": kind,
          "bars": ex.get("bars"), "in": {"type": ex.get("in", "cut"), **({"dur": TRANS[ex["in"]]} if ex.get("in") in TRANS else {})},
          "sfx": [], "params": {"bubbles": bl}, "notes": ex.get("sfx", "")}
    if ex.get("grade"): sh["grade"] = ex["grade"]
    if AMB.get(setn) and kind not in QUIET: sh["amb"] = {"name": AMB[setn][0], "gain": AMB[setn][1]}
    cues = ex.get("cues")
    if cues is None and ex.get("sfx"):   # default: named effects near the start of the shot
        cues = [(0.05 + 0.3 * q, nm, -9) for q, nm in enumerate(ex["sfx"].split("+"))]
    for at_, nm, gain in cues or []:
        if isinstance(at_, str):
            k = find(at_, i); at_ = (words[k]["start"] - start) if k is not None and k < j + 1 else 0.1
        sh["sfx"].append({"at": round(max(0, at_), 3), "name": nm, "gain": gain})
    shots.append(sh)
for n, sh in enumerate(shots):
    sh["end"] = shots[n + 1]["start"] if n + 1 < len(shots) else end_all

def at(text):  # global time of a phrase, for music sections
    return words[find(text, 0)]["start"] - LEAD
MUSIC = [  # (starts at phrase, mood, intensity)
    (None, "tension", 0.6), ("Three hours earlier,", "playful", 0.45), ("One star for risk.", "mystery", 0.4), ("So what if you", "epic", 0.55),
    ("At first, it's hilarious.", "playful", 0.55), ("Then you try to", "playful", 0.5), ("Plus:", "mystery", 0.4), ("And now you make", "action", 0.6),
    ("A wanted meter is", "mystery", 0.35), ("The hidden cost?", "sad", 0.4), ("Stress makes the problem", "mystery", 0.35), ("Leo knows you better.", "calm", 0.4),
    ("Then the festival happens.", "hopeful", 0.45), ("An unattended van starts", "tension", 0.6), ("The crowd sees you", "action", 0.7), ("The van picks up", "tension", 0.5),
    ("You have seconds.", "epic", 0.6), ("You pull the brake", "action", 0.7), ("Nobody is hurt.", "wonder", 0.4), ("The five stars flicker.", "hopeful", 0.5),
    ("You tap yours back.", "triumph", 0.5), ("Is any of this", "mystery", 0.35), ("What would your wanted", "triumph", 0.45)]
music = []
for k, (ph, mood_, inten) in enumerate(MUSIC):
    st = 0.0 if ph is None else round(at(ph), 3)
    music.append({"start": st, "mood": mood_, "intensity": inten})
for k, m in enumerate(music): m["end"] = music[k + 1]["start"] if k + 1 < len(music) else end_all

out = {"title": cfg["title"], "duration": end_all, "shots": shots, "music": music}
json.dump(out, open(os.path.join(HERE, "shots.json"), "w"), indent=1, ensure_ascii=False)

# ---- report + storyboard ----
ds = sorted(s["end"] - s["start"] for s in shots)
print(f"{len(shots)} shots, median {ds[len(ds)//2]:.2f}s, min {ds[0]:.2f}s, max {ds[-1]:.2f}s, video {end_all:.1f}s")
for s in shots:
    d = s["end"] - s["start"]
    if d > 9 or d < 0.8: print(f"  check {s['id']} {d:.1f}s {s['line'][:60]}")
fmt = lambda t: f"{int(t // 60)}:{t % 60:04.1f}"
from collections import Counter
acts = []
for line in open(os.path.join(HERE, "plan.py")):
    m = re.match(r"# -+ (.+?) -+", line.strip())
    if m: acts.append(m.group(1))
act_at = {}; ai = -1
for line in open(os.path.join(HERE, "plan.py")):
    if re.match(r"\s*# -+ ", line): ai += 1
    m = re.match(r'\("(.+?)",', line.strip())
    if m and ai >= 0: act_at.setdefault(ai, m.group(1))
first_of_act = {}
for a_i, anc in act_at.items():
    for n, s in enumerate(SHOTS):
        if s[0] == anc: first_of_act[n] = acts[a_i]; break
json.dump({"acts": first_of_act}, open(os.path.join(HERE, "acts.json"), "w"))
print(Counter(s["kind"] for s in shots))
