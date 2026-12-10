---
name: minimalist-motion-infographics
description: Create minimalist black-background animated explainer videos using white stick-figure characters, outlined icons, progressive diagrams, timelines, counters, spotlights, and restrained accent colours. Use when the user wants videos inspired by the supplied minimalist infographic references, or asks to storyboard, animate, or render this visual style.
---

# Minimalist Motion Infographics

Create complete, narration-led motion-graphics explainers in the visual language described in `references/visual-style.md`. This is a production skill, not a request to imitate either reference video shot-for-shot.

## Core visual language

- Near-black / pure-black background.
- Simple white human silhouettes and white outline icons.
- Clean geometric diagrams that assemble progressively.
- Strong, legible white typography, with selected words emphasized.
- Restrained accent colours with semantic meaning:
  - white / light grey: primary characters, diagrams, labels, neutral information
  - green: money, earnings, positive growth, successful outcomes
  - red: losses, zero balance, warnings, negative outcomes
  - yellow / gold: highlighted steps, key milestones, selected emphasis
- Use generous negative space. Keep the visual explanation easy to read at phone size.
- Motion should clarify the narration: build, compare, reveal, count, connect, or transform.

The two supplied references demonstrate related but distinct treatments:
1. A vertical, mostly monochrome timeline/comparison treatment with simple people, segmented time bars, labels, and large kinetic text.
2. A landscape infographic treatment with a small white stick-figure protagonist, overhead spotlight, money / globe / business diagrams, balances, steps, and restrained green/red/yellow accents.

Use a combined system, selecting the treatment that best explains each scene. Do not force every scene to use every motif.

## Operating rules

1. **Inspect before changing.** Start by inspecting the current project, available assets, voiceover, scripts, installed tools, and existing render workflow. Do not overwrite unrelated projects or shared engine files.
2. **Use the user's chosen production stack.** This skill is for Claude Code. Do not assume Remotion. Prefer the existing project stack if it already works. If starting fresh, choose a lightweight 2D approach such as SVG + HTML/CSS/JavaScript rendered with a locally available browser/renderer, or another installed 2D tool. Use FFmpeg for assembly, audio muxing, and verification.
3. **No fabricated source material.** Do not invent narration, figures, statistics, quotations, or scene facts. Calculate numeric claims and check units.
4. **Preserve supplied audio.** If the user says the voiceover is final, do not rewrite, stretch, denoise, normalize, add music, or add SFX unless explicitly requested. Keep an untouched source copy and record its checksum.
5. **Narration drives the visuals.** Make the visual meaning match the words actually spoken. If script and recording differ, flag material differences and follow the recording for timing and on-screen wording unless the user directs otherwise.
6. **Avoid static slideshow output.** Most scenes should have purposeful motion: drawing-on, reveals, sliding, filling, counting, moving markers, camera pushes, spotlight movement, or transitions. Motion must be restrained and informative, not constant decoration.
7. **Build reusable components.** Reuse people, icons, bars, counters, spotlights, labels, charts, and transitions. Do not redraw the same common asset from scratch for every shot.
8. **Preview gate.** Produce a short preview before a full render. Stop at the preview and ask the user to review it. Do not start the full render until explicit approval.
9. **Do not ask for approval at every intermediate step.** Work through analysis, storyboard, asset creation, and preview autonomously. Ask only when a genuinely blocking ambiguity exists, and always stop before the full render.
10. **Verify deliverables.** Check frame size, frame rate, duration, audio stream, decode integrity, scene coverage, and final file playback. Open the preview/final video on the user's computer when the environment supports it; do not merely print a path if the user asks you to open it.

## Workflow

### Phase 1 — Project audit
- Identify the active project directory and its conventions.
- Locate the exact voiceover and script. Confirm duration, sample rate, channels, and codec.
- Inspect available runtimes, packages, browser, FFmpeg, and existing rendering scripts.
- Record source audio checksum and do not modify the source.
- Report only essential findings; avoid a long diagnostic dump.

### Phase 2 — Script and timing
- Read the complete script and, where available, transcribe or inspect the actual voiceover.
- Divide the narration into meaningful visual beats, not arbitrary equal-length chunks.
- Create a timestamped scene plan. Each scene must state:
  - narration/time range
  - one-sentence visual idea
  - composition and focal point
  - assets/components required
  - animation actions and order
  - on-screen text (only when useful)
  - transition into the next scene
- Prefer one clear visual metaphor per scene.
- Keep labels short. Do not put the entire narration on screen.
- Match visual changes to spoken emphasis and sentence boundaries.

### Phase 3 — Design system and reusable assets
Create a small reusable library before building all scenes.

Required primitives:
- stick-person / silhouette with simple pose variants
- head, torso, limbs, walking / standing / pointing / seated poses
- outline icon primitive and icon families relevant to the topic
- text labels, captions, title words, number counters
- horizontal and vertical segmented bars
- timeline / progress track with fill states
- comparison columns and side-by-side figures
- simple charts, steps, ladders, grids, and diagrams
- spotlight cone with soft falloff
- money-note / coin symbols when relevant
- arrows, connectors, callout boxes, checkboxes, tags
- reusable scene transitions

Keep SVG paths clean and scalable. Prefer vector shapes over raster images. Use consistent stroke widths, corner radii, spacing, and typography.

### Phase 4 — Animation grammar
Use the animation patterns in `references/animation-rules.md`.
- Build elements in the order the narration introduces them.
- Use easing rather than abrupt starts/stops.
- Use short, purposeful transitions; do not add flashy transitions to every cut.
- Use counters only when the value is meaningful and numerically correct.
- For a comparison, align baselines and use consistent scales.
- Use spotlight and accent colour to guide attention, not as permanent decoration.
- Keep text readable long enough to understand.
- Avoid tiny labels and crowded compositions.

### Phase 5 — Storyboard and contact sheets
- Generate a scene list and representative frame/contact sheets.
- Review every scene for visual clarity, consistent character proportions, spelling, numeric correctness, clipping, contrast, and continuity.
- Fix errors before rendering the preview.
- The contact sheet is an inspection tool, not a substitute for watching the preview.

### Phase 6 — Preview
- Render a short representative preview (normally 20–40 seconds; use excerpts from beginning, middle, and end if the video is long).
- Use the intended final aspect ratio and frame rate. A lower preview resolution is acceptable if stated clearly.
- Include the original voiceover excerpt if audio is supplied.
- Do not add unrequested music or sound effects.
- Open the preview in the default video player if possible.
- Stop and request user approval before full render.

### Phase 7 — Full render after approval
- Render at the agreed resolution and frame rate.
- For long CPU-only renders, split into reliable sections with exact frame ranges and overlap rules if required by the renderer.
- Ensure sections have no missing or duplicated frames.
- Concatenate in order without unnecessary re-encoding when possible.
- Mux the original audio unchanged in content. If the container cannot hold the original codec, use a lossless or high-quality compatible path and verify duration/loudness against source.
- Apply fades only if specified in the project instructions.

### Phase 8 — Quality control
Run checks for:
- expected width, height, frame rate, frame count, and duration
- audio starts at the intended time and covers the narration
- all sections are present and ordered
- no black gaps, frozen frames, clipping, missing assets, text overflow, or visible join glitches
- no accidental music/SFX or audio processing
- final file decodes from beginning to end
- output filename and location are clear
Open the final file for the user if possible.

## Default output behaviour

Unless the user specifies otherwise:
- Offer both landscape 16:9 and vertical 9:16 as supported output targets, but render only the requested format.
- Use 1920x1080 at 30 fps for landscape, or 1080x1920 at 30 fps for vertical, if the machine can handle it. Reduce preview resolution, not the final target, unless the user approves a lower final resolution.
- Use a black background and white line-art system.
- Use accent colours only where they carry meaning.
- Do not add a logo, watermark, channel name, music, or SFX unless requested.
- Do not imitate exact shot sequences, wording, or unique artwork from the reference videos. Recreate the general design principles with original scenes and assets.

## Optional: OpenMotion hybrid layer

When the OpenMotion MCP is connected and a scene would genuinely benefit from cinematic depth, layered composition, 3D-style movement, particles, advanced transitions or camera movement, consult `references/openmotion-hybrid.md`.

- It is optional. Without it, or without OpenMotion, this skill works exactly as described above.
- It is renderer-independent: use the project's existing stack and do not add a renderer for it.
- Every scene starts at the flat vector level; use a higher effect level only with a stated storytelling reason. Aim for 1–3 OpenMotion hero moments at most, with roughly 15% of running time as a soft ceiling, never a target.
- The eight phases, the visual identity, the audio rules and the preview approval gate are unchanged.

## Files to consult

- `references/visual-style.md` — visual rules grounded in the two supplied videos.
- `references/animation-rules.md` — animation patterns and timing guidance.
- `references/storyboard-template.md` — required scene-plan format.
- `references/production-checklist.md` — preview and final-render checks.
- `templates/project-brief.md` — reusable brief for a new project.
- `scripts/probe-media.sh` — inspect media metadata with FFprobe.
- `references/openmotion-hybrid.md` — optional effect levels and OpenMotion hero moments (read only when used).
