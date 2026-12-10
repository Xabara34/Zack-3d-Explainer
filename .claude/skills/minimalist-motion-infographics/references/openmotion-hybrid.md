# OpenMotion Hybrid Layer (optional)

An optional extension to this skill. It adds cinematic depth, layered composition, 3D-style movement, particles, advanced transitions and camera movement to selected scenes, while the minimalist black-background identity stays in charge.

This file never replaces anything in `SKILL.md` or the other references. The eight workflow phases, the operating rules, the visual identity, the storyboard format and the preview approval gate all apply unchanged. Read this file only when a scene is considered for Level 1 or Level 2 below.

## Principles

- **Optional, never required.** A video made entirely at Level 0 is a complete, correct result of this skill.
- **Renderer-independent.** Use whatever production stack the active project already has (see the operating rules in `SKILL.md`). Do not add Remotion, HyperFrames, three.js or any other renderer to a project for this layer. If the project already includes a capable library, it may be used; otherwise stay with what is installed.
- **Story first.** An effect is allowed only when it makes the idea clearer or the key moment land harder. "It looks cool" is not a reason.
- **Balance.** Prefer the cheapest level that achieves the storytelling goal. Keep simple scenes lightweight and clean.

## Effect levels

| Level | What it is | Typical use | Cost |
|---|---|---|---|
| **0 — Flat vector (default)** | The original SVG/vector workflow exactly as described in `SKILL.md` and `animation-rules.md`. | Most scenes. | Lowest |
| **1 — Native depth** | Depth built in the project's *existing* renderer: layered parallax (2–4 planes), a slow camera push/drift/rack, soft vignette or light falloff, a small number of deterministic particles, simple 3D only if a 3D library is already present. | A scene where space, scale or focus improves understanding. | Low |
| **2 — OpenMotion hero moment** | A short clip built with OpenMotion (HyperFrames engine) from a suitable recipe, delivered as a full-frame clip on black and placed in the project's timeline. | 1–3 key moments: an opening title, a central reveal, the final takeaway. | Higher (cloud build/export) |

### How to choose a level for a scene

1. Start every scene at Level 0.
2. Move to Level 1 only if you can state, in one line, what the depth adds to the explanation.
3. Move to Level 2 only if Level 1 cannot achieve it with reasonable effort **and** the scene is a genuine hero moment.
4. If in doubt, stay lower.

### Level 2 soft ceiling

- Aim for **1–3 OpenMotion hero moments only when they genuinely improve the storytelling.** Zero is a fine answer.
- About **15% of the running time** is a *soft ceiling*, not a target. Never add Level 2 scenes to reach it.
- Exceed it only with an explicit reason recorded in the storyboard notes and confirmed by the user at the preview gate.

## Identity guardrails (all levels)

- Background stays black or near-black; white line art and figures stay the primary subjects.
- Accent colours keep their meanings from `visual-style.md`; effects do not introduce new decorative colours.
- Effects never obscure narration-critical text, numbers or diagrams, and never fight the narration for attention.
- Particles, glow and camera motion stay restrained and purposeful; no constant shake, lens flares, busy backgrounds or random transitions.
- Motion must remain deterministic so preview and final render match (no unseeded randomness or wall-clock time).
- Do not copy shots from reference videos at any level.

## Recording the level in the storyboard

`storyboard-template.md` is unchanged. When this layer is in use, add the effect level to the existing notes for each scene, for example `Effect: L0`, or `Effect: L2 (particle assemble — reveals the core idea)`. List all Level 1 and Level 2 scenes together in the storyboard summary so the user can see the total before the preview.

## OpenMotion capabilities worth using

Verify availability at Phase 1 (below). Recipes are read with `openmotion_list_skills` / `openmotion_get_skill`; choose the one whose look can be held to the black/white/accent identity.

| Purpose | OpenMotion recipe (library skill) |
|---|---|
| Particles forming a symbol, word or diagram | `openmotion-design-remix` (code-particle-assemble), `openmotion-quantum-particles`, `openmotion-magnet-particles` |
| 3D title / extruded wording | `openmotion-design-remix` (code-3d-extrude, wireframe-portal-title), `openmotion-cinematic-logo` |
| Camera push / depth on type | `openmotion-push-in-type` |
| Card or panel flying through space | `openmotion-isometric-card-flight`, `openmotion-design-remix` (ui-3d-reveal) |
| Light-sweep reveal | `openmotion-relight-reveal` |
| Dark, premium framing | `openmotion-dark-premium-poster`, `openmotion-design-styles` |

Engine rules: read `openmotion://engine/SKILL.md` before writing any OpenMotion source. Production rules: `openmotion://workflow/production/start`. Craft notes on camera, depth and transitions: `openmotion://workflow/director/start` (use its craft guidance only; this skill's own intake and storyboard remain authoritative).

Not used by this layer: OpenMotion's recreate and video-to-template workflows (they rebuild reference videos shot by shot, which conflicts with the no-copy rule), the design and game studios, and the separate HeyGen HyperFrames server. Do not install standalone HyperFrames; OpenMotion already includes its rendering foundation.

## How the layer fits the eight phases

No phase is added, removed or reordered.

1. **Project audit** — Also record: is the OpenMotion MCP connected (e.g. `openmotion_list_skills` responds)? Which renderer and libraries does the project already use (this decides what Level 1 can do)? If OpenMotion is unavailable, Level 2 is disabled and the video uses Levels 0–1.
2. **Script and timing** — Unchanged. Mark candidate hero moments in the timing notes.
3. **Design system and reusable assets** — Unchanged. Any Level 1 helpers (parallax layer, camera rig, particle field) are built once as reusable components in the project's own stack.
4. **Animation grammar** — Add the effect levels above to the grammar; each scene's motion must still follow `animation-rules.md`.
5. **Storyboard and contact sheets** — Record the effect level per scene as described above; contact sheets show Level 2 scenes as placeholders or draft frames.
6. **Preview** — Build Level 2 clips at draft quality for the preview window only (`openmotion_create_project` → `openmotion_edit_project` → `openmotion_open_preview`). **The preview approval gate is unchanged: stop and wait for the user.**
7. **Full render after approval** — Only after approval: export final Level 2 clips (`openmotion_export_request`, then poll `openmotion_get_project`), place them in the project's timeline with the project's own tools (or FFmpeg if the project is FFmpeg-based), then run the normal full render.
8. **Quality control** — The existing checklist, plus for every OpenMotion clip: resolution, frame rate and duration match the project (`scripts/probe-media.sh`), full decode with no dropped or frozen frames, cut points land on the planned beats, and the original voiceover is still bit-identical.

## Audio rules

- OpenMotion clips are delivered **silent**. The voiceover is mixed once, by the project's normal pipeline, and verified as before.
- Override OpenMotion's default of adding music to films longer than 15 seconds: no music, SFX or fades unless the user asks.
- Paid media generation (images, video, speech, music through OpenMotion media providers) is **off by default**. Use it only with the user's explicit approval of the specific assets and cost.

## Fallback

If OpenMotion is disconnected, a build or export fails, or it threatens the schedule, replace that scene with its Level 1 (or Level 0) version and tell the user. A render is never blocked waiting for OpenMotion. Use `openmotion_list_versions` / `openmotion_restore_version` to roll back an OpenMotion project instead of rebuilding it.

## Cost and speed guidance

- Keep Level 2 clips short (typically 2–6 seconds each) and at the project's resolution and frame rate.
- Prefer one OpenMotion project per video, with one sub-composition per hero moment, to reuse setup and fonts.
- Keep Level 1 particle counts modest and 3D scenes simple; check render time on the preview before committing to a level across the whole video.
- Draft quality for previews; final quality only after approval.
