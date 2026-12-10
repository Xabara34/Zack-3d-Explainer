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
AMB = {"roof": ("wind", -28), "bedroom": ("roomtone", -32), "crossing": ("city", -26), "school": ("murmur", -30), "okafor": ("city", -30), "stairs": ("roomtone", -30), "skate": ("murmur", -30), "hospital": ("hum", -32), "waiting": ("hum", -30), "crane": ("wind", -26), "void": None}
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
    if ex.get("hud"):
        h = dict(ex["hud"])
        for kk in ("money",):
            if isinstance(h.get(kk), list) and isinstance(h[kk][2], str):
                k2 = find(h[kk][2], i); h[kk] = [h[kk][0], h[kk][1], round(words[k2]["start"] - start, 3) if k2 is not None and k2 < j + 1 else 0.2]
        if isinstance(h.get("hp"), list):
            h["hp"] = [[(round(words[find(a, i)]["start"] - start, 3) if isinstance(a, str) and find(a, i) is not None and find(a, i) < j + 1 else (a if not isinstance(a, str) else 0.2)), v] for a, v in h["hp"]]
        if h.get("banner") and isinstance(h["banner"][2], str):
            k2 = find(h["banner"][2], i); h["banner"][2] = round(words[k2]["start"] - start, 3) if k2 is not None and k2 < j + 1 else 0
        sh["params"]["hud"] = h
    if ex.get("setOpt"): sh["params"]["setOpt"] = ex["setOpt"]
    if AMB.get(setn) and kind not in QUIET: sh["amb"] = {"name": AMB[setn][0], "gain": AMB[setn][1]}
    cues = ex.get("cues")
    if cues is None and ex.get("sfx"):   # default: named effects near the start of the shot
        cues = [(0.05 + 0.3 * q, nm, -9) for q, nm in enumerate(ex["sfx"].split("+"))]
    for at_, nm, gain in cues or []:
        if isinstance(at_, str):
            k = find(at_, i); at_ = (words[k]["start"] - start) if k is not None and k < j + 1 else 0.1
        sh["sfx"].append({"at": round(max(0, at_), 3), "name": nm, "gain": gain})
    shots.append(sh)
T0 = next((s["start"] for s in shots if s["params"].get("hud", {}).get("timer")), None)
for s_ in shots:
    if s_["params"].get("hud", {}).get("timer"): s_["params"]["hud"]["timer"] = T0
for n, sh in enumerate(shots):
    sh["end"] = shots[n + 1]["start"] if n + 1 < len(shots) else end_all

def at(text):  # global time of a phrase, for music sections
    return words[find(text, 0)]["start"] - LEAD
MUSIC = [  # (starts at phrase, mood, intensity)
    (None, "tension", 0.55), ("Seven days earlier,", "mystery", 0.35), ("Welcome.", "mystery", 0.4), ("On day one, you", "playful", 0.55),
    ("In real life, this", "mystery", 0.3), ("In the game, you", "playful", 0.55), ("He is right.", "mystery", 0.3), ("But on day one,", "playful", 0.5),
    ("On day two, the", "hopeful", 0.5), ("A 2020 study found", "mystery", 0.3), ("On day three, the", "action", 0.6), ("The world goes grey.", "dark", 0.35),
    ("You wake up in", "sad", 0.3), ("Quick pause.", "playful", 0.4), ("On day four, Leo", "tension", 0.4), ("Falls are one of", "mystery", 0.3),
    ("Everyone around you is", "sad", 0.35), ("On day five, you", "tension", 0.5), ("You notice something about", "dark", 0.3), ("On day six, you", "sad", 0.3),
    ("Now you are back", "tension", 0.55), ("Rule five.", "dark", 0.4), ("He taps his chest", "calm", 0.35), ("Mission failed.", "hopeful", 0.45),
    ("On Monday morning, the", "calm", 0.4), ("So you get a", "hopeful", 0.5), ("So, would you live", "triumph", 0.45)]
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
