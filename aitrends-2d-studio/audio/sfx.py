"""audio/sfx.py — procedural sound-effects library (no downloads, no API keys).

  python audio/sfx.py --list                      names + descriptions
  python audio/sfx.py --demo build/sfx_demo       render every effect to WAV for auditioning
  python audio/sfx.py --make whoosh --out w.wav [--dur 0.8] [--seed 3]

Every effect returns stereo float32 at 48 kHz, peak-normalised to about -1 dBFS.
In story/shots.json a cue looks like {"at": 0.25, "name": "whoosh", "gain": -8, "dur": 0.7, "seed": 2}
("at" is seconds from the shot start; "gain" in dB; dur/seed/pitch are optional).
"""
import argparse, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from dsp import (SR, secs, t_axis, noise, lp, hp, bp, sweep_filter, env_adsr, expdec, sine, osc, stereo, as_stereo,
                 reverb, delay, fade, normalize, midi_hz, rng, write_wav)

LIB = {}
def sfx(desc, dur=1.0):
    def deco(fn):
        LIB[fn.__name__] = {"fn": fn, "desc": desc, "dur": dur}; return fn
    return deco


def _thump(n, f0=150, f1=42, tau=0.25, click=0.3, seed=0):
    t = t_axis(n); f = f1 + (f0 - f1) * np.exp(-t / 0.04)
    x = sine(f, n) * expdec(n, tau)
    x[: secs(0.004)] += noise(secs(0.004), seed) * click
    return x


@sfx("air whoosh past camera / quick movement", 0.7)
def whoosh(dur=0.7, seed=1, pitch=1.0, **_):
    n = secs(dur); x = noise(n, seed)
    y = sweep_filter(x, 300 * pitch, 3500 * pitch, q=1.6, curve=0.8) * np.sin(np.pi * np.linspace(0, 1, n)) ** 1.6
    y += sweep_filter(noise(n, seed + 1), 120 * pitch, 900 * pitch, q=0.9) * np.sin(np.pi * np.linspace(0, 1, n)) ** 2 * 0.6
    return normalize(fade(stereo(y, 0, 0.6)), -2)


@sfx("short sharp swish (arm swing, card flick, whip pan)", 0.3)
def swish(dur=0.3, seed=2, pitch=1.0, **_):
    n = secs(dur); y = sweep_filter(noise(n, seed), 1200 * pitch, 6000 * pitch, q=2.0, curve=0.6) * np.sin(np.pi * np.linspace(0, 1, n) ** 0.7) ** 2
    return normalize(fade(stereo(y, 0, 0.3)), -3)


@sfx("deep cinematic boom / impact with tail", 2.5)
def impact(dur=2.5, seed=3, pitch=1.0, **_):
    n = secs(dur); x = _thump(n, 120 * pitch, 32 * pitch, 0.6, 0.8, seed) * 1.2
    x += lp(noise(n, seed), 900) * expdec(n, 0.25) * 0.9 + hp(noise(n, seed + 1), 3000) * expdec(n, 0.04) * 0.5
    return normalize(reverb(fade(x, 0, 0.3), 2.6, 0.35, seed), -1)


@sfx("punchy short hit (body hit, ball strike, door slam)", 0.6)
def hit(dur=0.6, seed=4, pitch=1.0, **_):
    n = secs(dur); x = _thump(n, 180 * pitch, 55 * pitch, 0.12, 0.6, seed) + bp(noise(n, seed), 800, 4000) * expdec(n, 0.03) * 0.8
    return normalize(reverb(x, 0.8, 0.15, seed), -1)


@sfx("rising tension sweep into a moment (use 1-3 s before a cut)", 2.0)
def riser(dur=2.0, seed=5, pitch=1.0, **_):
    n = secs(dur); u = np.linspace(0, 1, n)
    y = sweep_filter(noise(n, seed), 300 * pitch, 7000 * pitch, q=2.5, curve=1.5) * u ** 2.2
    y += sine(110 * pitch * 2 ** (u * 2.5), n) * u ** 3 * 0.35 + sine(165 * pitch * 2 ** (u * 2.5), n) * u ** 3 * 0.2
    return normalize(fade(reverb(stereo(y, 0, 0.7), 1.5, 0.25, seed), 0.01, 0.02), -2)


@sfx("downward whoosh + low groan: time slowing down / slow motion begins", 2.2)
def slowmo(dur=2.2, seed=6, **_):
    n = secs(dur); u = np.linspace(0, 1, n)
    y = sweep_filter(noise(n, seed), 4000, 150, q=1.8, curve=0.7) * np.sin(np.pi * u) ** 0.8
    y += sine(220 * 2 ** (-u * 2.2), n) * (1 - u) ** 0.5 * 0.4 * np.minimum(1, u * 10)
    y += sine(55, n) * np.sin(np.pi * u) * 0.5
    return normalize(reverb(stereo(y, 0, 0.6), 3.0, 0.4, seed), -2)


@sfx("time-freeze: reverse swell that snaps into a shimmering high tone", 2.5)
def freeze(dur=2.5, seed=7, **_):
    n = secs(dur); k = int(n * 0.45); u = np.linspace(0, 1, k)
    sw = hp(noise(k, seed), 2500) * u ** 3
    tail_n = n - k; tt = t_axis(tail_n)
    tail = sum(sine(midi_hz(m), tail_n) * a for m, a in [(88, 0.3), (95, 0.2), (100, 0.15), (76, 0.25)]) * np.exp(-tt / 0.9)
    tail += _thump(tail_n, 90, 40, 0.5, 0.2, seed) * 0.8
    return normalize(reverb(np.concatenate([sw, tail]), 3.2, 0.45, seed), -2)


@sfx("clock tick (single)", 0.12)
def tick(dur=0.12, seed=8, pitch=1.0, **_):
    n = secs(dur); x = bp(noise(n, seed), 1800 * pitch, 5000 * pitch) * expdec(n, 0.008) + sine(2400 * pitch, n) * expdec(n, 0.01) * 0.3
    return normalize(stereo(x, 0.1), -6)


@sfx("ticking clock loop (tick-tock every 0.5 s)", 4.0)
def clock(dur=4.0, seed=9, rate=2.0, **_):
    n = secs(dur); out = np.zeros((n, 2), np.float32)
    for i, at in enumerate(np.arange(0, dur, 1 / rate)):
        s = tick(pitch=1.0 if i % 2 == 0 else 0.8, seed=seed + i); a = secs(at); m = min(len(s), n - a)
        out[a:a + m] += s[:m]
    return normalize(out, -6)


@sfx("heartbeat lub-dub (loops cleanly at 1 beat/s)", 1.0)
def heartbeat(dur=1.0, seed=10, bpm=60, **_):
    n = secs(dur); out = np.zeros(n, np.float32); beat = 60 / bpm
    for at in np.arange(0, dur, beat):
        for off, g in [(0, 1.0), (0.17, 0.7)]:
            s = _thump(secs(0.25), 70, 38, 0.07, 0.05, seed) * g; a = secs(at + off); m = min(len(s), n - a)
            if m > 0: out[a:a + m] += s[:m]
    return normalize(stereo(lp(out, 300)), -3)


@sfx("UI pop: graphic / label appears", 0.15)
def pop(dur=0.15, seed=11, pitch=1.0, **_):
    n = secs(dur); t = t_axis(n); x = sine(500 * pitch * (1 + 1.2 * (1 - np.exp(-t / 0.02))), n) * expdec(n, 0.035)
    return normalize(stereo(x), -4)


@sfx("soft UI blip / data beep", 0.12)
def blip(dur=0.12, seed=12, pitch=1.0, **_):
    n = secs(dur); x = (osc("square", 1320 * pitch, n) * 0.4 + sine(1320 * pitch, n)) * env_adsr(n, 0.003, 0.03, 0.4, 0.04)
    return normalize(stereo(lp(x, 6000)), -8)


@sfx("number counter ticking up (rapid blips)", 1.5)
def counter(dur=1.5, seed=13, **_):
    n = secs(dur); out = np.zeros((n, 2), np.float32); at = 0.0; i = 0
    while at < dur - 0.06:
        s = blip(pitch=1 + 0.02 * i, seed=seed); a = secs(at); m = min(len(s), n - a); out[a:a + m] += s[:m] * 0.6; at += 0.07; i += 1
    return normalize(out, -8)


@sfx("bright bell ding / realisation / correct", 2.0)
def ding(dur=2.0, seed=14, pitch=1.0, **_):
    n = secs(dur); t = t_axis(n); f = 1046 * pitch
    x = sum(sine(f * r, n) * a * np.exp(-t / d) for r, a, d in [(1, 1, 0.9), (2.76, 0.4, 0.4), (5.4, 0.2, 0.2), (8.9, 0.1, 0.1)])
    return normalize(reverb(stereo(x), 2.0, 0.3, seed), -4)


@sfx("magical shimmer / sparkle / superpower reveal", 2.5)
def shimmer(dur=2.5, seed=15, **_):
    n = secs(dur); out = np.zeros(n, np.float32); r = rng(seed)
    for i, m in enumerate([84, 88, 91, 96, 100, 103, 108]):
        a = secs(i * 0.07 + r.random() * 0.03); k = n - a; out[a:] += sine(midi_hz(m), k) * np.exp(-t_axis(k) / 0.6) * 0.3
    out += hp(noise(n, seed), 6000) * np.sin(np.pi * np.linspace(0, 1, n)) * 0.15
    return normalize(reverb(delay(stereo(out), 0.18, 0.4, 0.3)[:n], 2.5, 0.4, seed), -4)


@sfx("dramatic stinger: big low chord hit for reveals / cliffhangers", 3.0)
def stinger(dur=3.0, seed=16, minor=True, **_):
    n = secs(dur); t = t_axis(n); notes = [38, 45, 50, 53 if minor else 54, 57, 62]
    x = sum(osc("saw", midi_hz(m), n) * 0.18 for m in notes); x = lp(x, 1800) * np.exp(-t / 1.1)
    x += _thump(n, 110, 35, 0.7, 0.6, seed) * 0.9
    return normalize(reverb(stereo(x, 0, 0.5), 3.0, 0.4, seed), -1)


@sfx("footstep (single)", 0.3)
def footstep(dur=0.3, seed=17, **_):
    n = secs(dur); x = _thump(n, 120, 60, 0.04, 0.1, seed) * 0.8 + bp(noise(n, seed), 400, 2500) * expdec(n, 0.02) * 0.5
    return normalize(stereo(x, 0.05), -6)


@sfx("ball kick / thud", 0.5)
def kick(dur=0.5, seed=18, **_):
    n = secs(dur); x = _thump(n, 220, 70, 0.08, 0.7, seed) + bp(noise(n, seed), 1500, 6000) * expdec(n, 0.012)
    return normalize(reverb(x, 1.0, 0.15, seed), -2)


@sfx("referee whistle (trill)", 1.2)
def whistle(dur=1.2, seed=19, **_):
    n = secs(dur); t = t_axis(n); f = 2850 + 120 * np.sign(np.sin(2 * np.pi * 28 * t)) * 0.5
    x = (sine(f, n) + hp(noise(n, seed), 2000) * 0.08) * env_adsr(n, 0.02, 0.05, 0.9, 0.12)
    return normalize(reverb(stereo(x), 1.5, 0.2, seed), -6)


@sfx("car passing by (left to right)", 3.0)
def carpass(dur=3.0, seed=20, **_):
    n = secs(dur); u = np.linspace(0, 1, n); prox = np.exp(-((u - 0.5) ** 2) / 0.04)
    eng = osc("saw", 55 * (1.06 - 0.12 * (u > 0.5) * (u - 0.5) * 2), n) * 0.3
    x = (lp(noise(n, seed), 700) * 0.8 + lp(eng, 400)) * prox
    pan = np.clip((u - 0.5) * 2.2, -1, 1); l = np.cos((pan + 1) * np.pi / 4); r = np.sin((pan + 1) * np.pi / 4)
    return normalize(np.stack([x * l, x * r], 1).astype(np.float32), -3)


@sfx("phone vibrating buzz", 1.6)
def phonebuzz(dur=1.6, seed=21, **_):
    n = secs(dur); t = t_axis(n); gate = ((t % 0.8) < 0.45).astype(np.float32)
    x = lp(osc("square", 160, n), 900) * gate * (0.6 + 0.4 * np.sin(2 * np.pi * 12 * t))
    return normalize(stereo(x), -8)


@sfx("phone ringtone (two-tone)", 2.0)
def phonering(dur=2.0, seed=22, **_):
    n = secs(dur); t = t_axis(n); gate = ((t % 1.0) < 0.6).astype(np.float32) * ((t % 0.1) < 0.07)
    return normalize(stereo((sine(880, n) + sine(1100, n)) * gate * 0.5), -8)


@sfx("stadium crowd cheer / roar", 4.0)
def cheer(dur=4.0, seed=23, **_):
    n = secs(dur); u = np.linspace(0, 1, n); r = rng(seed)
    x = bp(noise(n, seed, "pink"), 300, 3500) * (0.6 + 0.4 * lp(noise(n, seed + 1), 3))
    for k in range(40):
        f0 = 300 + r.random() * 500; a = secs(r.random() * dur * 0.6); m = min(secs(0.6 + r.random()), n - a)
        if m > 0: x[a:a + m] += sweep_filter(noise(m, seed + k), f0, f0 * 1.6, q=6) * np.sin(np.pi * np.linspace(0, 1, m)) * 0.3
    x *= np.minimum(1, u * 6) * np.minimum(1, (1 - u) * 3)
    return normalize(reverb(stereo(x, 0, 1.0), 2.5, 0.4, seed), -3)


@sfx("applause / slow building clapping crowd", 4.0)
def applause(dur=4.0, seed=24, density=60, **_):
    n = secs(dur); out = np.zeros(n, np.float32); r = rng(seed); u = np.linspace(0, 1, n)
    for _k in range(int(density * dur)):
        a = secs(r.random() * dur); m = min(secs(0.03), n - a)
        if m > 0: out[a:a + m] += bp(noise(m, int(r.integers(1e6))), 800, 5000) * np.exp(-np.arange(m) / (SR * 0.006)) * r.random()
    out *= np.minimum(1, u * 2.5)
    return normalize(reverb(stereo(out, 0, 1.0), 2.0, 0.35, seed), -4)


@sfx("crowd murmur bed (loopable)", 6.0)
def murmur(dur=6.0, seed=25, **_):
    n = secs(dur); x = bp(noise(n, seed, "pink"), 200, 1800) * (0.7 + 0.3 * lp(noise(n, seed + 3), 2) * 4)
    return normalize(stereo(x, 0, 1.0), -10)


@sfx("rain ambience bed (loopable)", 6.0)
def rain(dur=6.0, seed=26, heavy=0.5, **_):
    n = secs(dur); x = hp(lp(noise(n, seed, "pink"), 7000), 300) * (0.5 + heavy * 0.5); r = rng(seed)
    for _k in range(int(dur * 120 * (0.5 + heavy))):
        a = int(r.integers(0, n - 200)); x[a:a + 120] += hp(noise(120, int(r.integers(1e6))), 2500) * np.exp(-np.arange(120) / 25) * r.random() * 0.6
    return normalize(stereo(x, 0, 1.0), -8)


@sfx("thunder crack + long rumble", 5.0)
def thunder(dur=5.0, seed=27, **_):
    n = secs(dur); t = t_axis(n)
    rumble = lp(noise(n, seed, "brown"), 180) * np.exp(-t / 1.8) * (0.6 + 0.4 * lp(noise(n, seed + 1), 4) * 5)
    crack = hp(noise(n, seed + 2), 1500) * np.exp(-t / 0.08) * 0.6
    return normalize(reverb(stereo(rumble * 2 + crack, 0, 0.8), 3.5, 0.4, seed), -1)


@sfx("wind ambience (loopable)", 6.0)
def wind(dur=6.0, seed=28, **_):
    n = secs(dur); x = sweep_filter(noise(n, seed), 250, 900, q=3) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * t_axis(n)))
    return normalize(stereo(x, 0, 1.0), -10)


@sfx("quiet room tone / interior air (loopable)", 6.0)
def roomtone(dur=6.0, seed=29, **_):
    n = secs(dur); return normalize(stereo(lp(noise(n, seed, "brown"), 400) + lp(noise(n, seed + 1, "pink"), 2500) * 0.15, 0, 1.0), -18)


@sfx("night city ambience: distant traffic hum (loopable)", 6.0)
def city(dur=6.0, seed=30, **_):
    n = secs(dur); x = lp(noise(n, seed, "brown"), 250) * 1.5 + bp(noise(n, seed + 1, "pink"), 400, 1500) * 0.2 * (0.5 + 0.5 * np.sin(2 * np.pi * 0.1 * t_axis(n)))
    return normalize(stereo(x, 0, 1.0), -12)


@sfx("electric hum / lab machine / power-up drone", 3.0)
def hum(dur=3.0, seed=31, **_):
    n = secs(dur); x = sum(sine(60 * h, n) * a for h, a in [(1, 0.5), (2, 0.3), (3, 0.2), (5, 0.08)]) * (0.85 + 0.15 * np.sin(2 * np.pi * 3 * t_axis(n)))
    return normalize(fade(stereo(lp(x, 900)), 0.2, 0.3), -8)


@sfx("power-up: rising electric charge (gadget / machine start)", 2.0)
def powerup(dur=2.0, seed=32, **_):
    n = secs(dur); u = np.linspace(0, 1, n); x = osc("saw", 80 * 2 ** (u * 3), n) * 0.3 + sine(160 * 2 ** (u * 3), n) * 0.3
    return normalize(reverb(stereo(sweep_filter(x, 300, 6500, q=0.8, kind='lp', curve=2.0) * u ** 1.2), 1.5, 0.2, seed), -3)


@sfx("glitch / digital stutter", 0.6)
def glitch(dur=0.6, seed=33, **_):
    n = secs(dur); r = rng(seed); x = np.zeros(n, np.float32); a = 0
    while a < n - 600:
        m = int(r.integers(300, 3000)); m = min(m, n - a); x[a:a + m] = (osc("square", float(r.integers(200, 2000)), m) * 0.5 if r.random() < 0.6 else noise(m, a) * 0.5); a += m + int(r.integers(0, 1500))
    return normalize(stereo(x, 0, 0.5), -6)


@sfx("camera flash / shutter + light pop", 0.5)
def flash(dur=0.5, seed=34, **_):
    n = secs(dur); x = hp(noise(n, seed), 2000) * expdec(n, 0.03) + sine(3000, n) * expdec(n, 0.08) * 0.2
    return normalize(reverb(stereo(x), 1.2, 0.3, seed), -6)


@sfx("insect / fly buzzing past (pans left to right)", 1.5)
def buzz(dur=1.5, seed=35, **_):
    n = secs(dur); t = t_axis(n); u = np.linspace(0, 1, n)
    f = 210 + 25 * np.sin(2 * np.pi * 7 * t) + 15 * np.sin(2 * np.pi * 13 * t)
    x = lp(osc("saw", f, n), 2500) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 3 * t))) * np.sin(np.pi * u) ** 0.8
    pan = np.clip(u * 2 - 1, -1, 1); l = np.cos((pan + 1) * np.pi / 4); r = np.sin((pan + 1) * np.pi / 4)
    return normalize(np.stack([x * l, x * r], 1).astype(np.float32), -6)


@sfx("police-style two-tone siren wail, passing", 2.5)
def siren(dur=2.5, seed=40, **_):
    n = secs(dur); t = t_axis(n); u = np.linspace(0, 1, n)
    f = 700 + 350 * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 1.6 * t)))
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = (np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.15 * np.sin(3 * ph)) * np.sin(np.pi * u) ** 0.5
    return normalize(fade(reverb(stereo(lp(x.astype(np.float32), 4000), 0, 0.3), 0.25, 0.2)), -4)


@sfx("tyre screech / hard braking", 1.2)
def screech(dur=1.2, seed=41, **_):
    n = secs(dur); t = t_axis(n); u = np.linspace(0, 1, n)
    f = 1900 + 300 * np.sin(2 * np.pi * 9 * t) - 500 * u
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) * 0.5 + bp(noise(n, seed), 1800, 3200) * 1.2
    x = x * np.minimum(1, u * 20) * (1 - u) ** 0.6
    return normalize(fade(stereo(x.astype(np.float32), 0, 0.4)), -4)


@sfx("electronic security alarm chirps", 1.0)
def alarm(dur=1.0, seed=42, **_):
    n = secs(dur); t = t_axis(n)
    gate = (np.sin(2 * np.pi * 6 * t) > 0).astype(np.float32)
    x = osc("square", 2600, n) * 0.4 * gate + sine(np.full(n, 1300.0), n) * 0.3 * gate
    return normalize(fade(stereo(lp(x, 6000).astype(np.float32), 0, 0.3)), -6)


@sfx("arcade star chime (wanted star pops on)", 0.8)
def starpop(dur=0.8, seed=43, **_):
    n = secs(dur); out = np.zeros(n, np.float32)
    for k, m in enumerate([76, 83, 88]):
        a = secs(0.06 * k); m_ = n - a
        out[a:] += (osc("square", midi_hz(m), m_) * 0.25 + sine(np.full(m_, midi_hz(m + 12)), m_) * 0.3) * expdec(m_, 0.18)
    return normalize(reverb(stereo(out, 0, 0.5), 0.2, 0.25), -3)


@sfx("phone camera shutter click", 0.3)
def shutter(dur=0.3, seed=44, **_):
    n = secs(dur); x = np.zeros(n, np.float32)
    for a in (0, secs(0.07)): m = secs(0.03); x[a:a + m] += hp(noise(m, seed + a), 2000) * expdec(m, 0.008)
    return normalize(stereo(x, 0, 0.2), -6)


@sfx("metal crunch impact (vehicle hits barrier)", 1.2)
def crunch(dur=1.2, seed=45, **_):
    n = secs(dur); x = _thump(n, 120, 35, 0.35, 0.8, seed) * 1.2
    x += bp(noise(n, seed), 600, 4000) * expdec(n, 0.12) * 0.9
    for k in range(6):
        a = secs(0.05 + 0.08 * k); m = n - a; x[a:] += sine(np.full(m, 900.0 + 400 * k), m) * expdec(m, 0.05) * 0.15
    return normalize(reverb(stereo(x.astype(np.float32), 0, 0.4), 0.3, 0.25), -2)


def _chime(notes, step=0.07, tau=0.2, wave="square", n=None, gain=0.25):
    out = np.zeros(n, np.float32)
    for k, m in enumerate(notes):
        a = secs(step * k)
        if a >= n: break
        m_ = n - a; out[a:] += (osc(wave, midi_hz(m), m_) * gain + sine(np.full(m_, midi_hz(m + 12)), m_) * 0.3) * expdec(m_, tau)
    return out


@sfx("coin / cash pickup (two-note arcade ding)", 0.6)
def coin(dur=0.6, seed=50, **_):
    n = secs(dur); return normalize(reverb(stereo(_chime([83, 88], 0.08, 0.15, n=n), 0, 0.3), 0.2, 0.2), -3)


@sfx("heal: rising sparkly arpeggio (health refills)", 1.0)
def heal(dur=1.0, seed=51, **_):
    n = secs(dur); return normalize(reverb(stereo(_chime([72, 76, 79, 84, 88], 0.08, 0.25, "square", n), 0, 0.5), 0.6, 0.35), -3)


@sfx("mission passed fanfare (short major brass-like stab)", 2.2)
def fanfare(dur=2.2, seed=52, **_):
    n = secs(dur); out = np.zeros(n, np.float32)
    for k, ch in enumerate([[60, 64, 67], [65, 69, 72], [67, 71, 74, 79]]):
        a = secs(0.18 * k); m_ = n - a; e = expdec(m_, 0.35 if k < 2 else 0.9)
        for mm in ch: out[a:] += osc("saw", midi_hz(mm), m_) * 0.12 * e
    return normalize(reverb(stereo(lp(out, 3500), 0, 0.5), 1.2, 0.3), -2)


@sfx("mission failed: descending minor stab", 2.2)
def fail(dur=2.2, seed=53, **_):
    n = secs(dur); out = np.zeros(n, np.float32)
    for k, ch in enumerate([[67, 70, 74], [63, 66, 70], [55, 58, 62]]):
        a = secs(0.22 * k); m_ = n - a; e = expdec(m_, 0.4 if k < 2 else 1.0)
        for mm in ch: out[a:] += osc("saw", midi_hz(mm), m_) * 0.12 * e
    return normalize(reverb(stereo(lp(out, 2500), 0, 0.5), 1.4, 0.35), -2)


@sfx("error buzz (low UI denial / money lost)", 0.5)
def error(dur=0.5, seed=54, **_):
    n = secs(dur); x = osc("square", 110.0, n) * 0.4 + osc("square", 116.0, n) * 0.4
    return normalize(fade(stereo(lp(x * np.minimum(1, np.linspace(0, 8, n)) * (1 - np.linspace(0, 1, n)) ** 0.5, 1800), 0, 0.2)), -4)


@sfx("rubber stamp thump", 0.5)
def stamp(dur=0.5, seed=55, **_):
    n = secs(dur); x = _thump(n, 220, 70, 0.08, 0.9, seed) + bp(noise(n, seed), 300, 2500) * expdec(n, 0.03) * 0.7
    return normalize(reverb(stereo(x.astype(np.float32), 0, 0.2), 0.3, 0.15), -2)


@sfx("body falls on ground (dull thud)", 0.6)
def thud(dur=0.6, seed=56, **_):
    n = secs(dur); x = _thump(n, 110, 40, 0.15, 0.4, seed) + lp(noise(n, seed), 500) * expdec(n, 0.06) * 0.8
    return normalize(stereo(x.astype(np.float32), 0, 0.2), -2)


@sfx("door bangs open", 0.8)
def door(dur=0.8, seed=57, **_):
    n = secs(dur); x = _thump(n, 140, 60, 0.2, 0.7, seed) + bp(noise(n, seed), 400, 3000) * expdec(n, 0.05) * 0.6
    x[secs(0.02):] += sine(np.full(n - secs(0.02), 820.0), n - secs(0.02)) * expdec(n - secs(0.02), 0.08) * 0.1
    return normalize(reverb(stereo(x.astype(np.float32), 0, 0.3), 1.0, 0.3), -2)


@sfx("system boot-up chime (screen turns on)", 1.5)
def boot(dur=1.5, seed=58, **_):
    n = secs(dur); u = np.linspace(0, 1, n); f = 200 + 1400 * u ** 2
    x = np.sin(2 * np.pi * np.cumsum(f) / SR).astype(np.float32) * 0.2 * (1 - u)
    x += _chime([79, 86, 91], 0.12, 0.4, "square", n) * 0.8
    return normalize(reverb(stereo(x, 0, 0.5), 0.8, 0.3), -3)


@sfx("hospital monitor beeps", 2.0)
def beep(dur=2.0, seed=59, **_):
    n = secs(dur); out = np.zeros(n, np.float32)
    for k in range(3):
        a = secs(0.7 * k)
        if a >= n: break
        m = min(secs(0.12), n - a); out[a:a + m] += sine(np.full(m, 1000.0), m) * 0.5 * fade(np.ones(m, np.float32), 0.005, 0.02)
    return normalize(reverb(stereo(out, 0, 0.1), 0.4, 0.2), -6)


@sfx("flatline: long monitor tone fading", 2.5)
def flatline(dur=2.5, seed=60, **_):
    n = secs(dur); x = sine(np.full(n, 1000.0), n) * 0.5 * np.linspace(1, 0, n) ** 0.5
    return normalize(fade(stereo(x.astype(np.float32), 0, 0.1), 0.01, 0.3), -6)


@sfx("skateboard wheels rolling", 1.5)
def roll(dur=1.5, seed=61, **_):
    n = secs(dur); u = np.linspace(0, 1, n); x = bp(noise(n, seed, "pink"), 150, 1200) * (0.6 + 0.4 * np.sin(2 * np.pi * 14 * t_axis(n)))
    return normalize(fade(stereo(x * np.sin(np.pi * u) ** 0.5, 0, 0.3), 0.05, 0.2), -4)


@sfx("metal ladder clank", 0.6)
def clank(dur=0.6, seed=62, **_):
    n = secs(dur); x = np.zeros(n, np.float32)
    for f in (620, 1530, 2470, 3390): x += sine(np.full(n, float(f)), n) * expdec(n, 0.12 + 300 / f / 10) * 0.2
    x += hp(noise(n, seed), 2000) * expdec(n, 0.01)
    return normalize(reverb(stereo(x, 0, 0.3), 0.8, 0.25), -3)


@sfx("pen scribbling on paper", 1.0)
def pen(dur=1.0, seed=63, **_):
    n = secs(dur); g = (np.sin(2 * np.pi * 7 * t_axis(n)) > -0.2).astype(np.float32)
    return normalize(fade(stereo(bp(noise(n, seed), 2500, 7000) * g * 0.6, 0, 0.2), 0.02, 0.1), -9)


@sfx("paper rustle / handing over a sheet", 0.6)
def paper(dur=0.6, seed=64, **_):
    n = secs(dur); x = bp(noise(n, seed), 1500, 8000) * np.sin(np.pi * np.linspace(0, 1, n)) ** 1.5
    return normalize(fade(stereo(x, 0, 0.3)), -6)


@sfx("game pause: two-tone menu blip with low-pass dip", 0.8)
def pause(dur=0.8, seed=65, **_):
    n = secs(dur); return normalize(reverb(stereo(_chime([76, 69], 0.1, 0.15, "square", n), 0, 0.3), 0.4, 0.3), -3)


def make(name, **kw):
    if name not in LIB: raise KeyError(f"unknown sfx '{name}'. Available: {', '.join(LIB)}")
    k = {"dur": LIB[name]["dur"], **{a: b for a, b in kw.items() if b is not None}}
    return as_stereo(LIB[name]["fn"](**k)).astype(np.float32)


if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("--list", action="store_true"); ap.add_argument("--demo"); ap.add_argument("--make"); ap.add_argument("--out", default="sfx.wav"); ap.add_argument("--dur", type=float); ap.add_argument("--seed", type=int)
    a = ap.parse_args()
    if a.list or not (a.demo or a.make):
        for k, v in LIB.items(): print(f"{k:11s} {v['dur']:>4.1f}s  {v['desc']}")
    if a.demo:
        os.makedirs(a.demo, exist_ok=True)
        for k in LIB: write_wav(os.path.join(a.demo, f"{k}.wav"), make(k)); print("wrote", k)
    if a.make:
        write_wav(a.out, make(a.make, dur=a.dur, seed=a.seed)); print("wrote", a.out)
