# Animation rules

## Principle
Every movement should communicate an action or relationship: appear, build, fill, count, compare, connect, reveal, move, or disappear.

## Core motion patterns
1. **Draw-on:** animate SVG stroke-dashoffset for outlines, connectors, globe grids, and icon contours.
2. **Pop-in:** scale from roughly 0.9 to 1 with opacity, using a soft ease-out for icons, labels, and small people.
3. **Slide-in:** move labels or diagram blocks a short distance from their final position; avoid large overshooting motion.
4. **Progressive build:** introduce the person first, then the bar, then fill cells, then add labels, then reveal the comparison.
5. **Counter roll:** animate a numeric value only when the narration gives a changing amount. Ensure the final displayed value is exact.
6. **Segment fill:** reveal cells one at a time or in meaningful groups. Do not animate every cell if that creates noise.
7. **Spotlight reveal:** fade / expand a soft cone to isolate a person or object. Keep edges subtle.
8. **Connector draw:** draw a line between related objects before revealing its label or destination.
9. **Transform:** morph only between geometrically compatible icons; otherwise use a clear cut, wipe, or dissolve.
10. **Camera emphasis:** a modest scale or position shift can emphasize a diagram. Avoid constant camera motion.

## Timing guidance
- Establish a new visual idea quickly, generally within the first 0.5–1.0 seconds of its narration beat.
- Small icon or label entrances: about 0.2–0.5 seconds.
- Diagram construction: about 0.5–1.5 seconds, depending on complexity.
- Counter changes: fast enough to feel alive but slow enough for the final value to register.
- Hold key numbers and conclusions long enough to read.
- Use pauses in narration for visual breathing room rather than filling every gap with movement.
- Match transitions to sentence boundaries or clear changes in meaning.
- Do not change the entire composition every second. Keep stable diagrams on screen while their values or parts change.

## Transitions
- Prefer simple cuts, short fades, directional wipes, shape reveals, or a diagram that physically transforms into the next diagram.
- Reuse a small set of transition styles.
- Avoid random glitch effects, excessive zooms, spinning, bouncing, and generic preset transitions.
- Keep the viewer oriented: preserve a consistent anchor when moving between related scenes.

## Motion quality
- Use easing curves. Avoid linear movement except for constant counters or deliberately mechanical motion.
- Prevent jitter from rounding fractional positions inconsistently.
- Avoid overshoot unless the scene calls for a small playful emphasis.
- Keep strokes and text crisp at the final render size.
- Respect safe margins, especially in vertical format.
- Check that animation is understandable with the sound muted; narration should enrich, not rescue, the visuals.
